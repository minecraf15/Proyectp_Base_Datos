import React, { useState } from "react";
import { FaPlus, FaEdit, FaTrashAlt, FaSignOutAlt, FaUser, FaPhone, FaEnvelope, FaRoad, FaHome, FaMapMarkerAlt, FaRegMap, FaCity } from "react-icons/fa";
import "./Proveedores.css";

function Proveedores() {
  const [formData, setFormData] = useState({
    fabricante: "",
    telefono: "",
    correo: "",
    calle: "",
    numero: "",
    colonia: "",
    cp: "",
    ciudad: "",
  });

  const [proveedores, setProveedores] = useState([]);
  const [editIndex, setEditIndex] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleAdd = () => {
    if (editIndex !== null) {
      const updatedProveedores = [...proveedores];
      updatedProveedores[editIndex] = formData;
      setProveedores(updatedProveedores);
      setEditIndex(null);
    } else {
      setProveedores([...proveedores, formData]);
    }
    setFormData({
      fabricante: "",
      telefono: "",
      correo: "",
      calle: "",
      numero: "",
      colonia: "",
      cp: "",
      ciudad: "",
    });
  };

  const handleEdit = (index) => {
    setFormData(proveedores[index]);
    setEditIndex(index);
  };

  const handleDelete = (index) => {
    setProveedores(proveedores.filter((_, i) => i !== index));
  };

  return (
    <div className="proveedores-container">
      <div className="titulo-container">
        <h1>Gestión de Proveedores</h1>
      </div>
      <div className="subtitulo-container">
        <h2>Agregar/Editar Proveedor</h2>
      </div>
      <div className="mt-6">
        <div className="proveedores-grid">
          <div className="proveedores-input-container">
            <FaUser className="proveedores-input-icon" />
            <input
              className="proveedores-input"
              type="text"
              name="fabricante"
              placeholder="Nombre del fabricante"
              value={formData.fabricante}
              onChange={handleChange}
            />
          </div>
          <div className="proveedores-input-container">
            <FaPhone className="proveedores-input-icon" />
            <input
              className="proveedores-input"
              type="text"
              name="telefono"
              placeholder="Número telefónico"
              value={formData.telefono}
              onChange={handleChange}
            />
          </div>
          <div className="proveedores-input-container">
            <FaEnvelope className="proveedores-input-icon" />
            <input
              className="proveedores-input"
              type="text"
              name="correo"
              placeholder="Correo electrónico"
              value={formData.correo}
              onChange={handleChange}
            />
          </div>
          <div className="proveedores-input-container">
            <FaRoad className="proveedores-input-icon" />
            <input
              className="proveedores-input"
              type="text"
              name="calle"
              placeholder="Calle"
              value={formData.calle}
              onChange={handleChange}
            />
          </div>
          <div className="proveedores-input-container">
            <FaHome className="proveedores-input-icon" />
            <input
              className="proveedores-input"
              type="text"
              name="numero"
              placeholder="Número exterior"
              value={formData.numero}
              onChange={handleChange}
            />
          </div>
          <div className="proveedores-input-container">
            <FaMapMarkerAlt className="proveedores-input-icon" />
            <input
              className="proveedores-input"
              type="text"
              name="colonia"
              placeholder="Colonia"
              value={formData.colonia}
              onChange={handleChange}
            />
          </div>
          <div className="proveedores-input-container">
            <FaRegMap className="proveedores-input-icon" />
            <input
              className="proveedores-input"
              type="text"
              name="cp"
              placeholder="Código postal"
              value={formData.cp}
              onChange={handleChange}
            />
          </div>
          <div className="proveedores-input-container">
            <FaCity className="proveedores-input-icon" />
            <input
              className="proveedores-input"
              type="text"
              name="ciudad"
              placeholder="Ciudad"
              value={formData.ciudad}
              onChange={handleChange}
            />
          </div>
        </div>
      </div>
      <div className="mt-6 flex space-x-4 justify-center">
        <button
          className="proveedores-button proveedores-btn-agregar"
          onClick={handleAdd}
        >
          {editIndex !== null ? (
            <>
              <FaEdit /> Actualizar
            </>
          ) : (
            <>
              <FaPlus /> Agregar
            </>
          )}
        </button>
        <button className="proveedores-button proveedores-btn-salir">
          <FaSignOutAlt /> Salir
        </button>
      </div>
      <table className="proveedores-table">
        <thead>
          <tr>
            <th>Fabricante</th>
            <th>Teléfono</th>
            <th>Correo</th>
            <th>Calle</th>
            <th>Número</th>
            <th>Colonia</th>
            <th>CP</th>
            <th>Ciudad</th>
            <th>Acciones</th>
          </tr>
        </thead>
        <tbody>
          {proveedores.map((proveedor, index) => (
            <tr key={index}>
              <td>{proveedor.fabricante}</td>
              <td>{proveedor.telefono}</td>
              <td>{proveedor.correo}</td>
              <td>{proveedor.calle}</td>
              <td>{proveedor.numero}</td>
              <td>{proveedor.colonia}</td>
              <td>{proveedor.cp}</td>
              <td>{proveedor.ciudad}</td>
              <td>
                <div className="icon-container">
                  <FaEdit
                    className="icon-action"
                    onClick={() => handleEdit(index)}
                  />
                  <FaTrashAlt
                    className="icon-action"
                    onClick={() => handleDelete(index)}
                  />
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default Proveedores;