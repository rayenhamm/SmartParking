
import React, { useCallback, useState } from "react";
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  StatusBar,
} from "react-native";

import { useFocusEffect, useRouter } from "expo-router";
import api from "../../services/api";

const COLORS = {
  background: "#F4F7FB",
  primary: "#1769FF",
  dark: "#14213D",
  muted: "#78859B",
  white: "#FFFFFF",
  green: "#16A36A",
  orange: "#F59E0B",
};

type Statistiques = {
  capacite_totale: number;
  vehicules_presents: number;
  places_occupees: number;
  places_disponibles: number;
  entrees_aujourdhui: number;
  sorties_aujourdhui: number;
  revenus_aujourdhui: number;
};

type Activite = {
  stationnement_id: number;
  immatriculation: string;
  type_vehicule: string;
  heure_entree: string;
  heure_sortie: string | null;
  montant: number;
  statut: string;
};

export default function HomeScreen() {
  const router = useRouter();

  const [statistiques, setStatistiques] =
    useState<Statistiques | null>(null);

  const [activites, setActivites] = useState<Activite[]>([]);
  const [chargement, setChargement] = useState(true);
  const [erreur, setErreur] = useState("");

  // Charger les données depuis le Backend
  const chargerDonnees = useCallback(async () => {
    try {
      setErreur("");
      setChargement(true);

      const [reponseStats, reponseHistorique] = await Promise.all([
        api.obtenirStatistiques(),
        api.obtenirHistorique(),
      ]);

      if (!reponseStats.succes || !reponseHistorique.succes) {
        throw new Error("Impossible de récupérer les données.");
      }

      setStatistiques(reponseStats.statistiques);
      setActivites(reponseHistorique.historique.slice(0, 3));

    } catch (error) {
      console.error("Erreur tableau de bord :", error);
      setErreur("Impossible de charger les données du parking.");
    } finally {
      setChargement(false);
    }
  }, []);

  // Actualiser automatiquement chaque fois que
  // l'utilisateur revient sur le tableau de bord
  useFocusEffect(
    useCallback(() => {
      chargerDonnees();
    }, [chargerDonnees])
  );

  const capacite = statistiques?.capacite_totale ?? 0;
  const occupes = statistiques?.places_occupees ?? 0;
  const disponibles = statistiques?.places_disponibles ?? 0;

  const tauxOccupation =
    capacite > 0
      ? Math.min(100, (occupes / capacite) * 100)
      : 0;

  // Navigation vers les écrans Entrée et Sortie
  const allerVersEntree = () => {
     router.push("/(tabs)/two");
  };

  const allerVersSortie = () => {
    router.push("/(tabs)/sortie");
  };

  return (
    <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" />

      <ScrollView
        style={styles.container}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* En-tête */}
        <View style={styles.header}>
          <View>
            <Text style={styles.welcome}>Bienvenue 👋</Text>
            <Text style={styles.appName}>SmartParking</Text>
            <Text style={styles.subtitle}>
              Gestion intelligente du stationnement
            </Text>
          </View>

          <View style={styles.logo}>
            <Text style={styles.logoText}>P</Text>
          </View>
        </View>

        {/* État du parking */}
        <View style={styles.mainCard}>
          <Text style={styles.cardTitle}>État du parking</Text>

          <Text style={styles.availableNumber}>
            {chargement ? "..." : disponibles}
          </Text>

          <Text style={styles.availableText}>
            Places disponibles
          </Text>

          <View style={styles.progressBackground}>
            <View
              style={[
                styles.progress,
                { width: `${tauxOccupation}%` },
              ]}
            />
          </View>

          <View style={styles.mainCardFooter}>
            <Text style={styles.footerText}>
              {occupes} places occupées
            </Text>

            <Text style={styles.footerText}>
              {capacite} places au total
            </Text>
          </View>
        </View>

        {/* Statistiques */}
        <Text style={styles.sectionTitle}>Statistiques</Text>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>🚗</Text>
            <Text style={styles.statNumber}>
              {chargement
                ? "..."
                : statistiques?.vehicules_presents ?? 0}
            </Text>
            <Text style={styles.statLabel}>
              Véhicules présents
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>📥</Text>
            <Text style={styles.statNumber}>
              {chargement
                ? "..."
                : statistiques?.entrees_aujourdhui ?? 0}
            </Text>
            <Text style={styles.statLabel}>
              Entrées aujourd'hui
            </Text>
          </View>
        </View>

        <View style={styles.statsRow}>
          <View style={styles.statCard}>
            <Text style={styles.statIcon}>📤</Text>
            <Text style={styles.statNumber}>
              {chargement
                ? "..."
                : statistiques?.sorties_aujourdhui ?? 0}
            </Text>
            <Text style={styles.statLabel}>
              Sorties aujourd'hui
            </Text>
          </View>

          <View style={styles.statCard}>
            <Text style={styles.statIcon}>💰</Text>
            <Text style={styles.statNumber}>
              {chargement
                ? "..."
                : `${(statistiques?.revenus_aujourdhui ?? 0).toFixed(2)} DT`}
            </Text>
            <Text style={styles.statLabel}>
              Recettes du jour
            </Text>
          </View>
        </View>

        {/* Gestion des véhicules */}
        <Text style={styles.sectionTitle}>
          Gestion des véhicules
        </Text>

        <TouchableOpacity
          style={styles.entryButton}
          onPress={allerVersEntree}
          activeOpacity={0.8}
        >
          <Text style={styles.actionIcon}>📥</Text>

          <View style={styles.actionInfo}>
            <Text style={styles.actionTitle}>
              Enregistrer une entrée
            </Text>

            <Text style={styles.actionDescription}>
              Photographier le véhicule et lire sa plaque
            </Text>
          </View>

          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        <TouchableOpacity
          style={styles.exitButton}
          onPress={allerVersSortie}
          activeOpacity={0.8}
        >
          <Text style={styles.actionIcon}>📤</Text>

          <View style={styles.actionInfo}>
            <Text style={styles.actionTitle}>
              Enregistrer une sortie
            </Text>

            <Text style={styles.actionDescription}>
              Calculer la durée du stationnement
            </Text>
          </View>

          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>

        {/* Activités récentes */}
        <Text style={styles.sectionTitle}>
          Activités récentes
        </Text>

        <View style={styles.activityCard}>
          {chargement ? (
            <Text style={styles.activityDescription}>
              Chargement des activités...
            </Text>
          ) : activites.length === 0 ? (
            <Text style={styles.activityDescription}>
              Aucune activité récente.
            </Text>
          ) : (
            activites.map((activite, index) => {
              const estEntree = !activite.heure_sortie;

              return (
                <View key={activite.stationnement_id}>
                  <View style={styles.activityRow}>
                    <Text style={styles.carIcon}>🚗</Text>

                    <View style={styles.activityInfo}>
                      <Text style={styles.plate}>
                        {activite.immatriculation}
                      </Text>

                      <Text style={styles.activityDescription}>
                        {estEntree
                          ? "Véhicule stationné"
                          : "Stationnement terminé"}
                      </Text>
                    </View>

                    <Text
                      style={
                        estEntree
                          ? styles.entryStatus
                          : styles.exitStatus
                      }
                    >
                      {estEntree ? "Entrée" : "Sortie"}
                    </Text>
                  </View>

                  {index < activites.length - 1 && (
                    <View style={styles.separator} />
                  )}
                </View>
              );
            })
          )}
        </View>

        {/* Erreur de connexion */}
        {erreur !== "" && (
          <Text style={styles.errorText}>
            {erreur}
          </Text>
        )}

        {/* Actualisation manuelle */}
        <TouchableOpacity
          onPress={chargerDonnees}
          style={styles.refreshButton}
          disabled={chargement}
          activeOpacity={0.7}
        >
          <Text style={styles.refreshText}>
            {chargement
              ? "Chargement..."
              : "Actualiser les données"}
          </Text>
        </TouchableOpacity>

        <Text style={styles.footer}>
          SmartParking © 2026
        </Text>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: {
    flex: 1,
    backgroundColor: COLORS.background,
  },

  container: {
    flex: 1,
  },

  content: {
    padding: 20,
    paddingTop: 25,
    paddingBottom: 40,
  },

  header: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 25,
  },

  welcome: {
    fontSize: 15,
    color: COLORS.muted,
  },

  appName: {
    fontSize: 27,
    fontWeight: "bold",
    color: COLORS.dark,
    marginTop: 4,
  },

  subtitle: {
    fontSize: 12,
    color: COLORS.muted,
    marginTop: 5,
  },

  logo: {
    width: 52,
    height: 52,
    borderRadius: 16,
    backgroundColor: COLORS.primary,
    justifyContent: "center",
    alignItems: "center",
  },

  logoText: {
    color: COLORS.white,
    fontSize: 29,
    fontWeight: "bold",
  },

  mainCard: {
    backgroundColor: COLORS.primary,
    borderRadius: 22,
    padding: 23,
    marginBottom: 28,
  },

  cardTitle: {
    color: COLORS.white,
    fontSize: 16,
  },

  availableNumber: {
    color: COLORS.white,
    fontSize: 52,
    fontWeight: "bold",
    marginTop: 12,
  },

  availableText: {
    color: "#E1EAFF",
    fontSize: 14,
  },

  progressBackground: {
    height: 9,
    backgroundColor: "#FFFFFF55",
    borderRadius: 10,
    marginTop: 23,
    overflow: "hidden",
  },

  progress: {
    height: 9,
    backgroundColor: COLORS.white,
    borderRadius: 10,
  },

  mainCardFooter: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginTop: 13,
  },

  footerText: {
    color: COLORS.white,
    fontSize: 12,
  },

  sectionTitle: {
    fontSize: 19,
    fontWeight: "bold",
    color: COLORS.dark,
    marginBottom: 14,
  },

  statsRow: {
    flexDirection: "row",
    marginBottom: 12,
  },

  statCard: {
    flex: 1,
    backgroundColor: COLORS.white,
    borderRadius: 17,
    padding: 16,
    alignItems: "flex-start",
    minHeight: 125,
    marginHorizontal: 5,
  },

  statIcon: {
    fontSize: 23,
    marginBottom: 8,
  },

  statNumber: {
    fontSize: 25,
    fontWeight: "bold",
    color: COLORS.dark,
  },

  statLabel: {
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 5,
  },

  entryButton: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 12,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.green,
  },

  exitButton: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    padding: 16,
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 27,
    borderLeftWidth: 4,
    borderLeftColor: COLORS.orange,
  },

  actionIcon: {
    fontSize: 27,
    marginRight: 12,
  },

  actionInfo: {
    flex: 1,
  },

  actionTitle: {
    fontSize: 15,
    fontWeight: "bold",
    color: COLORS.dark,
  },

  actionDescription: {
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 5,
  },

  arrow: {
    fontSize: 25,
    color: COLORS.muted,
    marginLeft: 5,
  },

  activityCard: {
    backgroundColor: COLORS.white,
    borderRadius: 17,
    padding: 16,
  },

  activityRow: {
    flexDirection: "row",
    alignItems: "center",
    paddingVertical: 8,
  },

  carIcon: {
    fontSize: 26,
    marginRight: 12,
  },

  activityInfo: {
    flex: 1,
  },

  plate: {
    fontSize: 14,
    fontWeight: "bold",
    color: COLORS.dark,
  },

  activityDescription: {
    fontSize: 11,
    color: COLORS.muted,
    marginTop: 4,
  },

  entryStatus: {
    color: COLORS.green,
    fontWeight: "bold",
    fontSize: 12,
  },

  exitStatus: {
    color: COLORS.orange,
    fontWeight: "bold",
    fontSize: 12,
  },

  separator: {
    height: 1,
    backgroundColor: "#EDF0F5",
    marginVertical: 7,
  },

  errorText: {
    color: "#D93025",
    textAlign: "center",
    marginTop: 15,
  },

  refreshButton: {
    alignItems: "center",
    padding: 12,
    marginTop: 8,
  },

  refreshText: {
    color: COLORS.primary,
    fontWeight: "bold",
  },

  footer: {
    textAlign: "center",
    color: COLORS.muted,
    fontSize: 11,
    marginTop: 25,
  },
});
