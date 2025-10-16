import React, { useState } from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import MainPanel from './components/MainPanel';
import RightPanel from './components/RightPanel';
import Home from './pages/Home';
import Proveedores from './pages/Proveedores';
import Inventory from './pages/Inventory';
import Ventas from './pages/Ventas';
import Perfil from './components/perfil.js';
import Clientes from './pages/clientes.jsx';
import Usuarios from './pages/Usuarios.jsx';
import Login from './components/Login.js';

function App() {
  const [isSidebarVisible, setIsSidebarVisible] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarVisible(prevState => !prevState);
  };

  return (
    <Router>
      <div className="app-container">
        <Navbar toggleSidebar={toggleSidebar} />
        <div className="main-content">
          <Sidebar isSidebarVisible={isSidebarVisible} />
          <Routes>
            <Route exact path="/" element={<Home />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/Home" element={<MainPanel />} />
            <Route path="/right" element={<RightPanel />} />
            <Route path="/main" element={<MainPanel />} />
            <Route path="/proveedores" element={<Proveedores />} />
            <Route path="/ventas" element={<Ventas />} />
            <Route path="/usuarios" element={<Usuarios />} />
            <Route path="/perfil" element={<Perfil />} />
            <Route path="/clientes" element={<Clientes />} />
            <Route path="/Login" element={<Login />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
