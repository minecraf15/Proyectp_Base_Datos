import React from 'react';
import './sidebar.css';
import { Link } from 'react-router-dom';  // Importa Link de react-router-dom
import { FaUser, FaShoppingCart, FaBoxes, FaUsers, FaSignOutAlt } from 'react-icons/fa'; 
import sosa from "../img/logo.jpg"

function Sidebar({ isSidebarVisible }) {
  return (
    <div className={`sidebar ${isSidebarVisible ? 'visible' : 'hidden'}`}>
      <aside className="sidebar-content">
        <div className="user-info">
          <img src={sosa} alt="Foto de perfil" className="user-avatar" />
          <h3>Nombre del usuario</h3>
          <p>Rol del usuario</p>
        </div>

        <nav className="sidebar-menu">
          <ul className="menu--sidebar">
            {/* Enlaces utilizando Link para navegación interna */}
            <li><Link to="/perfil"><FaUser className="icon" /> Perfil</Link></li>
            <li><Link to="/ventas"><FaShoppingCart className="icon" /> Ventas</Link></li>
            <li><Link to="/inventory"><FaBoxes className="icon" /> Inventario</Link></li>
            <li><Link to="/clientes"><FaUsers className="icon" /> Clientes</Link></li>
          </ul>
        </nav>

        <button className="logout-btn">
          <FaSignOutAlt className="icon" /> Cerrar sesión
        </button>
      </aside>
    </div>
  );
}

export default Sidebar;
