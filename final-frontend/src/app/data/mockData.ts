import { Entreprise, Visite, Activite, Notification, CompteRendu, Evaluation } from '../types';

export const mockEntreprises: Entreprise[] = [
  {
    id: '1',
    nom: 'TechnoIndustrie SA',
    secteur: 'Industrie 4.0',
    statut: 'validée',
    responsable: 'Jean Dupont',
    email: 'j.dupont@technoindustrie.fr',
    telephone: '+33 1 23 45 67 89',
    adresse: '12 Avenue de l\'Innovation, 75001 Paris',
    description: 'Leader européen en solutions d\'automatisation industrielle et robotique avancée.'
  },
  {
    id: '2',
    nom: 'EnergiePlus',
    secteur: 'Énergies renouvelables',
    statut: 'validée',
    responsable: 'Marie Martin',
    email: 'contact@energieplus.fr',
    telephone: '+33 2 34 56 78 90',
    adresse: '45 Rue Verte, 69002 Lyon',
    description: 'Spécialiste des solutions photovoltaïques et éoliennes pour l\'industrie.'
  },
  {
    id: '3',
    nom: 'BioTech Labs',
    secteur: 'Biotechnologie',
    statut: 'en attente',
    responsable: 'Pierre Bernard',
    email: 'p.bernard@biotech-labs.fr',
    telephone: '+33 3 45 67 89 01',
    adresse: '78 Boulevard des Sciences, 31000 Toulouse',
    description: 'Recherche et développement en biotechnologies médicales et pharmaceutiques.'
  },
  {
    id: '4',
    nom: 'AeroSystems France',
    secteur: 'Aéronautique',
    statut: 'validée',
    responsable: 'Sophie Durand',
    email: 's.durand@aerosystems.fr',
    telephone: '+33 4 56 78 90 12',
    adresse: '34 Route de l\'Aéroport, 31700 Blagnac',
    description: 'Conception et fabrication de systèmes avioniques pour l\'industrie aéronautique.'
  },
  {
    id: '5',
    nom: 'DataSoft Solutions',
    secteur: 'Technologies de l\'information',
    statut: 'validée',
    responsable: 'Luc Morel',
    email: 'l.morel@datasoft.fr',
    telephone: '+33 5 67 89 01 23',
    adresse: '90 Avenue Numérique, 06000 Nice',
    description: 'Solutions logicielles d\'intelligence artificielle et big data pour les entreprises.'
  },
  {
    id: '6',
    nom: 'ConstructionTech',
    secteur: 'BTP & Génie Civil',
    statut: 'en attente',
    responsable: 'Claire Lefebvre',
    email: 'c.lefebvre@constructiontech.fr',
    telephone: '+33 6 78 90 12 34',
    adresse: '23 Rue du Bâtiment, 44000 Nantes',
    description: 'Innovation en matériaux de construction et méthodes de construction durable.'
  }
];

export const mockVisites: Visite[] = [
  {
    id: '1',
    entrepriseId: '1',
    entreprise: 'TechnoIndustrie SA',
    date: '2026-03-15',
    horaire: '09:00 - 16:00',
    lieu: '12 Avenue de l\'Innovation, 75001 Paris',
    description: 'Visite des ateliers de production robotique et présentation des technologies Industrie 4.0',
    statut: 'planifiée',
    encadrants: ['Dr. Laurent Blanc', 'Prof. Anne Rousseau'],
    participants: 28,
    transport: 'Bus scolaire',
    pointDepart: 'École d\'ingénieurs - Entrée principale',
    materiel: ['Équipements de protection individuelle', 'Carnets de notes', 'Appareils photo'],
    coutEstime: 450
  },
  {
    id: '2',
    entrepriseId: '2',
    entreprise: 'EnergiePlus',
    date: '2026-03-22',
    horaire: '10:00 - 15:00',
    lieu: '45 Rue Verte, 69002 Lyon',
    description: 'Découverte des installations photovoltaïques et éoliennes, présentation des projets en cours',
    statut: 'planifiée',
    encadrants: ['Dr. Michel Dubois'],
    participants: 32,
    transport: 'Train + Transport local',
    pointDepart: 'Gare SNCF - Hall principal',
    materiel: ['Chaussures de sécurité', 'Casques', 'Bloc-notes'],
    coutEstime: 680
  },
  {
    id: '3',
    entrepriseId: '4',
    entreprise: 'AeroSystems France',
    date: '2026-02-28',
    horaire: '08:30 - 17:00',
    lieu: '34 Route de l\'Aéroport, 31700 Blagnac',
    description: 'Visite complète des chaînes de montage et laboratoires de test avionique',
    statut: 'terminée',
    encadrants: ['Prof. Thomas Petit', 'Dr. Isabelle Martin'],
    participants: 25,
    transport: 'Bus scolaire',
    pointDepart: 'École d\'ingénieurs - Parking B',
    materiel: ['Badge d\'accès sécurisé', 'Vêtements de protection', 'Matériel d\'enregistrement'],
    coutEstime: 520
  },
  {
    id: '4',
    entrepriseId: '5',
    entreprise: 'DataSoft Solutions',
    date: '2026-04-10',
    horaire: '13:00 - 17:30',
    lieu: '90 Avenue Numérique, 06000 Nice',
    description: 'Présentation des solutions IA et visite des data centers',
    statut: 'planifiée',
    encadrants: ['Dr. Nathalie Girard'],
    participants: 20,
    transport: 'Covoiturage organisé',
    pointDepart: 'École d\'ingénieurs - Entrée sud',
    materiel: ['Ordinateurs portables', 'Accès internet'],
    coutEstime: 320
  }
];

export const mockActivites: Activite[] = [
  {
    id: '1',
    visiteId: '1',
    titre: 'Accueil et présentation de l\'entreprise',
    description: 'Introduction par le directeur général sur l\'histoire et les activités de TechnoIndustrie',
    heureDebut: '09:00',
    heureFin: '09:45',
    intervenant: 'Jean Dupont - Directeur Général',
    statut: 'à venir'
  },
  {
    id: '2',
    visiteId: '1',
    titre: 'Visite de l\'atelier robotique',
    description: 'Démonstration des robots collaboratifs et systèmes d\'automatisation',
    heureDebut: '09:45',
    heureFin: '11:30',
    intervenant: 'Marc Lefèvre - Responsable production',
    statut: 'à venir'
  },
  {
    id: '3',
    visiteId: '1',
    titre: 'Pause déjeuner',
    description: 'Déjeuner à la cantine de l\'entreprise avec échanges informels',
    heureDebut: '12:00',
    heureFin: '13:30',
    intervenant: '-',
    statut: 'à venir'
  },
  {
    id: '4',
    visiteId: '1',
    titre: 'Atelier pratique Industrie 4.0',
    description: 'Session pratique sur les technologies IoT et jumeaux numériques',
    heureDebut: '13:30',
    heureFin: '15:30',
    intervenant: 'Sarah Cohen - Ingénieure R&D',
    statut: 'à venir'
  },
  {
    id: '5',
    visiteId: '1',
    titre: 'Session questions-réponses et clôture',
    description: 'Échanges avec les ingénieurs et présentation des opportunités de stage',
    heureDebut: '15:30',
    heureFin: '16:00',
    intervenant: 'Équipe RH',
    statut: 'à venir'
  }
];

export const mockNotifications: Notification[] = [
  {
    id: '1',
    titre: 'Rappel - Visite TechnoIndustrie SA',
    message: 'La visite chez TechnoIndustrie SA aura lieu le 15 mars 2026 à 9h00. Rendez-vous à l\'entrée principale à 8h30.',
    date: '2026-03-10T10:00:00',
    type: 'rappel',
    destinataires: ['etudiant', 'encadrant'],
    visiteId: '1'
  },
  {
    id: '2',
    titre: 'Important - Matériel obligatoire',
    message: 'N\'oubliez pas d\'apporter vos équipements de protection individuelle pour la visite de demain.',
    date: '2026-03-14T16:00:00',
    type: 'annonce',
    destinataires: ['etudiant'],
    visiteId: '1'
  },
  {
    id: '3',
    titre: 'Nouvelle entreprise partenaire',
    message: 'BioTech Labs a soumis une demande de partenariat. Validation requise.',
    date: '2026-03-05T14:30:00',
    type: 'annonce',
    destinataires: ['admin']
  },
  {
    id: '4',
    titre: 'Changement d\'horaire - EnergiePlus',
    message: 'La visite du 22 mars chez EnergiePlus commence désormais à 10h00 au lieu de 9h00.',
    date: '2026-03-18T09:00:00',
    type: 'changement',
    destinataires: ['etudiant', 'encadrant', 'admin'],
    visiteId: '2'
  }
];

export const mockComptesRendus: CompteRendu[] = [
  {
    id: '1',
    visiteId: '3',
    auteur: 'Marc Dubois',
    dateCreation: '2026-03-02T18:30:00',
    contenu: `# Compte rendu - Visite AeroSystems France

## Synthèse de la visite
La visite chez AeroSystems France s'est déroulée dans d'excellentes conditions. Les étudiants ont pu découvrir les différentes étapes de conception et fabrication des systèmes avioniques.

## Points clés
- Présentation complète des chaînes de montage
- Démonstration des tests de certification
- Échanges enrichissants avec les ingénieurs
- Présentation des opportunités de stage

## Observations
Les étudiants ont particulièrement apprécié la partie pratique avec les simulations de vol. L'accueil a été professionnel et les intervenants très pédagogues.

## Suivi recommandé
Proposer un partenariat pour des projets de fin d'études dans le domaine avionique.`,
    documents: ['rapport_aerosystems.pdf', 'presentation_avionique.pdf'],
    photos: ['atelier1.jpg', 'equipe.jpg', 'simulateur.jpg'],
    statut: 'validé',
    commentaires: 'Excellent compte rendu. Visite très formatrice pour les étudiants.'
  },
  {
    id: '2',
    visiteId: '1',
    auteur: 'Sophie Martin',
    dateCreation: '2026-03-16T20:00:00',
    contenu: `# Compte rendu - Visite TechnoIndustrie SA

## Introduction
Visite effectuée le 15 mars 2026 avec 28 étudiants de 4ème année.

## Déroulement
- Accueil par le directeur général
- Visite des ateliers de robotique
- Session pratique Industrie 4.0

## Bilan
Très bonne organisation, contenu technique pertinent et adapté au niveau des étudiants.`,
    documents: ['photos_groupe.pdf'],
    photos: ['robot1.jpg', 'atelier.jpg'],
    statut: 'soumis'
  }
];

export const mockEvaluations: Evaluation[] = [
  {
    id: '1',
    visiteId: '3',
    etudiantId: 'etudiant1',
    note: 5,
    commentaire: 'Visite exceptionnelle ! Les démonstrations étaient très instructives et les intervenants passionnés. J\'ai beaucoup appris sur le secteur aéronautique.',
    date: '2026-03-01T10:00:00'
  },
  {
    id: '2',
    visiteId: '3',
    etudiantId: 'etudiant2',
    note: 4,
    commentaire: 'Très bonne visite avec des contenus techniques de qualité. Seul bémol : un peu trop long.',
    date: '2026-03-01T14:30:00'
  },
  {
    id: '3',
    visiteId: '3',
    etudiantId: 'etudiant3',
    note: 5,
    commentaire: 'Parfait ! Cette visite m\'a donné envie de travailler dans l\'aéronautique.',
    date: '2026-03-01T16:00:00'
  },
  {
    id: '4',
    visiteId: '3',
    etudiantId: 'etudiant4',
    note: 4,
    commentaire: 'Visite intéressante avec de belles découvertes. Organisation au top.',
    date: '2026-03-02T09:00:00'
  }
];
