
const express = require('express');
const router = express.Router();

const {
  obtenirHistorique,
} = require('../controllers/vehicleController');

// Route de consultation de l'historique
router.get('/historique', obtenirHistorique);

module.exports = router;
