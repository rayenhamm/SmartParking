
import React, { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  ScrollView,
  StyleSheet,
  Alert,
} from 'react-native';

import api from '../../services/api';

export default function EntreeScreen() {
  const [plaque, setPlaque] = useState('');
  const [typeVehicule, setTypeVehicule] = useState('Voiture');
  const [chargement, setChargement] = useState(false);

  const enregistrerEntree = async () => {
    const immatriculation = plaque.trim().toUpperCase();

    if (!immatriculation) {
      Alert.alert(
        'Attention',
        'Veuillez saisir le numéro de plaque.'
      );
      return;
    }

    if (chargement) return;

    try {
      setChargement(true);

      const reponse = await api.enregistrerEntree(
        immatriculation,
        typeVehicule
      );

      Alert.alert(
        'Succès',
        `Entrée enregistrée pour le véhicule ${immatriculation}.`
      );

      setPlaque('');

    } catch (erreur) {
      const message =
        erreur instanceof Error
          ? erreur.message
          : 'Une erreur est survenue lors de l’enregistrement.';

      Alert.alert('Erreur', message);

    } finally {
      setChargement(false);
    }
  };

  return (
    <ScrollView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Entrée des véhicules</Text>
        <Text style={styles.subtitle}>
          Enregistrer l'arrivée d'un nouveau véhicule
        </Text>
      </View>

      <View style={styles.card}>
        <Text style={styles.sectionTitle}>
          Informations du véhicule
        </Text>

        <Text style={styles.label}>Numéro de plaque</Text>

        <TextInput
          style={styles.input}
          placeholder="Exemple : 123 TUN 4567"
          value={plaque}
          onChangeText={setPlaque}
          autoCapitalize="characters"
        />

        <Text style={styles.label}>Type de véhicule</Text>

        <View style={styles.vehicleTypes}>
          {['Voiture', 'Moto', 'Camion'].map((type) => (
            <TouchableOpacity
              key={type}
              style={[
                styles.typeButton,
                typeVehicule === type && styles.typeButtonActive,
              ]}
              onPress={() => setTypeVehicule(type)}
              disabled={chargement}
            >
              <Text
                style={[
                  styles.typeText,
                  typeVehicule === type && styles.typeTextActive,
                ]}
              >
                {type}
              </Text>
            </TouchableOpacity>
          ))}
        </View>

        <View style={styles.infoBox}>
          <Text style={styles.infoTitle}>Informations d'entrée</Text>
          <Text style={styles.infoText}>
            Date et heure : Automatiques
          </Text>
          <Text style={styles.infoText}>
            Statut : {chargement ? 'Enregistrement...' : 'Prêt'}
          </Text>
        </View>

        <TouchableOpacity
          style={[
            styles.submitButton,
            chargement && { opacity: 0.6 },
          ]}
          onPress={enregistrerEntree}
          disabled={chargement}
        >
          <Text style={styles.submitText}>
            {chargement
              ? 'Enregistrement...'
              : "Enregistrer l'entrée"}
          </Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
  },
  header: {
    padding: 24,
    paddingTop: 55,
  },
  title: {
    fontSize: 25,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  subtitle: {
    fontSize: 14,
    color: '#64748B',
    marginTop: 8,
  },
  card: {
    backgroundColor: '#FFFFFF',
    margin: 18,
    marginTop: 0,
    padding: 20,
    borderRadius: 18,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#1E293B',
    marginBottom: 24,
  },
  label: {
    fontSize: 14,
    fontWeight: '600',
    color: '#334155',
    marginBottom: 9,
  },
  input: {
    height: 52,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    paddingHorizontal: 14,
    fontSize: 16,
    marginBottom: 22,
    color: '#0F172A',
  },
  vehicleTypes: {
    flexDirection: 'row',
    gap: 8,
    marginBottom: 25,
  },
  typeButton: {
    flex: 1,
    paddingVertical: 13,
    borderWidth: 1,
    borderColor: '#CBD5E1',
    borderRadius: 10,
    alignItems: 'center',
  },
  typeButtonActive: {
    backgroundColor: '#2563EB',
    borderColor: '#2563EB',
  },
  typeText: {
    color: '#475569',
    fontWeight: '600',
  },
  typeTextActive: {
    color: '#FFFFFF',
  },
  infoBox: {
    backgroundColor: '#EFF6FF',
    padding: 15,
    borderRadius: 12,
    marginBottom: 24,
  },
  infoTitle: {
    fontWeight: 'bold',
    color: '#1D4ED8',
    marginBottom: 10,
  },
  infoText: {
    fontSize: 13,
    color: '#475569',
    marginBottom: 6,
  },
  submitButton: {
    backgroundColor: '#2563EB',
    padding: 17,
    borderRadius: 12,
    alignItems: 'center',
  },
  submitText: {
    color: '#FFFFFF',
    fontSize: 16,
    fontWeight: 'bold',
  },
});
