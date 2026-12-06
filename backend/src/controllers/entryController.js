
const db = require('../config/database');

// Enregistrer l'entrée d'un véhicule
const enregistrerEntree = (req, res) => {
  try {
    const { immatriculation, type_vehicule } = req.body;

    if (!immatriculation || !type_vehicule) {
      return res.status(400).json({
        succes: false,
        message: 'Veuillez saisir la plaque et le type du véhicule.',
      });
    }

    const plaque = immatriculation.trim().toUpperCase();

    let vehicule = db.prepare(
      'SELECT * FROM vehicules WHERE immatriculation = ?'
    ).get(plaque);

    if (!vehicule) {
      const resultat = db.prepare(`
        INSERT INTO vehicules (immatriculation, type_vehicule)
        VALUES (?, ?)
      `).run(plaque, type_vehicule);

      vehicule = db.prepare(
        'SELECT * FROM vehicules WHERE id = ?'
      ).get(resultat.lastInsertRowid);
    }

    const stationnementActif = db.prepare(`
      SELECT id FROM stationnements
      WHERE vehicule_id = ? AND statut = 'En cours'
    `).get(vehicule.id);

    if (stationnementActif) {
      return res.status(409).json({
        succes: false,
        message: 'Ce véhicule est déjà stationné.',
      });
    }

    const stationnement = db.prepare(`
      INSERT INTO stationnements (vehicule_id)
      VALUES (?)
    `).run(vehicule.id);

    return res.status(201).json({
      succes: true,
      message: 'Entrée du véhicule enregistrée avec succès.',
      vehicule,
      stationnement_id: stationnement.lastInsertRowid,
    });
  } catch (error) {
    console.error('Erreur entrée véhicule :', error);

    return res.status(500).json({
      succes: false,
      message: 'Erreur lors de l’enregistrement de l’entrée.',
    });
  }
};

module.exports = { enregistrerEntree };
