import React, { useState } from "react";
import "./Ventas.css";

const initialProducts = [
  { id: 1, name: "Producto AafddddddddAafddddddddddddddddddddddddddgddddddddddddddddddg", stock: 50, purchasePrice: 8000, salePrice: 9400, unit: "cuarentatriti", manufacturer: "Marca X" },
  { id: 2, name: "Producto B", stock: 30, purchasePrice: 6000, salePrice: 7652, unit: "Caja", manufacturer: "Marca Y" },
  { id: 3, name: "Producto C", stock: 20, purchasePrice: 1000, salePrice: 1451, unit: "Unidad", manufacturer: "Marca Z" },
  { id: 4, name: "Producto D", stock: 40, purchasePrice: 8500, salePrice: 9729, unit: "Bolsa", manufacturer: "Marca W" },
  { id: 5, name: "Producto E", stock: 15, purchasePrice: 12000, salePrice: 14400, unit: "Pieza", manufacturer: "Marca X" },
  { id: 6, name: "Producto F", stock: 25, purchasePrice: 7500, salePrice: 8900, unit: "Caja", manufacturer: "Marca Y" },
  { id: 7, name: "Producto G", stock: 100, purchasePrice: 500, salePrice: 750, unit: "Unidad", manufacturer: "Marca Z" },
  { id: 8, name: "Producto H", stock: 60, purchasePrice: 4000, salePrice: 5300, unit: "Bolsa", manufacturer: "Marca W" },
  { id: 9, name: "Producto I", stock: 80, purchasePrice: 2300, salePrice: 2900, unit: "Pieza", manufacturer: "Marca X" },
  { id: 10, name: "Producto J", stock: 50, purchasePrice: 1500, salePrice: 1800, unit: "Caja", manufacturer: "Marca Y" },
];

const Sales = () => {
  const [cart, setCart] = useState([]);
  const [products] = useState(initialProducts);
  const [paymentMethod, setPaymentMethod] = useState(""); // Estado para el método de pago

  const addToCart = (product) => {
    const existing = cart.find((item) => item.id === product.id);
    if (existing) {
      setCart(
        cart.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        )
      );
    } else {
      setCart([...cart, { ...product, quantity: 1 }]);
    }
  };

  const removeFromCart = (id) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const totalAmount = cart.reduce((acc, prod) => acc + prod.salePrice * prod.quantity, 0);

  const handlePaymentMethodChange = (event) => {
    setPaymentMethod(event.target.value);
  };

  const handleGenerateSale = () => {
    if (!paymentMethod) {
      alert("Debe seleccionar un método de pago.");
    } else {
      alert("Venta generada.");
    }
  };

  return (
    <div className="sales-container">
      <h2 className="header">Crear Venta</h2>
      <div className="sales-content">
        <div className="products-panel">
          <h3 className="subtitle__12">Productos</h3>
          <table className="product-table">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Stock</th>
                <th>Compra</th>
                <th>Venta</th>
                <th>Unidad</th>
                <th>Fabricante</th>
                <th>Agregar</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>{product.name}</td>
                  <td>{product.stock}</td>
                  <td>${product.purchasePrice}</td>
                  <td>${product.salePrice}</td>
                  <td>{product.unit}</td>
                  <td>{product.manufacturer}</td>
                  <td>
                    <button onClick={() => addToCart(product)} className="add-btn">➕</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="cart-panel">
          <h3 className="subtitle__12" >Carrito</h3>
          <table className="cart-table">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Cantidad</th>
                <th>Precio individual</th>
                <th>Subtotal</th>
                <th>Eliminar</th>
              </tr>
            </thead>
            <tbody>
              {cart.map((item) => (
                <tr key={item.id}>
                  <td>{item.name}</td>
                  <td>{item.quantity}</td>
                  <td>${item.salePrice}</td>
                  <td>${item.salePrice * item.quantity}</td>
                  <td>
                    <button onClick={() => removeFromCart(item.id)} className="delete-btn">❌</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <h3>Total: ${totalAmount}</h3>

          <div className="payment-method">
            <h3>Método de pago</h3>
            <select value={paymentMethod} onChange={handlePaymentMethodChange}>
              <option value="">Seleccionar método</option>
              <option value="efectivo">Efectivo</option>
              <option value="tarjeta">Tarjeta de crédito/débito</option>
            </select>
          </div>

          <button className="confirm-btn" onClick={handleGenerateSale}>
            Generar Venta
          </button>
        </div>
      </div>

      <div className="sales-summary">
        <div className="sales-list">
          <h3>Historial de Ventas</h3>
          <table className="history-table">
            <thead>
              <tr>
                <th>Cantidad</th>
                <th>Total</th>
                <th>Fecha</th>
                <th>Hora</th>
                <th>Cliente</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>2</td>
                <td>$13.92</td>
                <td>12/10/2024</td>
                <td>03:25</td>
                <td>Jesus Eduardo</td>
              </tr>
              <tr>
                <td>1</td>
                <td>$696.00</td>
                <td>15/10/2024</td>
                <td>14:28</td>
                <td>Jesus Eduardo</td>
              </tr>
            </tbody>
          </table>
        </div>

        <div className="sales-overview">
          <h3>Resumen de Ventas: Productos Vendidos</h3>
          <button className="view-button">Ver</button>
          <table className="overview-table">
            <thead>
              <tr>
                <th>Producto</th>
                <th>Unidad</th>
                <th>Cantidad</th>
                <th>Subtotal</th>
                <th>Fecha</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>LALA</td>
                <td>Unitario</td>
                <td>1</td>
                <td>$214.00</td>
                <td>04/11/2024</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Sales;