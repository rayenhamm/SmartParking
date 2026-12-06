
const db = require('../config/database');

// Enregistrer la sortie d'un véhicule
const enregistrerSortie = (req, res) => {
  try {
    const { immatriculation } = req.body;

    if (!immatriculation) {
      return res.status(400).json({
        succes: false,
        message: 'Veuillez saisir la plaque du véhicule.',
      });
    }

    const plaque = immatriculation.trim().toUpperCase();

    const vehicule = db.prepare(`
      SELECT * FROM vehicules
      WHERE immatriculation = ?
    `).get(plaque);

    if (!vehicule) {
      return res.status(404).json({
        succes: false,
        message: 'Véhicule introuvable.',
      });
    }

    const stationnement = db.prepare(`
      SELECT * FROM stationnements
      WHERE vehicule_id = ? AND statut = 'En cours'
      ORDER BY id DESC
      LIMIT 1
    `).get(vehicule.id);

    if (!stationnement) {
      return res.status(404).json({
        succes: false,
        message: 'Aucun stationnement actif pour ce véhicule.',
      });
    }

    const heureEntree = new Date(
      stationnement.heure_entree.replace(' ', 'T') + 'Z'
    );

    const heureSortie = new Date();

    const dureeMs = Math.max(
      0,
      heureSortie.getTime() - heureEntree.getTime()
    );

    const dureeMinutes = Math.ceil(dureeMs / 60000);
    const dureeHeures = Math.ceil(dureeMinutes / 60);

    // Tarif de démonstration : 1,5 DT par heure
    const tarifHoraire = 1.5;
    const montant = Number(
      (Math.max(1, dureeHeures) * tarifHoraire).toFixed(2)
    );

    db.prepare(`
      UPDATE stationnements
      SET heure_sortie = CURRENT_TIMESTAMP,
          montant = ?,
          statut = 'Terminé'
      WHERE id = ?
    `).run(montant, stationnement.id);

    return res.status(200).json({
      succes: true,
      message: 'Sortie du véhicule enregistrée avec succès.',
      immatriculation: plaque,
      duree_minutes: dureeMinutes,
      duree_heures: dureeHeures,
      tarif_horaire: tarifHoraire,
      montant: montant,
      devise: 'TND',
    });
  } catch (error) {
    console.error('Erreur sortie véhicule :', error);

    return res.status(500).json({
      succes: false,
      message: 'Erreur lors de l’enregistrement de la sortie.',
    });
  }
};

module.exports = { enregistrerSortie };
