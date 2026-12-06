
const API_URL = 'http://192.168.0.117:3000';

const headers = {
  'Content-Type': 'application/json',
  'bypass-tunnel-reminder': 'true',
};

// Fonction commune pour communiquer avec le serveur
async function envoyerRequete(url, options = {}) {
  try {
    console.log('URL demandée :', url);

    const reponse = await fetch(url, {
      ...options,
      headers: {
        ...headers,
        ...options.headers,
      },
    });

    const texte = await reponse.text();

    console.log('Statut HTTP :', reponse.status);
    console.log('Contenu reçu :', texte.substring(0, 500));

    if (!texte.trim()) {
      throw new Error(`Réponse vide (HTTP ${reponse.status})`);
    }

    let donnees;

    try {
      donnees = JSON.parse(texte);
    } catch (erreur) {
      throw new Error(
        `Réponse non JSON (HTTP ${reponse.status})`
      );
    }

    if (!reponse.ok) {
      throw new Error(
        donnees.message || `Erreur serveur : ${reponse.status}`
      );
    }

    return donnees;
  } catch (erreur) {
    console.error('Erreur API :', erreur.message);
    throw erreur;
  }
}

// Services API
const api = {
  async verifierConnexion() {
    return envoyerRequete(`${API_URL}/api/sante`);
  },

  async enregistrerEntree(immatriculation, type_vehicule) {
    return envoyerRequete(`${API_URL}/api/entrees`, {
      method: 'POST',
      body: JSON.stringify({
        immatriculation,
        type_vehicule,
      }),
    });
  },

  async enregistrerSortie(immatriculation) {
    return envoyerRequete(`${API_URL}/api/sorties`, {
      method: 'POST',
      body: JSON.stringify({ immatriculation }),
    });
  },

  async obtenirHistorique() {
    return envoyerRequete(`${API_URL}/api/vehicules/historique`);
  },

  async obtenirStatistiques() {
    return envoyerRequete(`${API_URL}/api/statistiques`);
  },
};

export default api;
