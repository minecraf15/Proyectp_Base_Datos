import React, { useState, useEffect } from 'react';
import Swal from 'sweetalert2';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  TextField,
  Button,
  Box,
  Typography,
  Container,
  IconButton,
  Tooltip
} from '@mui/material';
import { Edit, Delete, Add, Restore } from '@mui/icons-material';
import axios, { Axios } from 'axios';
function Clientes() {
  const [updateError, setUpdateError] = useState('');
  const [updateSuccessMessage, setUpdateSuccessMessage] = useState('');
  const [showEditForm, setShowEditForm] = useState(false);
  const [loadingUpdate, setLoadingUpdate] = useState(false);
  const [error, setError] = useState("");


  const [clientes, setClientes] = useState([]);
  const [eliminados, setEliminados] = useState([]);
  const [newCliente, setNewCliente] = useState({
    name: '',
    apellidop: '',
    apellidom: '',
    ciudad: '',
    numero: '',
    cp: '',
    numerodecalle: '',
    cruzamiento: '',
    calle: '',
    colonia: '',
    phone: '',
    email: '',
    codigopostal: ''

  });
  const [editCliente, setEditCliente] = useState(null);
  const [mostrarEliminados, setMostrarEliminados] = useState(false);




  const [errors, setErrors] = useState({

  });

  // Función para evitar pegar/copiar
  const handlePasteCopy = (e) => {
    e.preventDefault();
  };

  // Validación solo para letras (sin números ni símbolos) en Nombre y Apellidos
  const handleNameInput = (e, setter, fieldName, maxLength) => {
    const value = e.target.value;
    const newValue = value.replace(/[^a-zA-ZáéíóúÁÉÍÓÚñÑ\s]/g, '');  // Solo letras y espacios
    setter({ ...newCliente, [fieldName]: newValue.slice(0, maxLength) });
  };

  // Validación alfanumérica (letras y números)
  const handleAlphanumericInput = (e, setter, fieldName, maxLength) => {
    const value = e.target.value;

    // Solo permite letras, números, espacios y guiones
    let newValue = value.replace(/[^a-zA-Z0-9\s-]/g, '')
      .replace(/\s{2,}/g, ' ')  // Reemplaza múltiples espacios consecutivos por uno solo
      .trim();

    // Cuenta cuántos espacios hay
    const spaceCount = (newValue.match(/\s/g) || []).length;

    // Si hay más de 3 espacios, eliminar los adicionales
    if (spaceCount > 3) {
      newValue = newValue.split(' ').slice(0, 4).join(' ');  // Limita a 3 espacios (4 partes)
    }

    // Asigna el valor al estado, limitando la longitud máxima
    setter({ ...newCliente, [fieldName]: newValue.slice(0, maxLength) });
  };



  // Validación de números (solo números)
  const handleNumberInput = (e, setter, fieldName, maxLength) => {
    const value = e.target.value;
    const newValue = value.replace(/[^0-9]/g, '');  // Solo números
    setter({ ...newCliente, [fieldName]: newValue.slice(0, maxLength) });
  };

  // Validación de texto
  const handleTextInput = (e, setter, fieldName, maxLength) => {
    const value = e.target.value;
    setter({ ...newCliente, [fieldName]: value.slice(0, maxLength) });
  };

  const validate = () => {
    let newErrors = {};
    let valid = true;

    // Validación de nombre
    if (!newCliente.name || !/^[a-zA-ZáéíóúÁÉÍÓÚñÑ\s]+$/.test(newCliente.name)) {
      newErrors.name = 'El nombre debe contener solo letras';
      valid = false;
    }

    // Validación de teléfono
    if (!/^\d{10}$/.test(newCliente.phone)) {
      newErrors.phone = 'El teléfono debe tener 10 dígitos';
      valid = false;
    }

    // Validación de email
    if (!/^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(newCliente.email)) {
      newErrors.email = 'Correo electrónico inválido';
      valid = false;
    }

    // Validación de código postal
    if (!/^\d{5}$/.test(newCliente.codigopostal)) {
      newErrors.codigopostal = 'El código postal debe tener 5 dígitos';
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  useEffect(() => {
    // Cargar clientes desde el backend cuando el componente se monta
    fetchClientes();
  }, []);
  //visualizar la tabñla de la abase de datsos
  const fetchClientes = async () => {
    try {
      const response = await axios.get('http://localhost:3001/clientes');
      setClientes(response.data);
    } catch (error) {
      console.error('Error fetching clientes:', error);
      // Maneja el error adecuadamente (por ejemplo, muestra un mensaje al usuario)
    }
  };

  const addCliente = async () => {
    try {
      const clienteAEnviar = {
        name: newCliente.name,
        apellidoP: newCliente.apellidopat,
        apellidoM: newCliente.apellidomat,
        calle: newCliente.calle,
        numero: newCliente.numero,
        cruzamiento1: newCliente.cruzamiento1,
        cruzamiento2: newCliente.cruzamiento2,
        colonia: newCliente.colonia,
        ciudad: newCliente.ciudad,
        cp: newCliente.codigopostal,
        phone: newCliente.phone,
        email: newCliente.email
      };
      const response = await axios.post('http://localhost:3001/clientes', clienteAEnviar, {
        headers: { 'Content-Type': 'application/json' },
      });

      if (response.status === 201) {
        fetchClientes();
        setClientes([...clientes, { ...clienteAEnviar, id: response.data.id }]);
        setNewCliente({
          id: '',
          name: '',
          apellidop: '',
          apellidom: '',
          ciudad: '',
          numero: '',
          cp: '',
          numerodecalle: '',
          cruzamiento1: '',
          cruzamiento2: '',
          calle: '',
          colonia: '',
          phone: '',
          email: '',
          codigopostal: ''
        });

        // Alerta de éxito con SweetAlert2
        Swal.fire({
          icon: 'success',
          title: '¡Cliente registrado correctamente!',
          showConfirmButton: false,
          timer: 1500
        });

      } else {
        alert(response.data.error || 'Error al agregar cliente');
      }
    } catch (error) {
      console.error("Error en addCliente:", error);  // LOG para ver errores en la consola
      console.log("Respuesta del error:", error.response?.data);  // Ver detalles del error en consola
      alert(error.response?.data?.error || 'Error al agregar cliente');
    }
  };



  const deleteCliente = async (id) => {

    // Muestra una alerta de confirmación antes de eliminar
    const result = await Swal.fire({
      title: '¿Estás seguro?',
      text: "¡Esta acción no se puede deshacer!",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Sí, eliminar',
      cancelButtonText: 'Cancelar',
      reverseButtons: true
    });
    try {
      // Muestra una alerta de confirmación antes de eliminar


      if (result.isConfirmed) {
        // Si el usuario confirma, proceder con la eliminación
        const response = await fetch(`http://localhost:3001/clientes/${id}`, {
          method: 'DELETE',
        });

        if (!response.ok) {
          const errorData = await response.json();
          console.error('Error en el servidor:', errorData);
          throw new Error(errorData.error || 'Error desconocido al eliminar cliente');
        }

        const responseData = await response.json();
        console.log('Respuesta del servidor:', responseData); // Verifica la respuesta
        setClientes((prevClientes) => prevClientes.filter((cliente) => cliente.id !== id));

        // Alerta de éxito con SweetAlert2
        Swal.fire({
          icon: 'success',
          title: '¡Cliente eliminado correctamente!',
          showConfirmButton: false,
          timer: 1500
        });
      } else {
        // Si el usuario cancela, muestra un mensaje
        Swal.fire({
          icon: 'info',
          title: 'Operación cancelada',
          showConfirmButton: false,
          timer: 1500
        });
      }
    } catch (error) {
      console.error('Error al eliminar cliente:', error);
      Swal.fire({
        icon: 'error',
        title: `Error al eliminar cliente: ${error.message}`,
        showConfirmButton: true
      });
    }
  };

  const edit = async (id) => {
    if (!id) {
      alert("No se recibió un ID válido para actualizar");
      return;
    }

    try {
      const response = await fetch(`http://localhost:3001/clientes/${id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(editCliente)
      });

      if (response.ok) {
        setClientes(clientes.map(cliente => cliente.id_cliente === id ? editCliente : cliente));
        setEditCliente(null);
      } else {
        console.error("Error al actualizar cliente");
      }
    } catch (error) {
      console.error("Error al actualizar cliente:", error);
    }
  }



  let idClienteTemporal = null;

  const guardarIdEdit = (id) => {
    idClienteTemporal = id;
    console.log(`ID ${id} guardado temporalmente.`);
  };

  const borrarIdEdit = () => {
    idClienteTemporal = null;
    console.log("ID eliminado.");
  };
  // Función para cargar datos del cliente en el formulario
  const handleEditCliente = async (idCliente) => {
    try {
      console.log("Este es el id del ciente :", idCliente);
      const response = await axios.get(`http://localhost:3001/clientes_actuali/${idCliente}`);
      const cliente = response.data;
      console.log("hgsfhjsvsbvshsh", cliente.Apellido_Materno, cliente.Apellido_Paterno);
      setNewCliente({
        name: cliente.name,
        apellidopat: cliente.Apellido_Paterno,
        apellidomat: cliente.Apellido_Materno,
        calle: cliente.Calle,
        numero: cliente.Numero_Calle,
        cruzamiento: cliente.Cruzamientos, // Asegurar coincidencia con backend
        colonia: cliente.Colonia,
        ciudad: cliente.Ciudad,
        codigopostal: cliente.CP, // Asegurar coincidencia con backend
        phone: cliente.Telefono,
        email: cliente.Correo,
      });


    } catch (error) {
      console.error("Error al obtener datos del cliente:", error);
    }
  };



  // Función para manejar cambios en los inputs
  const handleInputChange = (e) => {
    setEditCliente({ ...editCliente, [e.target.name]: e.target.value });
  };



  // Define el estado inicial de editCliente
  const initialEditState = {
    id_cliente: null,
    name: '',
    apellidopat: '',
    apellidomat: '',
    calle: '',
    numero: '',
    cruzamiento: '',
    colonia: '',
    ciudad: '',
    codigopostal: '',
    phone: '',
    email: '',
  };


  const updateCliente = async () => {
    setLoadingUpdate(true);  // Muestra que está cargando
    setUpdateError(null);  // Resetea cualquier error previo
    setUpdateSuccessMessage('');  // Resetea el mensaje de éxito



    try {
      // Datos que se enviarán al backend
      const dataToUpdate = {
        id: newCliente.id,
        name: newCliente.name,
        apellidopat: newCliente.apellidopat,
        apellidomat: newCliente.apellidomat,
        calle: newCliente.calle,
        numero: newCliente.numero,
        cruzamiento1: newCliente.cruzamiento1,
        cruzamiento2: newCliente.cruzamiento2,
        colonia: newCliente.colonia,
        ciudad: newCliente.ciudad,
        codigopostal: newCliente.codigopostal,
        phone: newCliente.phone,
        email: newCliente.email,
      };

      console.log("Enviando datos al backend:", dataToUpdate);

      // Realiza la solicitud PUT al backend
      const response = await axios.put(`http://localhost:3001/clientes/${newCliente.id}`, dataToUpdate, {
        headers: {
          'Content-Type': 'application/json',
        },
      });

      // Si la respuesta no es exitosa, muestra el error
      if (response.status !== 200) {
        setUpdateError(`Error al actualizar el cliente: ${response.statusText}`);
        return;
      }

      // Si todo salió bien, muestra el mensaje de éxito
      console.log('Cliente actualizado exitosamente');
      setUpdateSuccessMessage('Cliente actualizado correctamente.');

      // Actualiza el cliente en el estado
      setClientes(prevClientes =>
        prevClientes.map(cliente =>
          cliente.id_cliente === editCliente.id_cliente ? { ...cliente, ...dataToUpdate } : cliente
        )
      );

      // Cierra el formulario de edición
      setShowEditForm(false);
      setEditCliente(initialEditState);  // Resetea el cliente a su estado inicial

    } catch (error) {
      console.error('Error al actualizar el cliente:', error);
      setUpdateError(`Error inesperado al actualizar el cliente: ${error.message}`);
    } finally {
      setLoadingUpdate(false);  // Finaliza la carga
      setTimeout(() => setUpdateSuccessMessage(''), 3000);  // Limpia el mensaje de éxito después de 3 segundos
    }
  };

  const recoverCliente = (id) => {
    const clienteRecuperado = eliminados.find((cliente) => cliente.id === id);
    setEliminados(eliminados.filter((cliente) => cliente.id !== id));
    setClientes([...clientes, clienteRecuperado]);
  };



  //validaciones del inpujs






  return (
    <Container maxWidth="lg" sx={{ marginTop: '10px', marginBottom: '10px', padding: '8px' }}>
      <Typography variant="h4" gutterBottom>
        Gestión de Clientes
      </Typography>

      <Paper sx={{ padding: '20px', marginBottom: '20px' }}>
        <Typography variant="h5" gutterBottom>Agregar Cliente</Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: '10px' }}>
          <TextField label="id" value={newCliente.id} onChange={(e) => setNewCliente({ ...newCliente, id: e.target.value })} fullWidth sx={{
            display
              : "none"
          }} />
          <TextField
            label="Nombre"
            variant="outlined"
            value={newCliente.name}
            onChange={(e) => handleNameInput(e, setNewCliente, 'name', 50)}
            fullWidth
            error={!!errors.name}
            helperText={errors.name}
            onPaste={handlePasteCopy}
            onCopy={handlePasteCopy}
            vali={validate}
          />
          <TextField
            label="Apellido Paterno"
            variant="outlined"
            value={newCliente.apellidopat}
            onChange={(e) => handleNameInput(e, setNewCliente, 'apellidopat', 50)}
            fullWidth
            error={!!errors.apellidopat}
            helperText={errors.apellidopat}
            onPaste={handlePasteCopy}
            onCopy={handlePasteCopy}

          />
          <TextField
            label="Apellido Materno"
            variant="outlined"
            value={newCliente.apellidomat}
            onChange={(e) => handleNameInput(e, setNewCliente, 'apellidomat', 50)}
            fullWidth
            error={!!errors.apellidomat}
            helperText={errors.apellidomat}
            onPaste={handlePasteCopy}
            onCopy={handlePasteCopy}
          />
          <TextField
            label="Número de Calle"
            variant="outlined"
            value={newCliente.numero}
            onChange={(e) => handleNumberInput(e, setNewCliente, 'numero', 15)}
            fullWidth
            error={!!errors.numero}
            helperText={errors.numero}
            onPaste={handlePasteCopy}
            onCopy={handlePasteCopy}
            vali={validate}
          />
          <TextField label="Colonia" value={newCliente.colonia} onChange={(e) => setNewCliente({ ...newCliente, colonia: e.target.value })} fullWidth />
          <TextField
            label="Cruzamiento"
            variant="outlined"
            value={newCliente.cruzamiento}
            onChange={(e) => handleAlphanumericInput(e, setNewCliente, 'cruzamiento', 20)}
            fullWidth
            error={!!errors.cruzamiento}
            helperText={errors.cruzamiento}
            onPaste={handlePasteCopy}
            onCopy={handlePasteCopy}
          />
          <TextField
            label="Calle"
            variant="outlined"
            value={newCliente.calle}
            onChange={(e) => handleAlphanumericInput(e, setNewCliente, 'calle', 7)}
            fullWidth
            error={!!errors.calle}
            helperText={errors.calle}
            onPaste={handlePasteCopy}
            onCopy={handlePasteCopy}
          />
          <TextField label="Ciudad" value={newCliente.ciudad} onChange={(e) => setNewCliente({ ...newCliente, ciudad: e.target.value })} fullWidth />
          <TextField
            label="Teléfono"
            variant="outlined"
            value={newCliente.phone}
            onChange={(e) => handleNumberInput(e, setNewCliente, 'phone', 10)}
            fullWidth
            error={!!errors.phone}
            helperText={errors.phone}
            onPaste={handlePasteCopy}
            onCopy={handlePasteCopy}
          />
          <TextField
            label="Correo Electrónico"
            variant="outlined"
            value={newCliente.email}
            onChange={(e) => handleTextInput(e, setNewCliente, 'email', 50)}
            fullWidth
            error={!!errors.email}
            helperText={errors.email}
            vali={validate}
            onPaste={handlePasteCopy}
            onCopy={handlePasteCopy}
          />
          <TextField
            label="Código Postal"
            variant="outlined"
            value={newCliente.codigopostal}
            onChange={(e) => handleTextInput(e, setNewCliente, 'codigopostal', 50)}
            fullWidth
            error={!!errors.codigopostal}
            helperText={errors.codigopostal}
            onPaste={handlePasteCopy}
            onCopy={handlePasteCopy}
          />
        </Box>
        <Button variant="contained" onClick={addCliente} startIcon={<Add />} sx={{ marginTop: '10px' }}>
          Agregar
        </Button>
        <Button
          variant="contained"
          color="primary"
          onClick={updateCliente}
          sx={{ marginTop: '10px', alignItems: 'center', display: 'flex' }}
          startIcon={<Edit />}

        >
          Guardar Datos
        </Button>



      </Paper>

      <Paper sx={{ marginBottom: '20px', overflowX: 'auto' }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Nombre</TableCell>
                <TableCell>Teléfono</TableCell>
                <TableCell>Correo</TableCell>
                <TableCell>Calle</TableCell>
                <TableCell>Cruzamiento</TableCell>
                <TableCell>Colonia</TableCell>
                <TableCell>Codigo postal</TableCell>
                <TableCell>Ciudad</TableCell>
                <TableCell>Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {(mostrarEliminados ? eliminados : clientes).map((cliente) => (
                <TableRow key={cliente.id}>

                  <TableCell>{cliente.Nombre_Completo}</TableCell>
                  <TableCell>{cliente.Telefono}</TableCell>
                  <TableCell>{cliente.Correo}</TableCell>
                  <TableCell>{cliente.Calle}</TableCell>
                  <TableCell>{cliente.Cruzamientos}</TableCell>
                  <TableCell>{cliente.Colonia}</TableCell>
                  <TableCell>{cliente.CP}</TableCell>
                  <TableCell>{cliente.Ciudad}</TableCell>
                  <TableCell>
                    {!mostrarEliminados ? (
                      <>
                        <Tooltip title="Editar">
                          <IconButton onClick={() => handleEditCliente(cliente.id)}>
                            <Edit color="primary" />
                          </IconButton>
                        </Tooltip>


                        <Tooltip title="Eliminar">
                          <IconButton
                            onClick={() => {
                              const id = cliente.id;  // Usamos cliente.id
                              console.log('ID del cliente:', id);  // Verifica que el ID es correcto
                              if (typeof id === 'number' && !isNaN(id)) {
                                deleteCliente(id);
                              } else {
                                alert("ID de cliente no válido");
                              }
                            }}
                          >
                            <Delete color="error" />
                          </IconButton>

                        </Tooltip>
                      </>
                    ) : (
                      <Tooltip title="Recuperar">
                        <IconButton onClick={() => recoverCliente(cliente.id_cliente)}>
                          <Restore color="success" />
                        </IconButton>
                      </Tooltip>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Container >
  );
}

export default Clientes;
