
const express = require('express');
const router = express.Router();

const { enregistrerEntree } = require('../controllers/entryController');

// Route d'enregistrement d'une entrée
router.post('/', enregistrerEntree);

module.exports = router;
