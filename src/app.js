const express = require('express');
const cors = require('cors');
require('dotenv').config();

const db = require('./db');
const alimentosRoutes = require('./routes/alimentosRoutes');
const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta de prueba
app.get('/', (req, res) => {
  res.json({ mensaje: '¡Servidor de NutriFit funcionando correctamente!' });
});
app.use('/api/alimentos', alimentosRoutes);

// Comprobar conexión a la base de datos y arrancar el servidor
const PORT = process.env.PORT || 3000;

async function iniciarServidor() {
  try {
    const [filas] = await db.query('SELECT 1 + 1 AS resultado');
    console.log('✅ Conexión a la base de datos MySQL establecida con éxito.');
    
    app.listen(PORT, () => {
      console.log(`🚀 Servidor NutriFit corriendo en http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('❌ Error al conectar a la base de datos:', error.message);
  }
}

iniciarServidor();