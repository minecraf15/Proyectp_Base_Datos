import React from 'react';
import { Link } from 'react-router-dom'; // Importa Link
import './style.css';

function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo"> <a href='yo'>Yo</a> </div>
      <ul className="menu">
        <li><Link to="/perfil">Perfil</Link></li>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/inventory">Inventario</Link></li>
        <li><Link to="/clientes">Clientes</Link></li>
        <li><Link to="/mas-opciones">Más opciones</Link></li>
      </ul>
    </nav>
  );
}

export default Navbar;