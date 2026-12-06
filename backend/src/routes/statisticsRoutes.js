
const express = require('express');
const router = express.Router();

const {
  obtenirStatistiques,
} = require('../controllers/statisticsController');

// Route de consultation des statistiques
router.get('/', obtenirStatistiques);

module.exports = router;
