import express from 'express';
import cors from 'cors';
import { createPool } from 'mysql2/promise';

const app = express();
const port = 3000;

// Configuración de la base de datos
const pool = createPool({
    host: '192.168.100.11', // Cambia la IP si es necesario
    port: 3306,
    database: 'testeobdsan',
    user: 'root',
    password: '123',
});

// Middleware
app.use(cors()); // Habilita CORS
app.use(express.json()); // Analiza JSON en las solicitudes



// Ruta para agregar un cliente
app.post('/api/clientes', async (req, res) => {
    const { name, address, ciudad, phone, email, codigopostal } = req.body;

    // Validación básica
    if (!name || !address || !ciudad || !phone || !email || !codigopostal) {
        return res.status(400).json({ error: 'Todos los campos son requeridos' });
    }

    try {
        const [result] = await pool.query(
            "INSERT INTO cliente (nombre, direccion_id, telefono_id, correo_id) VALUES (?, ?, ?, ?)",
            [name, address, phone, email] // Aquí es importante ajustar si tienes el ID real de dirección, teléfono y correo
        );
        res.status(201).json({ id: result.insertId });
    } catch (error) {
        console.error('Error al agregar cliente:', error);
        res.status(500).json({ error: 'Error al agregar cliente' });
    }
});

// Ruta para actualizar un cliente
app.put('/api/clientes/:id', async (req, res) => {
    const { name, address, phone, email } = req.body;
    const { id } = req.params;
    try {
        await pool.query(
            "UPDATE cliente SET nombre = ?, direccion_id = ?, telefono_id = ?, correo_id = ? WHERE id_cliente = ?",
            [name, address, phone, email, id]
        );
        res.sendStatus(204); // Indica que la actualización fue exitosa
    } catch (error) {
        console.error('Error al actualizar cliente:', error);
        res.status(500).send('Error interno del servidor');
    }
});

// Ruta para eliminar un cliente
app.delete('/api/clientes/:id', async (req, res) => {
    const { id } = req.params;
    try {
        await pool.query("DELETE FROM cliente WHERE id_cliente = ?", [id]);
        res.sendStatus(204);
    } catch (error) {
        console.error('Error al eliminar cliente:', error);
        res.status(500).send('Error interno del servidor');
    }
});

// Iniciar el servidor
app.listen(port, () => {
    console.log(`Servidor escuchando en el puerto ${port}`);
});
