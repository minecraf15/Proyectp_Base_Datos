import React, { useState, useMemo } from 'react';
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
import { Edit, Delete, Add, AddCircle } from '@mui/icons-material';

function Inventory() {
  const [products, setProducts] = useState([
    {
      id: 1,
      name: 'Producto 1',
      purchasePrice: 5,
      salePrice: 10,
      stock: 50,
      unit: 'kg',
      date: '2024-02-24',
      manufacturer: 'Fabricante A'
    },
    {
      id: 2,
      name: 'Producto 2',
      purchasePrice: 10,
      salePrice: 20,
      stock: 100,
      unit: 'lt',
      date: '2024-02-20',
      manufacturer: 'Fabricante B'
    }
  ]);

  const [newProduct, setNewProduct] = useState({
    name: '',
    purchasePrice: 0,
    salePrice: 0,
    stock: 0,
    unit: '',
    date: '',
    manufacturer: ''
  });

  const [editProduct, setEditProduct] = useState(null);

  const addProduct = () => {
    setProducts([...products, { ...newProduct, id: products.length + 1 }]);
    setNewProduct({
      name: '',
      purchasePrice: 0,
      salePrice: 0,
      stock: 0,
      unit: '',
      date: '',
      manufacturer: ''
    });
  };

  const updateProduct = () => {
    setProducts(products.map((product) => (product.id === editProduct.id ? editProduct : product)));
    setEditProduct(null);
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  const incrementStock = (id) => {
    setProducts(
      products.map((product) =>
        product.id === id ? { ...product, stock: product.stock + 1 } : product
      )
    );
  };

  const totalStock = useMemo(() => {
    return products.reduce((acc, product) => acc + product.stock, 0);
  }, [products]);
  return (
    <Container maxWidth="lg" sx={{ marginTop: '10px', marginBottom: '10px', padding: '8px' }}>
      <Typography variant="h4" gutterBottom>
        Inventario de Productos
      </Typography>

      {/* Formulario para agregar productos */}
      <Paper sx={{ padding: '20px', marginBottom: '20px' }}>
        <Typography variant="h5" gutterBottom>Agregar Producto</Typography>
        <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: '10px' }}>
          <TextField label="Nombre" value={newProduct.name} 
            onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} fullWidth />
          
          <TextField label="Precio de compra" type="number" value={newProduct.purchasePrice} 
            onChange={(e) => setNewProduct({ ...newProduct, purchasePrice: parseFloat(e.target.value) })} fullWidth />

          <TextField label="Precio de venta" type="number" value={newProduct.salePrice} 
            onChange={(e) => setNewProduct({ ...newProduct, salePrice: parseFloat(e.target.value) })} fullWidth />

          <TextField label="Stock" type="number" value={newProduct.stock} 
            onChange={(e) => setNewProduct({ ...newProduct, stock: parseInt(e.target.value) })} fullWidth />

          <TextField label="Unidad" value={newProduct.unit} 
            onChange={(e) => setNewProduct({ ...newProduct, unit: e.target.value })} fullWidth />

          <TextField
            label="Fecha"
            type="date"
            value={newProduct.date}
            onChange={(e) => setNewProduct({ ...newProduct, date: e.target.value })}
            InputLabelProps={{ shrink: true }}
            fullWidth
          />


          <TextField label="Fabricante" value={newProduct.manufacturer} 
            onChange={(e) => setNewProduct({ ...newProduct, manufacturer: e.target.value })} fullWidth />
        </Box>
        <Button variant="contained" onClick={addProduct} startIcon={<Add />} sx={{ marginTop: '10px' }}>
          Agregar
        </Button>
      </Paper>
      {/* Tabla de productos */}
      <Paper sx={{ marginBottom: '20px', overflowX: 'auto' }}>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Nombre</TableCell>
                <TableCell>Precio Compra</TableCell>
                <TableCell>Precio Venta</TableCell>
                <TableCell>Stock</TableCell>
                <TableCell>Unidad</TableCell>
                <TableCell>Fecha</TableCell>
                <TableCell>Fabricante</TableCell>
                <TableCell>Acciones</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell>{product.name}</TableCell>
                  <TableCell>{product.purchasePrice}</TableCell>
                  <TableCell>{product.salePrice}</TableCell>
                  <TableCell>{product.stock}</TableCell>
                  <TableCell>{product.unit}</TableCell>
                  <TableCell>{product.date}</TableCell>
                  <TableCell>{product.manufacturer}</TableCell>
                  <TableCell>
                    <Tooltip title="Editar">
                      <IconButton onClick={() => setEditProduct(product)}>
                        <Edit color="primary" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Eliminar">
                      <IconButton onClick={() => deleteProduct(product.id)}>
                        <Delete color="error" />
                      </IconButton>
                    </Tooltip>
                    <Tooltip title="Sumar Stock">
                      <IconButton onClick={() => incrementStock(product.id)}>
                        <AddCircle color="warning" />
                      </IconButton>
                    </Tooltip>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Formulario para editar productos */}
      {editProduct && (
        <Paper sx={{ padding: '20px', marginBottom: '20px' }}>
          <Typography variant="h6" gutterBottom>Editar Producto</Typography>
          <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '1fr 1fr' }, gap: '10px' }}>
            <TextField label="Nombre" value={editProduct.name} onChange={(e) => setEditProduct({ ...editProduct, name: e.target.value })} fullWidth />
            <TextField label="Precio de compra" type="number" value={editProduct.purchasePrice} onChange={(e) => setEditProduct({ ...editProduct, purchasePrice: parseFloat(e.target.value) })} fullWidth />
            <TextField label="Precio de venta" type="number" value={editProduct.salePrice} onChange={(e) => setEditProduct({ ...editProduct, salePrice: parseFloat(e.target.value) })} fullWidth />
            <TextField label="Stock" type="number" value={editProduct.stock} onChange={(e) => setEditProduct({ ...editProduct, stock: parseInt(e.target.value) })} fullWidth />
            <TextField label="Fabricante" value={editProduct.manufacturer} onChange={(e) => setEditProduct({ ...editProduct, manufacturer: e.target.value })} fullWidth />
          </Box>
          <Button variant="contained" onClick={updateProduct} sx={{ marginTop: '10px' }}>Actualizar</Button>
        </Paper>
      )}

      <Typography variant="h6" sx={{ marginTop: '20px' }}>Stock Total: {totalStock}</Typography>
    </Container>
  );
}

export default Inventory;
