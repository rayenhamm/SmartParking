
const db = require('../config/database');

// Récupérer les statistiques du parking
const obtenirStatistiques = (req, res) => {
  try {
    const capaciteTotale = 60;

    // Nombre de véhicules actuellement stationnés
    const vehiculesPresents = db.prepare(`
      SELECT COUNT(*) AS total
      FROM stationnements
      WHERE statut = 'En cours'
    `).get().total;

    // Nombre d'entrées aujourd'hui
    const entreesAujourdhui = db.prepare(`
      SELECT COUNT(*) AS total
      FROM stationnements
      WHERE date(heure_entree) = date('now', 'localtime')
    `).get().total;

    // Nombre de sorties aujourd'hui
    const sortiesAujourdhui = db.prepare(`
      SELECT COUNT(*) AS total
      FROM stationnements
      WHERE date(heure_sortie) = date('now', 'localtime')
    `).get().total;

    // Revenus du jour
    const revenusAujourdhui = db.prepare(`
      SELECT COALESCE(SUM(montant), 0) AS total
      FROM stationnements
      WHERE date(heure_sortie) = date('now', 'localtime')
    `).get().total;

    const placesDisponibles = Math.max(
      0,
      capaciteTotale - vehiculesPresents
    );

    res.status(200).json({
      succes: true,
      statistiques: {
        capacite_totale: capaciteTotale,
        vehicules_presents: vehiculesPresents,
        places_occupees: vehiculesPresents,
        places_disponibles: placesDisponibles,
        entrees_aujourdhui: entreesAujourdhui,
        sorties_aujourdhui: sortiesAujourdhui,
        revenus_aujourdhui: Number(revenusAujourdhui.toFixed(2)),
        devise: 'TND',
      },
    });
  } catch (error) {
    console.error('Erreur statistiques :', error);

    res.status(500).json({
      succes: false,
      message: 'Impossible de récupérer les statistiques.',
    });
  }
};

module.exports = { obtenirStatistiques };
