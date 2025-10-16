import React from 'react';
import { BrowserRouter as Router, Route, Routes } from 'react-router-dom';
import './App.css';
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import MainPanel from './components/MainPanel';
import RightPanel from './components/RightPanel';
import Home from './pages/Home';
import Inventory from './pages/Inventory';
import Perfil from './components/perfil'

function App() {
  return (
    <Router>
      <div className="app-container">
        <Navbar />
        <div className="main-content">
          <Sidebar />
          <Routes>
            <Route exact path="/" element={<Home />} />
            <Route path="/inventory" element={<Inventory />} />
            <Route path="/Home" element={<MainPanel />} />
            <Route path="/right" element={<RightPanel />} />
            <Route path="/main" element={<MainPanel />} />
            <Route path="/perfil" element={<Perfil />} />
          </Routes>
          
        </div>
      </div>
    </Router>
  );
}

export default App;