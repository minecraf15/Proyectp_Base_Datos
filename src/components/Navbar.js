import React from 'react';
import { Link } from 'react-router-dom';
import './navbar.css';
import sosa from '../img/x-twitter-logo-on-black-circle-5694247.png';

function Navbar({ toggleSidebar }) {
  return (
    <nav className="navbar">
      <div className="logo" onClick={toggleSidebar}>
        <img src={sosa} alt="Logo" className="navbar-logo" />
      </div>
      <ul className="menu">
        <li><Link to="/perfil">Perfil</Link></li>
        <li><Link to="/">Home</Link></li>
        <li><Link to="/inventory">Inventario</Link></li>
        <li><Link to="/clientes">Clientes</Link></li>
        <li><Link to="/proveedores">Proveedores</Link></li>
        <li><Link to="/ventas">Ventas</Link></li>
        <li><Link to="/Login">Login</Link></li>

      </ul>
    </nav>
  );
}

export default Navbar;
