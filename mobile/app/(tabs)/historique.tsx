
import React, { useEffect, useState, useCallback } from 'react';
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

type Stationnement = {
  stationnement_id: number;
  immatriculation: string;
  type_vehicule: string;
  heure_entree: string;
  heure_sortie: string | null;
  montant: number;
  statut: string;
};

export default function HistoriqueScreen() {
  const [historique, setHistorique] = useState<Stationnement[]>([]);
  const [chargement, setChargement] = useState(true);
  const [actualisation, setActualisation] = useState(false);

  const chargerHistorique = useCallback(async (actualiser = false) => {
    try {
      if (actualiser) {
        setActualisation(true);
      } else {
        setChargement(true);
      }

      const reponse = await api.obtenirHistorique();

      setHistorique(
        Array.isArray(reponse.historique)
          ? reponse.historique
          : []
      );

    } catch (erreur) {
      const message =
        erreur instanceof Error
          ? erreur.message
          : 'Impossible de charger l’historique.';

      Alert.alert('Erreur', message);

    } finally {
      setChargement(false);
      setActualisation(false);
    }
  }, []);

  useEffect(() => {
    chargerHistorique();
  }, [chargerHistorique]);

const nombreOperations = historique.length;

const nombreEntrees = historique.filter(
  (item) => Boolean(item.heure_entree)
).length;

const nombreSorties = historique.filter(
  (item) => Boolean(item.heure_sortie)
).length;

  const formaterDate = (date: string) => {
    if (!date) return '--';

    const partie = date.split(' ');
    const datePartie = partie[0];

    if (!datePartie) return date;

    const [annee, mois, jour] = datePartie.split('-');

    return `${jour}/${mois}/${annee}`;
  };

  const formaterHeure = (date: string | null) => {
    if (!date) return 'En cours';

    const partie = date.split(' ');
    const heure = partie[1];

    return heure ? heure.substring(0, 5) : '--';
  };

  const calculerDuree = (entree: string, sortie: string | null) => {
    if (!sortie) return 'En cours';

    const debut = new Date(entree.replace(' ', 'T'));
    const fin = new Date(sortie.replace(' ', 'T'));

    const difference = Math.max(
      0,
      fin.getTime() - debut.getTime()
    );

    const minutes = Math.floor(difference / 60000);
    const heures = Math.floor(minutes / 60);
    const minutesRestantes = minutes % 60;

    return `${heures} h ${minutesRestantes} min`;
  };

  return (
    <ScrollView
      style={styles.container}
      refreshControl={
        <RefreshControl
          refreshing={actualisation}
          onRefresh={() => chargerHistorique(true)}
        />
      }
    >
      <Text style={styles.title}>Historique</Text>

      <Text style={styles.subtitle}>
        Consultez les opérations de stationnement
      </Text>

      <View style={styles.summary}>
        <View style={styles.summaryItem}>
          <Text style={styles.number}>{nombreOperations}</Text>
          <Text style={styles.summaryLabel}>Stationnements</Text>
        </View>

        <View style={styles.summaryItem}>
          <Text style={styles.number}>{nombreEntrees}</Text>
          <Text style={styles.summaryLabel}>Entrées</Text>
        </View>

        <View style={styles.summaryItem}>
          <Text style={styles.number}>{nombreSorties}</Text>
          <Text style={styles.summaryLabel}>Sorties</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>
        Activités récentes
      </Text>

      {chargement ? (
        <ActivityIndicator
          size="large"
          color="#2563EB"
          style={styles.loader}
        />
      ) : historique.length === 0 ? (
        <View style={styles.emptyCard}>
          <Text style={styles.emptyText}>
            Aucun stationnement enregistré.
          </Text>
        </View>
      ) : (
        historique.map((item) => {
          const estTermine = item.statut === 'Terminé';

          return (
            <View
              key={item.stationnement_id}
              style={styles.card}
            >
              <View style={styles.cardHeader}>
                <Text style={styles.plaque}>
                  {item.immatriculation}
                </Text>

                <View
                  style={[
                    styles.badge,
                    {
                      backgroundColor: estTermine
                        ? '#16A34A'
                        : '#2563EB',
                    },
                  ]}
                >
                  <Text style={styles.badgeText}>
                    {estTermine ? 'Sortie' : 'En cours'}
                  </Text>
                </View>
              </View>

              <Text style={styles.vehicle}>
                {item.type_vehicule}
              </Text>

              <View style={styles.details}>
                <Text style={styles.detailText}>
                  Entrée : {formaterHeure(item.heure_entree)}
                </Text>

                <Text style={styles.detailText}>
                  Sortie : {formaterHeure(item.heure_sortie)}
                </Text>

                <Text style={styles.detailText}>
                  Durée : {calculerDuree(
                    item.heure_entree,
                    item.heure_sortie
                  )}
                </Text>
              </View>

              <View style={styles.cardFooter}>
                <Text style={styles.date}>
                  {formaterDate(item.heure_entree)}
                </Text>

                <Text style={styles.price}>
                  {Number(item.montant).toFixed(2)} DT
                </Text>
              </View>
            </View>
          );
        })
      )}

      <Text style={styles.note}>
        Historique synchronisé avec la base de données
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
  title: {
    fontSize: 26,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  subtitle: {
    color: '#64748B',
    fontSize: 14,
    marginTop: 8,
    marginBottom: 25,
  },
  summary: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    backgroundColor: '#FFFFFF',
    padding: 18,
    borderRadius: 15,
    marginBottom: 25,
  },
  summaryItem: {
    alignItems: 'center',
  },
  number: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#2563EB',
  },
  summaryLabel: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 5,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 15,
  },
  card: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 13,
    marginBottom: 12,
  },
  cardHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  plaque: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  badge: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 20,
  },
  badgeText: {
    color: '#FFFFFF',
    fontSize: 12,
    fontWeight: 'bold',
  },
  vehicle: {
    color: '#64748B',
    marginTop: 10,
  },
  details: {
    marginTop: 12,
  },
  detailText: {
    color: '#475569',
    fontSize: 13,
    marginBottom: 7,
  },
  cardFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
    borderTopWidth: 1,
    borderTopColor: '#E2E8F0',
    paddingTop: 12,
  },
  date: {
    color: '#64748B',
    fontSize: 12,
  },
  price: {
    color: '#16A34A',
    fontSize: 14,
    fontWeight: 'bold',
  },
  loader: {
    marginTop: 35,
  },
  emptyCard: {
    backgroundColor: '#FFFFFF',
    padding: 25,
    borderRadius: 13,
    alignItems: 'center',
  },
  emptyText: {
    color: '#64748B',
  },
  note: {
    textAlign: 'center',
    color: '#94A3B8',
    fontSize: 12,
    marginTop: 15,
    marginBottom: 30,
  },
});
