
const Database = require('better-sqlite3');
const path = require('path');

const cheminBase = path.join(
  __dirname,
  '..',
  'database',
  'smartparking.db'
);

const db = new Database(cheminBase);

// Configuration de SQLite
db.pragma('journal_mode = WAL');
db.pragma('foreign_keys = ON');

// Création des tables
db.exec(`
  CREATE TABLE IF NOT EXISTS vehicules (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    immatriculation TEXT NOT NULL UNIQUE,
    type_vehicule TEXT NOT NULL,
    date_creation TEXT DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS stationnements (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    vehicule_id INTEGER NOT NULL,
    heure_entree TEXT NOT NULL DEFAULT CURRENT_TIMESTAMP,
    heure_sortie TEXT,
    montant REAL DEFAULT 0,
    statut TEXT NOT NULL DEFAULT 'En cours',

    FOREIGN KEY (vehicule_id)
      REFERENCES vehicules(id)
  );

  CREATE INDEX IF NOT EXISTS idx_stationnements_statut
  ON stationnements(statut);
`);

console.log('Base de données SmartParking connectée.');
console.log('Tables créées avec succès.');

module.exports = db;
