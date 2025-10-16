import React, { useState, useEffect, useMemo } from 'react';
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

function Clientes() {
    const [clientes, setClientes] = useState([]);
    const [eliminados, setEliminados] = useState([]);
    const [newCliente, setNewCliente] = useState({ name: '', address: '', ciudad: '', phone: '', email: '', codigopostal: '' });
    const [editCliente, setEditCliente] = useState(null);
    const [mostrarEliminados, setMostrarEliminados] = useState(false);

    useEffect(() => {
        // Carga los clientes desde la API al montar el componente
        fetch('/api/clientes')
            .then(response => response.json())
            .then(data => setClientes(data))
            .catch(error => console.error("Error al cargar clientes:", error));
    }, []);

    const addCliente = () => {
        fetch('/api/clientes', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newCliente)
        })
            .then(response => response.json())
            .then(data => {
                setClientes([...clientes, { ...newCliente, id: data.id }]);
                setNewCliente({ name: '', address: '', ciudad: '', phone: '', email: '', codigopostal: '' });
            })
            .catch(error => console.error("Error al agregar cliente:", error));
    };

    const updateCliente = () => {
        fetch(`/api/clientes/${editCliente.id}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(editCliente)
        })
            .then(() => {
                setClientes(clientes.map((cliente) => (cliente.id === editCliente.id ? editCliente : cliente)));
                setEditCliente(null);
            })
            .catch(error => console.error("Error al actualizar cliente:", error));
    };

    const deleteCliente = (id) => {
        fetch(`/api/clientes/${id}`, { method: 'DELETE' })
            .then(() => {
                const clienteEliminado = clientes.find((cliente) => cliente.id === id);
                setClientes(clientes.filter((cliente) => cliente.id !== id));
                setEliminados([...eliminados, clienteEliminado]);
            })
            .catch(error => console.error("Error al eliminar cliente:", error));
    };

    const recoverCliente = (id) => {
        // Implementa la lógica para recuperar un cliente eliminado desde la API
        const clienteRecuperado = eliminados.find((cliente) => cliente.id === id);
        setEliminados(eliminados.filter((cliente) => cliente.id !== id));
        setClientes([...clientes, clienteRecuperado]);
    };

    const totalClientes = useMemo(() => {
        return clientes.length;
    }, [clientes]);

    const totalEliminados = useMemo(() => {
        return eliminados.length;
    }, [eliminados]);

    return (
        <Container maxWidth="lg" sx={{ marginTop: '10px', marginBottom: '10px', padding: '8px' }}>
            <Typography variant="h4" gutterBottom>
                Gestión de Clientes
            </Typography>

            <Paper sx={{ padding: '20px', marginBottom: '20px' }}>
                <Typography variant="h5" gutterBottom>Agregar Cliente</Typography>
                <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: '10px' }}>
                    <TextField label="Nombre" value={newCliente.name}
                        onChange={(e) => setNewCliente({ ...newCliente, name: e.target.value })} fullWidth />
                    <TextField label="Dirección" value={newCliente.address}
                        onChange={(e) => setNewCliente({ ...newCliente, address: e.target.value })} fullWidth />
                    <TextField label="Ciudad" value={newCliente.ciudad}
                        onChange={(e) => setNewCliente({ ...newCliente, ciudad: e.target.value })} fullWidth />
                    <TextField label="Teléfono" value={newCliente.phone}
                        onChange={(e) => setNewCliente({ ...newCliente, phone: e.target.value })} fullWidth />
                    <TextField label="Correo" value={newCliente.email}
                        onChange={(e) => setNewCliente({ ...newCliente, email: e.target.value })} fullWidth />
                    <TextField label="Codigo postal" value={newCliente.codigopostal}
                        onChange={(e) => setNewCliente({ ...newCliente, codigopostal: e.target.value })} fullWidth />
                </Box>
                <Button variant="contained" onClick={addCliente} startIcon={<Add />} sx={{ marginTop: '10px' }}>
                    Agregar
                </Button>
            </Paper>

            <Paper sx={{ marginBottom: '20px', overflowX: 'auto' }}>
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>ID</TableCell>
                                <TableCell>Nombre</TableCell>
                                <TableCell>Dirección</TableCell>
                                <TableCell>Ciudad</TableCell>
                                <TableCell>Teléfono</TableCell>
                                <TableCell>Correo</TableCell>
                                <TableCell>Codigo postal</TableCell>
                                <TableCell>Acciones</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {(mostrarEliminados ? eliminados : clientes).map((cliente) => (
                                <TableRow key={cliente.id}>
                                    <TableCell>{cliente.id}</TableCell>
                                    <TableCell>{cliente.name}</TableCell>
                                    <TableCell>{cliente.address}</TableCell>
                                    <TableCell>{cliente.ciudad}</TableCell>
                                    <TableCell>{cliente.phone}</TableCell>
                                    <TableCell>{cliente.email}</TableCell>
                                    <TableCell>{cliente.codigopostal}</TableCell>
                                    <TableCell>
                                        {!mostrarEliminados ? (
                                            <>
                                                <Tooltip title="Editar">
                                                    <IconButton onClick={() => setEditCliente(cliente)}>
                                                        <Edit color="primary" />
                                                    </IconButton>
                                                </Tooltip>
                                                <Tooltip title="Eliminar">
                                                    <IconButton onClick={() => deleteCliente(cliente.id)}>
                                                        <Delete color="error" />
                                                    </IconButton>
                                                </Tooltip>
                                            </>
                                        ) : (
                                            <Tooltip title="Recuperar">
                                                <IconButton onClick={() => recoverCliente(cliente.id)}>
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

            <Button
                variant="contained"
                onClick={() => setMostrarEliminados(!mostrarEliminados)}
                sx={{ marginBottom: '20px' }}
            >
                {mostrarEliminados ? 'Ver Clientes Activos' : 'Ver Usuarios Eliminados'}
            </Button>

            {editCliente && (
                <Paper sx={{ padding: '20px', marginBottom: '20px' }}>
                    <Typography variant="h6" gutterBottom>Editar Cliente</Typography>
                    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: '10px' }}>
                        <TextField label="Nombre" value={editCliente.name} onChange={(e) => setEditCliente({ ...editCliente, name: e.target.value })} fullWidth />
                        <TextField label="Dirección" value={editCliente.address} onChange={(e) => setEditCliente({ ...editCliente, address: e.target.value })} fullWidth />
                        <TextField label="Ciudad" value={editCliente.ciudad} onChange={(e) => setEditCliente({ ...editCliente, ciudad: e.target.value })} fullWidth />
                        <TextField label="Teléfono" value={editCliente.phone} onChange={(e) => setEditCliente({ ...editCliente, phone: e.target.value })} fullWidth />
                        <TextField label="Correo" value={editCliente.email} onChange={(e) => setEditCliente({ ...editCliente, email: e.target.value })} fullWidth />
                        <TextField label="Codigo postal" value={editCliente.codigopostal} onChange={(e) => setEditCliente({ ...editCliente, codigopostal: e.target.value })} fullWidth />
                    </Box>
                    <Button variant="contained" onClick={updateCliente} sx={{ marginTop: '10px' }}>Actualizar</Button>
                </Paper>
            )}

            <Typography variant="h6" sx={{ marginTop: '20px' }}>Total de Clientes: {totalClientes}</Typography>
            <Typography variant="h6" sx={{ marginTop: '20px' }}>Total de Usuarios Eliminados: {totalEliminados}</Typography>
        </Container>
    );
}

export default Clientes;
