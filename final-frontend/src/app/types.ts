// Types pour l'application de gestion des visites techniques

export type Role = 'admin' | 'encadrant' | 'etudiant';

export type StatutEntreprise = 'validée' | 'en attente' | 'refusée';
export type StatutVisite = 'planifiée' | 'en cours' | 'terminée' | 'annulée';

export interface Entreprise {
  id: string;
  nom: string;
  departement: 'informatique' | 'mecantronique' | 'infotronique' | 'mecanique';
  statut: StatutEntreprise;
  responsable: string;
  email: string;
  telephone: string;
  adresse: string;
  description: string;
}

export interface Visite {
  id: string;
  entrepriseId: string;
  entreprise: string;
  date: string;
  horaire: string;
  lieu: string;
  description: string;
  statut: StatutVisite;
  encadrantId?: string;
  encadrantNom?: string;
  encadrants?: string[];
  etudiantIds?: string[];
  etudiantNoms?: string[];
  participants: number;
  transport: string;
  pointDepart: string;
  materiel: string[];
  coutEstime: number;
}

export interface Activite {
  id: string;
  visiteId: string;
  titre: string;
  description: string;
  heureDebut: string;
  heureFin: string;
  intervenant: string;
  statut: 'à venir' | 'en cours' | 'terminée';
}

export interface Notification {
  id: string;
  titre: string;
  message: string;
  date: string;
  type: 'rappel' | 'annonce' | 'alerte' | 'changement';
  destinataires: Role[];
  visiteId?: string;
}

export interface CompteRendu {
  id: string;
  visiteId: string;
  auteur: string;
  dateCreation: string;
  contenu: string;
  documents: string[];
  photos: string[];
  statut: 'brouillon' | 'soumis' | 'validé' | 'rejeté';
  commentaires?: string;
}

export interface Evaluation {
  id: string;
  visiteId: string;
  etudiantId: string;
  note: number;
  commentaire: string;
  date: string;
}

export interface Collection {
  id: string;
  visiteId: string;
  type: 'photo' | 'document' | 'note';
  titre: string;
  contenu: string;
  url?: string;
  auteur: string;
  date: string;
}
