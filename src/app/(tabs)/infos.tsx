import React from 'react';
import { View, Text, StyleSheet } from 'react-native';

export default function InfosScreen() {
  return (
    <View style={styles.container}>
      <Text style={styles.titre}>Faculté des Sciences Appliquées</Text>
      <Text style={styles.sousTitre}>Ouarzazate - IAIL S5</Text>
      <View style={styles.carte}>
        <Text style={styles.texte}>
          Module : Développement Mobile avec React Native
        </Text>
        <Text style={styles.texte}>Encadrant : Pr. OMARI Kamal</Text>
        <Text style={styles.remarque}>
          Note : L'application CampusActivités fonctionne entièrement avec des
          données locales.
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F2F7FD' },
  titre: { fontSize: 20, fontWeight: 'bold', color: '#00235C' },
  sousTitre: { fontSize: 14, color: '#64748B', marginBottom: 20 },
  carte: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D8E6F8',
  },
  texte: { fontSize: 14, color: '#00235C', marginBottom: 8 },
  remarque: {
    fontSize: 12,
    color: '#64748B',
    marginTop: 10,
    fontStyle: 'italic',
  },
});