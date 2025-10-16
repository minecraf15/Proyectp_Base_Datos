import React, { useState } from 'react';
import './style.css';

function Sidebar() {
  const [isSidebarVisible, setIsSidebarVisible] = useState(true);
  const toggleSidebar = () => {
    setIsSidebarVisible(!isSidebarVisible);
  };

  return (
    <>
      {isSidebarVisible && (
        <aside className="sidebar">
          <div className="user-info">
            <button className="sidebar-toggle" onClick={toggleSidebar}>
            {isSidebarVisible ? 'Ocultar Sidebar' : 'Mostrar Sidebar'}
            </button>
            <img src="/ruta/a/tu/foto.jpg" alt="Foto de perfil" />
            <h3>Nombre del usuario</h3>
            <p>Rol del usuario</p>
          </div>
          <button>Order Now</button>
          <button>Salir</button>
        
        </aside>
      )}
    </>
  );
}

export default Sidebar;