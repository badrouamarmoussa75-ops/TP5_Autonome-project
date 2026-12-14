import React from 'react';
import { View, Text, StyleSheet, Pressable } from 'react-native';
import { Link } from 'expo-router';
import { Activite, placesRestantes, estComplet } from '../data/activites';

type Props = {
  activite: Activite;
};

export function CarteActivite({ activite }: Props) {
  const reste = placesRestantes(activite);
  const complet = estComplet(activite);

  return (
    <Link href={`/activites/${activite.id}`} asChild>
      <Pressable style={styles.carte}>
        <View style={styles.entete}>
          <Text style={styles.titre}>{activite.titre}</Text>
          <View
            style={[
              styles.badge,
              complet ? styles.badgeComplet : styles.badgeLibre,
            ]}
          >
            <Text style={styles.texteBadge}>
              {complet ? 'Complet' : `${reste} place(s)`}
            </Text>
          </View>
        </View>
        <Text style={styles.categorie}>Catégorie : {activite.categorie}</Text>
      </Pressable>
    </Link>
  );
}

const styles = StyleSheet.create({
  carte: {
    backgroundColor: '#FFFFFF',
    padding: 14,
    borderRadius: 10,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: '#D8E6F8',
  },
  entete: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 6,
  },
  titre: { fontSize: 16, fontWeight: 'bold', color: '#00235C' },
  categorie: { fontSize: 13, color: '#64748B' },
  badge: { paddingHorizontal: 8, paddingVertical: 4, borderRadius: 6 },
  badgeComplet: { backgroundColor: '#FFE5E5' },
  badgeLibre: { backgroundColor: '#D6F5E7' },
  texteBadge: { fontSize: 11, fontWeight: 'bold', color: '#00235C' },
});