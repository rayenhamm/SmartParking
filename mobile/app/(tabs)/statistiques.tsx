
import React, { useState, useEffect, useCallback } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  ActivityIndicator,
  RefreshControl,
  Alert,
} from 'react-native';

import api from '../../services/api';

type DonneesStatistiques = {
  capacite_totale: number;
  vehicules_presents: number;
  places_occupees: number;
  places_disponibles: number;
  entrees_aujourdhui: number;
  sorties_aujourdhui: number;
  revenus_aujourdhui: number;
  devise: string;
};

export default function StatistiquesScreen() {
  const [statistiques, setStatistiques] =
    useState<DonneesStatistiques | null>(null);

  const [chargement, setChargement] = useState(true);
  const [actualisation, setActualisation] = useState(false);

  const chargerStatistiques = useCallback(async (actualiser = false) => {
    try {
      if (actualiser) {
        setActualisation(true);
      } else {
        setChargement(true);
      }

      const reponse = await api.obtenirStatistiques();

      if (!reponse.succes || !reponse.statistiques) {
        throw new Error('Impossible de récupérer les statistiques.');
      }

      setStatistiques(reponse.statistiques);

    } catch (erreur) {
      const message =
        erreur instanceof Error
          ? erreur.message
          : 'Erreur de chargement des statistiques.';

      Alert.alert('Erreur', message);

    } finally {
      setChargement(false);
      setActualisation(false);
    }
  }, []);

  useEffect(() => {
    chargerStatistiques();
  }, [chargerStatistiques]);

  if (chargement && !statistiques) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color="#2563EB" />
        <Text style={styles.loadingText}>
          Chargement des statistiques...
        </Text>
      </View>
    );
  }

  if (!statistiques) {
    return (
      <View style={styles.loadingContainer}>
        <Text style={styles.errorText}>
          Impossible de charger les statistiques.
        </Text>
        <Text
          style={styles.retryText}
          onPress={() => chargerStatistiques()}
        >
          Réessayer
        </Text>
      </View>
    );
  }

  const totalPlaces = statistiques.capacite_totale;
  const placesOccupees = statistiques.places_occupees;
  const placesLibres = statistiques.places_disponibles;

  const tauxOccupation =
    totalPlaces > 0
      ? Math.round((placesOccupees / totalPlaces) * 100)
      : 0;

  const tauxPlacesLibres =
    totalPlaces > 0
      ? Math.round((placesLibres / totalPlaces) * 100)
      : 0;

  const revenus = Number(statistiques.revenus_aujourdhui || 0);

  const formaterMontant = (montant: number) => {
    return montant.toFixed(2).replace('.', ',');
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl
          refreshing={actualisation}
          onRefresh={() => chargerStatistiques(true)}
        />
      }
    >
      <Text style={styles.title}>Statistiques</Text>

      <Text style={styles.subtitle}>
        Vue générale des performances du parking
      </Text>

      <View style={styles.mainCard}>
        <Text style={styles.mainLabel}>Taux d'occupation</Text>

        <Text style={styles.percentage}>
          {tauxOccupation}%
        </Text>

        <View style={styles.progressBackground}>
          <View
            style={[
              styles.progress,
              { width: `${tauxOccupation}%` },
            ]}
          />
        </View>

        <Text style={styles.mainDescription}>
          {placesOccupees} places occupées sur {totalPlaces}
        </Text>
      </View>

      <View style={styles.cardsContainer}>
        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{placesLibres}</Text>
          <Text style={styles.statLabel}>Places libres</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>{placesOccupees}</Text>
          <Text style={styles.statLabel}>Places occupées</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            {statistiques.entrees_aujourdhui}
          </Text>
          <Text style={styles.statLabel}>Entrées aujourd'hui</Text>
        </View>

        <View style={styles.statCard}>
          <Text style={styles.statNumber}>
            {statistiques.sorties_aujourdhui}
          </Text>
          <Text style={styles.statLabel}>Sorties aujourd'hui</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Revenus du parking</Text>

      <View style={styles.revenueCard}>
        <Text style={styles.revenueLabel}>
          Revenus aujourd'hui
        </Text>

        <Text style={styles.revenueAmount}>
          {formaterMontant(revenus)} DT
        </Text>

        <Text style={styles.revenueDescription}>
          Montant total des paiements enregistrés
        </Text>
      </View>

      <Text style={styles.sectionTitle}>
        Répartition des places
      </Text>

      <View style={styles.distributionCard}>
        <View style={styles.distributionRow}>
          <View style={styles.legend}>
            <View style={styles.blueDot} />
            <Text style={styles.distributionText}>Occupées</Text>
          </View>

          <Text style={styles.distributionValue}>
            {tauxOccupation}%
          </Text>
        </View>

        <View style={styles.distributionRow}>
          <View style={styles.legend}>
            <View style={styles.greenDot} />
            <Text style={styles.distributionText}>Libres</Text>
          </View>

          <Text style={styles.distributionValue}>
            {tauxPlacesLibres}%
          </Text>
        </View>
      </View>

      <Text style={styles.note}>
        Statistiques synchronisées avec la base de données
      </Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    padding: 20,
    paddingTop: 60,
  },
  loadingContainer: {
    flex: 1,
    backgroundColor: '#F1F5F9',
    justifyContent: 'center',
    alignItems: 'center',
  },
  loadingText: {
    color: '#64748B',
    marginTop: 12,
  },
  errorText: {
    color: '#DC2626',
    fontSize: 15,
  },
  retryText: {
    color: '#2563EB',
    fontWeight: 'bold',
    marginTop: 15,
  },
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  subtitle: {
    color: '#64748B',
    marginTop: 8,
    marginBottom: 25,
  },
  mainCard: {
    backgroundColor: '#2563EB',
    padding: 22,
    borderRadius: 18,
    marginBottom: 20,
  },
  mainLabel: {
    color: '#DBEAFE',
    fontSize: 15,
  },
  percentage: {
    color: '#FFFFFF',
    fontSize: 42,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  progressBackground: {
    height: 10,
    backgroundColor: '#93C5FD',
    borderRadius: 10,
    overflow: 'hidden',
  },
  progress: {
    height: '100%',
    backgroundColor: '#FFFFFF',
    borderRadius: 10,
  },
  mainDescription: {
    color: '#FFFFFF',
    marginTop: 12,
    fontSize: 13,
  },
  cardsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  statCard: {
    width: '48%',
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 14,
    marginBottom: 14,
  },
  statNumber: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  statLabel: {
    color: '#64748B',
    fontSize: 12,
    marginTop: 8,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
    marginTop: 15,
    marginBottom: 12,
  },
  revenueCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 14,
  },
  revenueLabel: {
    color: '#64748B',
    fontSize: 14,
  },
  revenueAmount: {
    color: '#16A34A',
    fontSize: 29,
    fontWeight: 'bold',
    marginVertical: 10,
  },
  revenueDescription: {
    color: '#94A3B8',
    fontSize: 12,
  },
  distributionCard: {
    backgroundColor: '#FFFFFF',
    padding: 20,
    borderRadius: 14,
  },
  distributionRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 15,
  },
  legend: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  blueDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#2563EB',
    marginRight: 10,
  },
  greenDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    backgroundColor: '#16A34A',
    marginRight: 10,
  },
  distributionText: {
    color: '#475569',
  },
  distributionValue: {
    fontWeight: 'bold',
    color: '#0F172A',
  },
  note: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 20,
    marginBottom: 30,
  },
});
