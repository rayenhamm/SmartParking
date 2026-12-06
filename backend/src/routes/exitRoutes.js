
const express = require('express');
const router = express.Router();

const { enregistrerSortie } = require('../controllers/exitController');

// Route d'enregistrement d'une sortie
router.post('/', enregistrerSortie);

module.exports = router;
