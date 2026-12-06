
const express = require('express');
const cors = require('cors');

const app = express();

// Connexion à la base de données
const db = require('./config/database');

// Routes
const entryRoutes = require('./routes/entryRoutes');
const exitRoutes = require('./routes/exitRoutes');
const vehicleRoutes = require('./routes/vehicleRoutes');
const statisticsRoutes = require('./routes/statisticsRoutes');

// Middlewares
app.use(cors());
app.use(express.json());

// Vérification du serveu
app.get('/api/sante', (req, res) => {
  try {
    const tables = db.prepare(`
      SELECT name
      FROM sqlite_master
      WHERE type = 'table'
        AND name NOT LIKE 'sqlite_%'
    `).all();

    res.status(200).json({
      succes: true,
      message: 'Serveur SmartParking opérationnel.',
      baseDeDonnees: 'Connectée',
      tables: tables.map((table) => table.name),
    });
  } catch (error) {
    res.status(500).json({
      succes: false,
      message: 'Erreur de connexion à la base de données.',
    });
  }
});

// Route d'enregistrement des entrées
app.use('/api/entrees', entryRoutes);
app.use('/api/sorties', exitRoutes);
app.use('/api/vehicules', vehicleRoutes);
app.use('/api/statistiques', statisticsRoutes);

module.exports = app;
