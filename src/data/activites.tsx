export type CategorieActivite = 'atelier' | 'conference' | 'visite' | 'forum';

export type Activite = {
  id: string;
  titre: string;
  categorie: CategorieActivite;
  capacite: number;
  inscrits: number;
  lieu: string;
  description: string;
};

export const activites: Activite[] = [
  {
    id: 'a1',
    titre: 'Atelier Expo',
    categorie: 'atelier',
    capacite: 12,
    inscrits: 9,
    lieu: 'Labo 1',
    description: "Découverte pratique d'Expo Router.",
  },
  {
    id: 'a2',
    titre: 'Initiation Git',
    categorie: 'atelier',
    capacite: 18,
    inscrits: 18,
    lieu: 'Salle 3',
    description: 'Bases de versionnement.',
  },
  {
    id: 'a3',
    titre: 'Conférence IA',
    categorie: 'conference',
    capacite: 60,
    inscrits: 45,
    lieu: 'Amphi A',
    description: 'Impact des LLM dans le développement.',
  },
  {
    id: 'a4',
    titre: 'Visite laboratoire',
    categorie: 'visite',
    capacite: 15,
    inscrits: 12,
    lieu: 'Bloc B',
    description: 'Découverte des équipements.',
  },
  {
    id: 'a5',
    titre: 'UX mobile',
    categorie: 'atelier',
    capacite: 20,
    inscrits: 11,
    lieu: 'Salle 2',
    description: "Principes d'ergonomie mobile.",
  },
  {
    id: 'a6',
    titre: 'Forum stages',
    categorie: 'forum',
    capacite: 80,
    inscrits: 70,
    lieu: 'Hall principal',
    description: 'Rencontre avec les entreprises.',
  },
];

export function placesRestantes(a: Activite): number {
  return Math.max(0, a.capacite - a.inscrits);
}

export function estComplet(a: Activite): boolean {
  return placesRestantes(a) === 0;
}