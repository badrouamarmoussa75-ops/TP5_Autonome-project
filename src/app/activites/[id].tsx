import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { activites, placesRestantes, estComplet } from '../../data/activites';

export default function DetailActiviteScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();

  const activite = activites.find((a) => a.id === id);

  function allerRetour() {
    if (router.canGoBack()) {
      router.back();
    } else {
      router.replace('/activites');
    }
  }

  if (!activite) {
    return (
      <View style={styles.containerCentre}>
        <Text style={styles.titreErreur}>Activité introuvable</Text>
        <Text style={styles.messageErreur}>
          L'identifiant transmis ({id}) ne correspond à aucune activité.
        </Text>
        <Pressable style={styles.boutonRetour} onPress={allerRetour}>
          <Text style={styles.texteBouton}>Retour à la liste</Text>
        </Pressable>
      </View>
    );
  }

  const reste = placesRestantes(activite);
  const complet = estComplet(activite);

  return (
    <View style={styles.container}>
      <Text style={styles.titre}>{activite.titre}</Text>
      <Text style={styles.categorie}>Catégorie : {activite.categorie}</Text>

      <View style={styles.carteDetails}>
        <Text style={styles.ligneDetail}>Lieu : {activite.lieu}</Text>
        <Text style={styles.ligneDetail}>
          Capacité : {activite.capacite} personnes
        </Text>
        <Text style={styles.ligneDetail}>Inscrits : {activite.inscrits}</Text>
        <Text style={styles.ligneDetail}>Places restantes : {reste}</Text>
        <Text
          style={[
            styles.statut,
            complet ? styles.statutComplet : styles.statutLibre,
          ]}
        >
          Statut : {complet ? 'Complet' : 'Places disponibles'}
        </Text>
      </View>

      <Text style={styles.sectionTitre}>Description</Text>
      <Text style={styles.description}>{activite.description}</Text>

      <Pressable style={styles.boutonRetour} onPress={allerRetour}>
        <Text style={styles.texteBouton}>Retour</Text>
      </Pressable>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, padding: 20, backgroundColor: '#F2F7FD' },
  containerCentre: {
    flex: 1,
    padding: 20,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#F2F7FD',
  },
  titre: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#00235C',
    marginBottom: 4,
  },
  categorie: { fontSize: 14, color: '#64748B', marginBottom: 16 },
  carteDetails: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    borderRadius: 10,
    borderWidth: 1,
    borderColor: '#D8E6F8',
    marginBottom: 16,
  },
  ligneDetail: { fontSize: 14, color: '#00235C', marginBottom: 6 },
  statut: { fontSize: 14, fontWeight: 'bold', marginTop: 6 },
  statutComplet: { color: '#D93025' },
  statutLibre: { color: '#167049' },
  sectionTitre: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#00235C',
    marginBottom: 6,
  },
  description: {
    fontSize: 14,
    color: '#334155',
    lineHeight: 20,
    marginBottom: 20,
  },
  titreErreur: {
    fontSize: 20,
    fontWeight: 'bold',
    color: '#D93025',
    marginBottom: 8,
  },
  messageErreur: {
    fontSize: 14,
    color: '#64748B',
    textAlign: 'center',
    marginBottom: 20,
  },
  boutonRetour: {
    backgroundColor: '#00235C',
    paddingVertical: 10,
    paddingHorizontal: 20,
    borderRadius: 8,
    alignItems: 'center',
  },
  texteBouton: { color: '#FFFFFF', fontWeight: 'bold' },
});