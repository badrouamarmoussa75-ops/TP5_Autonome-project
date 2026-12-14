import React from 'react';
import { View, Text, FlatList, StyleSheet } from 'react-native';
import { useLocalSearchParams } from 'expo-router';
import { activites, placesRestantes } from '../../data/activites';
import { CarteActivite } from '../../components/CarteActivite';

export default function ActivitesScreen() {
  const { categorie, disponibles } = useLocalSearchParams<{
    categorie?: string;
    disponibles?: string;
  }>();

  const activitesFiltrees = activites.filter((a) => {
    if (categorie && a.categorie !== categorie) return false;
    if (disponibles === '1' && placesRestantes(a) === 0) return false;
    return true;
  });

  return (
    <View style={styles.container}>
      <Text style={styles.infoFiltre}>
        Affichage : {activitesFiltrees.length} activité(s) trouvée(s)
      </Text>

      <FlatList
        data={activitesFiltrees}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => <CarteActivite activite={item} />}
        contentContainerStyle={styles.liste}
        ListEmptyComponent={
          <View style={styles.blocVide}>
            <Text style={styles.texteVide}>
              Aucune activité ne correspond à vos critères.
            </Text>
          </View>
        }
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: '#F2F7FD', padding: 16 },
  infoFiltre: {
    fontSize: 13,
    color: '#475569',
    marginBottom: 12,
    fontWeight: '600',
  },
  liste: { paddingBottom: 20 },
  blocVide: { padding: 30, alignItems: 'center' },
  texteVide: { fontSize: 14, color: '#64748B', textAlign: 'center' },
});