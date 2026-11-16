const db = require('../db');

// 1. Listar todos los alimentos o filtrar por nombre (?q=) y/o supermercado (?supermercado_id=)
const getAlimentos = async (req, res) => {
  try {
    const { q, supermercado_id } = req.query;

    let sql = `
      SELECT 
        a.id,
        a.nombre,
        a.kcal,
        a.proteinas,
        a.hidratos,
        a.grasas,
        a.supermercado_id,
        s.nombre AS supermercado
      FROM alimentos a
      INNER JOIN supermercados s ON a.supermercado_id = s.id
      WHERE 1=1
    `;
    const params = [];

    if (q && q.trim() !== '') {
      sql += ' AND a.nombre LIKE ?';
      params.push(`%${q.trim()}%`);
    }

    if (supermercado_id) {
      sql += ' AND a.supermercado_id = ?';
      params.push(Number(supermercado_id));
    }

    sql += ' ORDER BY a.nombre ASC';

    const [rows] = await db.query(sql, params);
    res.json(rows);
  } catch (error) {
    console.error('Error al obtener alimentos:', error);
    res.status(500).json({ mensaje: 'Error interno al consultar los alimentos' });
  }
};

// 2. Obtener el listado de supermercados para el selector de filtros
const getSupermercados = async (req, res) => {
  try {
    const [rows] = await db.query('SELECT id, nombre FROM supermercados ORDER BY id ASC');
    res.json(rows);
  } catch (error) {
    console.error('Error al obtener supermercados:', error);
    res.status(500).json({ mensaje: 'Error interno al consultar los supermercados' });
  }
};

// 3. Obtener un alimento concreto por su ID
const getAlimentoById = async (req, res) => {
  try {
    const { id } = req.params;
    const [rows] = await db.query(
      `SELECT 
        a.id, a.nombre, a.kcal, a.proteinas, a.hidratos, a.grasas,
        a.supermercado_id, s.nombre AS supermercado
       FROM alimentos a
       INNER JOIN supermercados s ON a.supermercado_id = s.id
       WHERE a.id = ?`,
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({ mensaje: 'Alimento no encontrado' });
    }

    res.json(rows[0]);
  } catch (error) {
    console.error('Error al obtener el alimento:', error);
    res.status(500).json({ mensaje: 'Error interno al consultar el alimento' });
  }
};

module.exports = {
  getAlimentos,
  getSupermercados,
  getAlimentoById
};