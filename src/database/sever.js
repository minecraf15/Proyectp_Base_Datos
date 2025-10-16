const express = require('express');
const cors = require('cors');
const { pool } = require('./conexion');  // Importa la configuración de la base de datos
const app = express();

// Configuración de CORS
app.use(cors());
app.use(express.json());  // Permite manejar solicitudes con cuerpo JSON


// Ruta para obtener todos los clientes
app.get('/clientes', async (req, res) => {
    try {
        const [rows] = await pool.query(
            `SELECT 
    cl.id_cliente AS id, 
    CONCAT(cl.nombre, ' ', cl.apellidopaterno, ' ', cl.apellidomaterno) AS Nombre_Completo, 
    tel.telefono AS Telefono, 
    corr.correo AS Correo, 
    d.calle AS Calle,
    d.cruzamiento AS Cruzamientos, 
    co.colonia AS Colonia, 
    cop.cp AS CP, 
    ci.ciudad AS Ciudad 
FROM 
    cliente AS cl
    JOIN telefono AS tel ON cl.telefono_id = tel.id_telefono
    JOIN correo AS corr ON cl.correo_id = corr.id_correo
    JOIN direccion AS d ON cl.direccion_id = d.id_direccion
    JOIN colonia AS co ON d.colonia_id = co.id_colonia
    JOIN cp AS cop ON d.cp_id = cop.id_cp
    JOIN ciudad AS ci ON cop.ciudad_id = ci.id_ciudad
WHERE 
    cl.statu = 0;
`
        );
        res.json(rows);
    } catch (error) {
        console.error('Error al obtener clientes:', error);
        res.status(500).send('Error interno del servidor');
    }
});

app.get("/clientes_actuali/:id", async (req, res) => {


    const { id } = req.params;
    const idtermp = id;
    try {
        // Consultas SQL para obtener la información del cliente
        const [cliente] = await pool.query(`SELECT nombre AS Nombre_Completo, apellidopaterno, apellidomaterno, direccion_id , telefono_id, correo_id FROM cliente WHERE id_cliente = ?`, [id]);

        const direccionid = cliente[0].direccion_id;

        if (!cliente) return res.status(404).json({ error: "Cliente no encontrado" });

        const [direccion] = await pool.query(`SELECT calle, numero, cruzamiento, colonia_id, cp_id FROM direccion WHERE id_direccion = ?`, [direccionid]);

        const [colonia] = await pool.query(`SELECT colonia FROM colonia WHERE id_colonia = ?`, [direccion[0].colonia_id]);

        const [ciudad] = await pool.query(`SELECT ciudad FROM ciudad WHERE id_ciudad = (SELECT ciudad_id FROM cp WHERE id_cp = ?)`, [direccion[0].cp_id]);

        const [cp] = await pool.query(`SELECT cp FROM cp WHERE id_cp = ?`, [direccion[0].cp_id]);
        console.log("Dirección obtenida:", cp[0]);  // Verificar cruzamiento

        const [telefono] = await pool.query(`SELECT telefono FROM telefono WHERE id_telefono = ?`, [cliente[0].telefono_id]);
        const [correo] = await pool.query(`SELECT correo FROM correo WHERE id_correo = ?`, [cliente[0].correo_id]);


        res.json({
            id: idtermp,
            name: cliente[0].Nombre_Completo,
            Apellido_Paterno: cliente[0].apellidopaterno,
            Apellido_Materno: cliente[0].apellidomaterno,
            Calle: direccion[0].calle,
            Numero_Calle: direccion[0].numero,
            Cruzamientos: direccion[0].cruzamiento,//replace(" y ", " "),
            Colonia: colonia[0].colonia,
            Ciudad: ciudad[0].ciudad,
            CP: cp[0].cp,
            Telefono: telefono[0].telefono,
            Correo: correo[0].correo,
        });


    } catch (error) {
        console.error("Error en la consulta:", error);
        res.status(500).json({ error: "Error en el servidor" });
    }
});

// Ruta para agregar un cliente
app.post('/clientes', async (req, res) => {


    const { name, apellidoP, apellidoM, calle, numero, cruzamiento1,cruzamiento2, colonia, ciudad, cp, phone, email } = req.body;
    const cruzamiento=cruzamiento1+" y "+cruzamiento2;
    let connection;
    try {
        connection = await pool.getConnection();
        await connection.beginTransaction(); // Iniciar transacción

        // Verificar existencia de correo
        const [correoRows] = await connection.query("SELECT id_correo FROM correo WHERE correo = ?", [email]);
        if (correoRows.length > 0) return res.status(400).json({ error: 'El correo ya está en uso' });

        // Insertar correo y obtener ID
        const [correoResult] = await connection.query("CALL insertar_correo_cliente(?)", [email]);
        const correoId = correoResult[0][0]?.id_correo;
        if (!correoId) throw new Error("No se pudo obtener el ID del correo");

        // Verificar existencia de teléfono
        const [telefonoRows] = await connection.query("SELECT id_telefono FROM telefono WHERE telefono = ?", [phone]);
        let telefonoId = telefonoRows.length > 0 ? telefonoRows[0].id_telefono : null;

        if (!telefonoId) {
            const [telefonoResult] = await connection.query("CALL insertar_telefono_cliente(?)", [phone]);
            telefonoId = telefonoResult[0][0]?.id_telefono;
            if (!telefonoId) throw new Error("No se pudo obtener el ID del teléfono");
        }

        // Obtener ID de ciudad
        const [ciudadRows] = await connection.query("SELECT id_ciudad FROM ciudad WHERE ciudad = ?", [ciudad]);
        if (ciudadRows.length === 0) throw new Error("Ciudad no encontrada");
        const id_ciudad = ciudadRows[0].id_ciudad;

        // Obtener ID de código postal
        const [cpRows] = await connection.query("SELECT id_cp FROM cp WHERE cp = ? AND ciudad_id = ?", [cp, id_ciudad]);
        if (cpRows.length === 0) throw new Error("Código postal no encontrado");
        const id_cp = cpRows[0].id_cp;

        // Obtener ID de colonia
        const [coloniaRows] = await connection.query("SELECT id_colonia FROM colonia WHERE colonia = ?", [colonia]);
        if (coloniaRows.length === 0) throw new Error("Colonia no encontrada");
        const id_colonia = coloniaRows[0].id_colonia;

        // Insertar dirección y obtener ID
        const [direccionResult] = await connection.query("CALL insertar_direccion_cliente(?, ?, ?, ?, ?)",
            [calle, numero, cruzamiento, id_colonia, id_cp]);
        const direccionId = direccionResult[0][0]?.id_direccion;
        if (!direccionId) throw new Error("No se pudo obtener el ID de la dirección");

        // Insertar login cliente y obtener ID
        const [loginResult] = await connection.query("CALL insertar_login_cliente(?, ?, ?)", [email, '0000000000', 'Soy un comentario']);
        const idLogeo = loginResult[0][0]?.id_login;
        if (!idLogeo) throw new Error("No se pudo obtener el ID de login");
        // Insertar cliente y obtener ID
        const [clienteResult] = await connection.query(
            "CALL insertar_datos_cliente (?, ?, ?, ?, ?, ?, ?)",
            [name, apellidoP, apellidoM, direccionId, telefonoId, correoId, idLogeo]
        );

        const idCliente = clienteResult[0][0].id;
        if (!idCliente) throw new Error("No se pudo obtener el ID del cliente");

        await connection.commit(); // Confirmar transacción
        res.status(201).json({ mensaje: "Cliente registrado exitosamente", id_cliente: idCliente });

    } catch (error) {
        if (connection) await connection.rollback(); // Revertir cambios si hubo error
        console.error('Error al agregar cliente:', error);
        res.status(500).json({ error: error.message || 'Error al agregar cliente' });
    } finally {
        if (connection) connection.release(); // Liberar conexión
    }
});


app.put('/clientes/:id', async (req, res) => {
    const { id } = req.params;
    const { nombre, apellidopaterno, apellidomaterno, calle, numero, cruzamiento, colonia, ciudad, cp, correo, telefono } = req.body;

    console.log("Datos recibidos para actualización:", req.body);

    const connection = await pool.getConnection();
    await connection.beginTransaction();

    try {
        let correoId = 0;
        const [correoExiste] = await connection.query("SELECT id_correo FROM correo WHERE correo = ?", [correo]);

        if (correoExiste.length > 0) {
            correoId = correoExiste[0].id_correo;
            const [correoEnUso] = await connection.query(
                "SELECT id_correo FROM cliente WHERE correo_id = ? AND id_cliente = ?",
                [correoId, id]
            );

            if (correoEnUso.length === 0) {
                return res.status(400).json({ message: "Correo ya está en uso por otro cliente" });
            }
        } else {
            await connection.query("UPDATE correo SET correo = ? WHERE id_correo = (SELECT correo_id FROM cliente WHERE id_cliente = ?)", [correo, id]);
        }

        let telefonoId = 0;
        const [telefonoExiste] = await connection.query("SELECT id_telefono FROM telefono WHERE telefono = ?", [telefono]);

        if (telefonoExiste.length > 0) {
            telefonoId = telefonoExiste[0].id_telefono;
            const [telefonoEnUso] = await connection.query(
                "SELECT id_telefono FROM cliente WHERE telefono_id = ? AND id_cliente = ?",
                [telefonoId, id]
            );

            if (telefonoEnUso.length === 0) {
                return res.status(400).json({ message: "Teléfono ya está en uso por otro cliente" });
            }
        } else {
            await connection.query("UPDATE telefono SET telefono = ? WHERE id_telefono = (SELECT telefono_id FROM cliente WHERE id_cliente = ?)", [telefono, id]);
        }

        const [ciudadData] = await connection.query("SELECT id_ciudad FROM ciudad WHERE ciudad = ?", [ciudad]);
        const ciudadId = ciudadData.length > 0 ? ciudadData[0].id_ciudad : null;

        const [cpData] = await connection.query("SELECT id_cp FROM cp WHERE cp = ? AND ciudad_id = ?", [cp, ciudadId]);
        const cpId = cpData.length > 0 ? cpData[0].id_cp : null;

        const [coloniaData] = await connection.query("SELECT id_colonia FROM colonia WHERE colonia = ?", [colonia]);
        const coloniaId = coloniaData.length > 0 ? coloniaData[0].id_colonia : null;

        const [direccion] = await connection.query("SELECT direccion_id FROM cliente WHERE id_cliente = ?", [id]);
        const direccionId = direccion.length > 0 ? direccion[0].direccion_id : null;

        await connection.query(
            "UPDATE direccion SET calle = ?, numero = ?, cruzamiento = ?, colonia_id = ?, cp_id = ? WHERE id_direccion = ?",
            [calle, numero, cruzamiento, coloniaId, cpId, direccionId]
        );

        await connection.query(
            "UPDATE cliente SET nombre = ?, apellidopaterno = ?, apellidomaterno = ? WHERE id_cliente = ?",
            [nombre, apellidopaterno, apellidomaterno, id]
        );
        
        await connection.commit();
        res.json({ message: "Cliente actualizado correctamente" });
    } catch (error) {
        await connection.rollback();
        console.error("Error al actualizar cliente:", error);
        res.status(500).json({ message: "Error al actualizar cliente" });
    } finally {
        connection.release();
    }
});



// Iniciar el servidor en el puerto 3001
app.listen(3001, () => {
    console.log("Servidor corriendo en el puerto 3001");
});