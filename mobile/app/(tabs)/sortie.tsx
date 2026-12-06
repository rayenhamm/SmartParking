
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
  ActivityIndicator,
} from 'react-native';

import api from '../../services/api';

export default function SortieScreen() {
  const [plaque, setPlaque] = useState('');
  const [vehicule, setVehicule] = useState<any>(null);
  const [chargementRecherche, setChargementRecherche] = useState(false);
  const [chargementSortie, setChargementSortie] = useState(false);

  const rechercherVehicule = async () => {
    const immatriculation = plaque.trim().toUpperCase();

    if (!immatriculation) {
      Alert.alert('Attention', 'Veuillez saisir le numéro de plaque.');
      return;
    }

    try {
      setChargementRecherche(true);
      setVehicule(null);

      const reponse = await api.obtenirHistorique();

      const resultat = reponse.historique.find(
        (item: any) =>
          item.immatriculation.toUpperCase() === immatriculation &&
          item.statut === 'En cours'
      );

      if (!resultat) {
        Alert.alert(
          'Véhicule introuvable',
          'Aucun stationnement en cours pour cette plaque.'
        );
        return;
      }

      setVehicule(resultat);

    } catch (erreur) {
      const message =
        erreur instanceof Error
          ? erreur.message
          : 'Impossible de rechercher le véhicule.';

      Alert.alert('Erreur', message);

    } finally {
      setChargementRecherche(false);
    }
  };

  const enregistrerSortie = async () => {
    if (!vehicule || chargementSortie) return;

    try {
      setChargementSortie(true);

      const reponse = await api.enregistrerSortie(
        vehicule.immatriculation
      );

      Alert.alert(
        'Sortie enregistrée',
        `Véhicule : ${reponse.immatriculation}\n` +
        `Durée : ${reponse.duree_heures} heure(s)\n` +
        `Montant à payer : ${Number(reponse.montant).toFixed(2)} DT`,
        [
          {
            text: 'OK',
            onPress: () => {
              setPlaque('');
              setVehicule(null);
            },
          },
        ]
      );

    } catch (erreur) {
      const message =
        erreur instanceof Error
          ? erreur.message
          : 'Impossible d’enregistrer la sortie.';

      Alert.alert('Erreur', message);

    } finally {
      setChargementSortie(false);
    }
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Sortie des véhicules</Text>

      <Text style={styles.subtitle}>
        Rechercher un véhicule pour enregistrer sa sortie
      </Text>

      <View style={styles.card}>
        <Text style={styles.label}>Numéro de plaque</Text>

        <TextInput
          style={styles.input}
          placeholder="Exemple : 123 TUN 4567"
          value={plaque}
          onChangeText={(value) => {
            setPlaque(value);
            setVehicule(null);
          }}
          autoCapitalize="characters"
        />

        <TouchableOpacity
          style={[
            styles.searchButton,
            chargementRecherche && { opacity: 0.6 },
          ]}
          onPress={rechercherVehicule}
          disabled={chargementRecherche}
        >
          {chargementRecherche ? (
            <ActivityIndicator color="#FFFFFF" />
          ) : (
            <Text style={styles.buttonText}>
              Rechercher le véhicule
            </Text>
          )}
        </TouchableOpacity>
      </View>

      {vehicule && (
        <View style={styles.resultCard}>
          <Text style={styles.resultTitle}>
            Informations du véhicule
          </Text>

          <Text style={styles.info}>
            Plaque : {vehicule.immatriculation}
          </Text>

          <Text style={styles.info}>
            Type : {vehicule.type_vehicule}
          </Text>

          <Text style={styles.info}>
            Heure d'entrée : {vehicule.heure_entree}
          </Text>

          <Text style={styles.info}>
            Statut : {vehicule.statut}
          </Text>

          <Text style={styles.price}>
            Tarif : 1,50 DT / heure
          </Text>

          <Text style={styles.note}>
            Le montant définitif sera calculé automatiquement
            lors de l'enregistrement de la sortie.
          </Text>

          <TouchableOpacity
            style={[
              styles.exitButton,
              chargementSortie && { opacity: 0.6 },
            ]}
            onPress={enregistrerSortie}
            disabled={chargementSortie}
          >
            {chargementSortie ? (
              <ActivityIndicator color="#FFFFFF" />
            ) : (
              <Text style={styles.buttonText}>
                Enregistrer la sortie
              </Text>
            )}
          </TouchableOpacity>
        </View>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    padding: 20,
    paddingTop: 60,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 8,
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginBottom: 25,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
    marginBottom: 20,
  },
  label: {
    fontSize: 15,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 10,
  },
  input: {
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    padding: 14,
    fontSize: 16,
    marginBottom: 15,
  },
  searchButton: {
    backgroundColor: '#2563EB',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
  },
  buttonText: {
    color: '#FFFFFF',
    fontWeight: 'bold',
    fontSize: 15,
  },
  resultCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 15,
  },
  resultTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 15,
  },
  info: {
    fontSize: 15,
    color: '#475569',
    marginBottom: 10,
  },
  price: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#16A34A',
    marginTop: 8,
    marginBottom: 12,
  },
  exitButton: {
    backgroundColor: '#16A34A',
    padding: 15,
    borderRadius: 10,
    alignItems: 'center',
    marginTop: 15,
  },
  note: {
    fontSize: 12,
    color: '#64748B',
    lineHeight: 19,
  },
});
