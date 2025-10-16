import React, { useState } from "react";
import { FaEdit, FaTrash } from "react-icons/fa";
import "./Usuarios.css";

function Usuarios() {
  const [formData, setFormData] = useState({
    nombre: "",
    correo: "",
    contrasena: "",
  });

  const [usuarios, setUsuarios] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAdd = () => {
    if (editIndex !== null) {
      const updatedUsuarios = [...usuarios];
      updatedUsuarios[editIndex] = formData;
      setUsuarios(updatedUsuarios);
      setEditIndex(null);
    } else {
      setUsuarios([...usuarios, formData]);
    }
    setFormData({
      nombre: "",
      correo: "",
      contrasena: "",
    });
  };

  const handleEdit = (index) => {
    setFormData(usuarios[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    setUsuarios(usuarios.filter((_, i) => i !== index));
  };

  return (
    <div className="usuarios-container">
      <table className="usuarios-table">
        <thead>
          <tr>
            <th>Nombre</th>
            <th>Correo</th>
            <th>Contraseña</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {usuarios.map((usuario, index) => (
            <tr key={index}>
              <td>{usuario.nombre}</td>
              <td>{usuario.correo}</td>
              <td>{usuario.contrasena}</td>
              <td>
                <div className="icon-container">
                  <FaEdit className="icon-action" onClick={() => handleEdit(index)} />
                  <FaTrash className="icon-action" onClick={() => handleDelete(index)} />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="usuarios-form">
        <div className="usuarios-grid">
          <input className="usuarios-input" type="text" name="nombre" placeholder="Nombre" value={formData.nombre} onChange={handleChange} />
          <input className="usuarios-input" type="email" name="correo" placeholder="Correo electrónico" value={formData.correo} onChange={handleChange} />
          <input className="usuarios-input" type="password" name="contrasena" placeholder="Contraseña" value={formData.contrasena} onChange={handleChange} />
        </div>
      </div>
      <div className="mt-6 flex space-x-4">
        <button className="usuarios-button usuarios-btn-agregar" onClick={handleAdd}>{editIndex !== null ? "Actualizar" : "Agregar"}</button>
        <button className="usuarios-button usuarios-btn-salir">Salir</button>
      </div>
    </div>
  );
}

export default Usuarios;

