import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Link } from 'expo-router';
import { activites, placesRestantes, estComplet } from '../../data/activites';

export default function AccueilScreen() {
  const totalActivites = activites.length;
  const completsCount = activites.filter(estComplet).length;
  const disponiblesCount = totalActivites - completsCount;
  const totalPlacesRestantes = activites.reduce(
    (sum, a) => sum + placesRestantes(a),
    0
  );

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>CampusActivités</Text>
      <Text style={styles.sousTitre}>Tableau de bord - IAIL S5</Text>

      <View style={styles.carteStats}>
        <Text style={styles.statLigne}>{totalActivites} activités au total</Text>
        <Text style={styles.statLigne}>
          {completsCount} activité(s) complète(s)
        </Text>
        <Text style={styles.statLigne}>
          {disponiblesCount} activité(s) avec places
        </Text>
        <Text style={styles.statLigneHighlight}>
          {totalPlacesRestantes} places libres au total
        </Text>
      </View>

      <View style={styles.boutonsAcces}>
        <Link href="/activites" asChild>
          <Pressable style={styles.bouton}>
            <Text style={styles.texteBouton}>Toutes les activités</Text>
          </Pressable>
        </Link>
       <Link href="/activites?categorie=atelier&disponibles=1" asChild>
          <Pressable style={StyleSheet.flatten([styles.bouton, styles.boutonFiltre])}>
            <Text style={styles.texteBouton}>Ateliers disponibles</Text>
          </Pressable>
        </Link>   
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F2F7FD' },
  titre: { fontSize: 24, fontWeight: 'bold', color: '#00235C' },
  sousTitre: { fontSize: 14, color: '#64748B', marginBottom: 20 },
  carteStats: {
    backgroundColor: '#DCEBFF',
    padding: 16,
    borderRadius: 12,
    marginBottom: 20,
  },
  statLigne: { fontSize: 15, color: '#00235C', marginBottom: 6 },
  statLigneHighlight: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#167049',
    marginTop: 4,
  },
  boutonsAcces: { gap: 10 },
  bouton: {
    backgroundColor: '#00235C',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
  },
  boutonFiltre: { backgroundColor: '#003796' },
  texteBouton: { color: '#FFF', fontWeight: 'bold' },
});