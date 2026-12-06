
const db = require('../config/database');

// Récupérer l'historique des stationnements
const obtenirHistorique = (req, res) => {
  try {
    const historique = db.prepare(`
      SELECT
        s.id AS stationnement_id,
        v.immatriculation,
        v.type_vehicule,
        s.heure_entree,
        s.heure_sortie,
        s.montant,
        s.statut
      FROM stationnements s
      INNER JOIN vehicules v
        ON s.vehicule_id = v.id
      ORDER BY s.id DESC
    `).all();

    res.status(200).json({
      succes: true,
      nombre: historique.length,
      historique,
    });
  } catch (error) {
    console.error('Erreur historique :', error);

    res.status(500).json({
      succes: false,
      message: 'Impossible de récupérer l’historique.',
    });
  }
};

module.exports = { obtenirHistorique };
