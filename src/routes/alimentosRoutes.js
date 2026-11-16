const express = require('express');
const router = express.Router();
const {
  getAlimentos,
  getSupermercados,
  getAlimentoById
} = require('../controllers/alimentosController');

// Rutas base bajo /api/alimentos
router.get('/', getAlimentos);
router.get('/supermercados', getSupermercados);
router.get('/:id', getAlimentoById);

module.exports = router;