
import React from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  Alert,
} from 'react-native';
import { Ionicons } from '@expo/vector-icons';

export default function ProfilScreen() {
  const afficherMessage = (message: string) => {
    Alert.alert('SmartParking', message);
  };

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Mon profil</Text>
      <Text style={styles.subtitle}>
        Gérez vos informations personnelles
      </Text>

      <View style={styles.profileCard}>
        <View style={styles.avatar}>
          <Ionicons name="person" size={45} color="#2563EB" />
        </View>

        <Text style={styles.name}>Administrateur</Text>
        <Text style={styles.email}>admin@smartparking.tn</Text>

        <View style={styles.roleBadge}>
          <Text style={styles.roleText}>Administrateur</Text>
        </View>
      </View>

      <Text style={styles.sectionTitle}>Compte</Text>

      <TouchableOpacity
        style={styles.menuItem}
        onPress={() => afficherMessage('Fonctionnalité à venir.')}
      >
        <Ionicons name="person-outline" size={22} color="#2563EB" />
        <Text style={styles.menuText}>Informations personnelles</Text>
        <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.menuItem}
        onPress={() => afficherMessage('Fonctionnalité à venir.')}
      >
        <Ionicons name="settings-outline" size={22} color="#2563EB" />
        <Text style={styles.menuText}>Paramètres</Text>
        <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.menuItem}
        onPress={() => afficherMessage('Fonctionnalité à venir.')}
      >
        <Ionicons name="notifications-outline" size={22} color="#2563EB" />
        <Text style={styles.menuText}>Notifications</Text>
        <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
      </TouchableOpacity>

      <Text style={styles.sectionTitle}>Application</Text>

      <TouchableOpacity
        style={styles.menuItem}
        onPress={() => afficherMessage('SmartParking - Version 1.0.0')}
      >
        <Ionicons name="information-circle-outline" size={22} color="#2563EB" />
        <Text style={styles.menuText}>À propos de l'application</Text>
        <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.menuItem}
        onPress={() => afficherMessage('Contact : support@smartparking.tn')}
      >
        <Ionicons name="help-circle-outline" size={22} color="#2563EB" />
        <Text style={styles.menuText}>Aide et assistance</Text>
        <Ionicons name="chevron-forward" size={20} color="#94A3B8" />
      </TouchableOpacity>

      <TouchableOpacity
        style={styles.logoutButton}
        onPress={() => afficherMessage('La déconnexion sera disponible prochainement.')}
      >
        <Ionicons name="log-out-outline" size={22} color="#DC2626" />
        <Text style={styles.logoutText}>Se déconnecter</Text>
      </TouchableOpacity>

      <Text style={styles.version}>SmartParking v1.0.0</Text>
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
    marginTop: 8,
    marginBottom: 25,
  },
  profileCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 18,
    padding: 25,
    alignItems: 'center',
    marginBottom: 25,
  },
  avatar: {
    width: 85,
    height: 85,
    borderRadius: 45,
    backgroundColor: '#DBEAFE',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 15,
  },
  name: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#0F172A',
  },
  email: {
    color: '#64748B',
    marginTop: 6,
  },
  roleBadge: {
    backgroundColor: '#DBEAFE',
    paddingHorizontal: 15,
    paddingVertical: 7,
    borderRadius: 20,
    marginTop: 12,
  },
  roleText: {
    color: '#2563EB',
    fontWeight: '600',
    fontSize: 12,
  },
  sectionTitle: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#0F172A',
    marginBottom: 12,
  },
  menuItem: {
    backgroundColor: '#FFFFFF',
    padding: 17,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  menuText: {
    flex: 1,
    marginLeft: 12,
    fontSize: 14,
    color: '#334155',
    fontWeight: '500',
  },
  logoutButton: {
    backgroundColor: '#FEE2E2',
    padding: 17,
    borderRadius: 12,
    flexDirection: 'row',
    alignItems: 'center',
    marginTop: 20,
  },
  logoutText: {
    color: '#DC2626',
    fontWeight: 'bold',
    marginLeft: 12,
  },
  version: {
    textAlign: 'center',
    color: '#94A3B8',
    marginTop: 25,
    marginBottom: 30,
    fontSize: 12,
  },
});
