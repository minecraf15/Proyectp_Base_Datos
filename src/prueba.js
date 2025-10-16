import { pool } from './database/conexion.js';

// Asegurarse de que la función sea asíncrona
const getunidad = async () => {
  try {
    // Esperar a que la consulta se resuelva
    const [rows, fields] = await pool.query("SELECT id_unidad, unidad FROM unidad;");
    console.log(rows); // rows contiene los resultados de la consulta
  } catch (error) {
    console.error(error); // Si hay un error, se maneja aquí
  }
};

getunidad();
