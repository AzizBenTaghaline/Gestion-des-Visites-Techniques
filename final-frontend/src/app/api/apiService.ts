import axios, { AxiosInstance, AxiosResponse } from 'axios';

// ─── Base URL ────────────────────────────────────────────────────────────────
// Change this to your Spring Boot server URL if different
const BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8083';

// ─── Axios instance ──────────────────────────────────────────────────────────
const api: AxiosInstance = axios.create({
  baseURL: BASE_URL,
  headers: { 'Content-Type': 'application/json' },
  timeout: 10000,
});

// ─── JWT Interceptor (attach token to every request) ─────────────────────────
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('jwt_token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// ─── Response interceptor (handle 401) ───────────────────────────────────────
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('jwt_token');
      localStorage.removeItem('user_info');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// ─── Types matching Spring Boot DTOs ─────────────────────────────────────────
export interface LoginRequest {
  email: string;
  motDePasse: string;
}

export interface JwtResponse {
  token: string;
  type: string;
  id: number;
  email: string;
  role: string;
}

export interface EntrepriseResponse {
  id: number;
  nom: string;
  departement: string;
  statut: 'VALIDEE' | 'EN_ATTENTE' | 'REFUSEE';
  responsable: string;
  email: string;
  telephone: string;
  adresse: string;
  description: string;
}

export interface EntrepriseRequest {
  nom: string;
  departement: string;
  responsable?: string;
  email?: string;
  telephone?: string;
  adresse?: string;
  description?: string;
}

export interface VisiteResponse {
  id: number;
  entrepriseId: number;
  entrepriseNom: string;
  date: string;
  horaire: string;
  lieu: string;
  description: string;
  statut: 'PLANIFIEE' | 'EN_COURS' | 'TERMINEE' | 'ANNULEE';
  nombreParticipants: number;
  transport: string;
  pointDepart: string;
  encadrantId?: number | null;
  encadrantNom?: string | null;
  etudiantIds?: number[];
  etudiantNoms?: string[];
  materiel: string[];
  coutEstime: number;
}

export interface VisiteRequest {
  entrepriseId: number;
  date: string;
  horaire?: string;
  lieu?: string;
  description?: string;
  nombreParticipants?: number;
  transport?: string;
  pointDepart?: string;
  encadrantId?: number;
  etudiantIds?: number[];
  materiel?: string[];
  coutEstime?: number;
}

export interface ActiviteResponse {
  id: number;
  visiteId: number;
  titre: string;
  description: string;
  heureDebut: string;
  heureFin: string;
  intervenant: string;
  statut: 'A_VENIR' | 'EN_COURS' | 'TERMINEE';
}

export interface ActiviteRequest {
  visiteId: number;
  titre: string;
  description?: string;
  heureDebut?: string;
  heureFin?: string;
  intervenant?: string;
}

export interface CompteRenduResponse {
  id: number;
  visiteId: number;
  auteur: string;
  dateCreation: string;
  contenu: string;
  documents: string[];
  photos: string[];
  statut: 'BROUILLON' | 'SOUMIS' | 'VALIDE' | 'REJETE';
  commentaires?: string;
}

export interface CompteRenduRequest {
  visiteId: number;
  contenu: string;
  auteur?: string;
  documents?: string[];
  photos?: string[];
  commentaires?: string;
}

export interface EvaluationResponse {
  id: number;
  visiteId: number;
  etudiantId: number;
  etudiantNom: string;
  note: number;
  commentaire: string;
  date: string;
}

export interface EvaluationRequest {
  visiteId: number;
  etudiantId: number;
  note: number;
  commentaire?: string;
}

export interface NotificationResponse {
  id: number;
  titre: string;
  message: string;
  date: string;
  type: 'RAPPEL' | 'ANNONCE' | 'ALERTE' | 'CHANGEMENT';
  destinataires: string[];
  visiteId?: number;
}

export interface NotificationRequest {
  titre: string;
  message: string;
  type?: string;
  destinataires?: string[];
  visiteId?: number;
}

export interface PersonneResponse {
  utilisateurId: number;
  nom: string;
  prenom: string;
  email: string;
  role: 'ADMIN' | 'ENCADRANT' | 'ETUDIANT';
}

// ─── Auth API ─────────────────────────────────────────────────────────────────
export const authApi = {
  login: async (data: LoginRequest): Promise<JwtResponse> => {
    const res: AxiosResponse<JwtResponse> = await api.post('/api/auth/login', data);
    // Store token automatically
    localStorage.setItem('jwt_token', res.data.token);
    localStorage.setItem('user_info', JSON.stringify({
      id: res.data.id,
      email: res.data.email,
      role: res.data.role,
    }));
    return res.data;
  },
  logout: () => {
    localStorage.removeItem('jwt_token');
    localStorage.removeItem('user_info');
  },
  isAuthenticated: (): boolean => !!localStorage.getItem('jwt_token'),
  getUserInfo: () => {
    const info = localStorage.getItem('user_info');
    return info ? JSON.parse(info) : null;
  },
};

// ─── Entreprises API ──────────────────────────────────────────────────────────
export const entreprisesApi = {
  getAll: async (): Promise<EntrepriseResponse[]> => {
    const res = await api.get<EntrepriseResponse[]>('/api/entreprises');
    return res.data;
  },
  getById: async (id: number): Promise<EntrepriseResponse> => {
    const res = await api.get<EntrepriseResponse>(`/api/entreprises/${id}`);
    return res.data;
  },
  create: async (data: EntrepriseRequest): Promise<EntrepriseResponse> => {
    const res = await api.post<EntrepriseResponse>('/api/entreprises', data);
    return res.data;
  },
  update: async (id: number, data: EntrepriseRequest): Promise<EntrepriseResponse> => {
    const res = await api.put<EntrepriseResponse>(`/api/entreprises/${id}`, data);
    return res.data;
  },
  changerStatut: async (id: number, statut: string): Promise<EntrepriseResponse> => {
    const res = await api.patch<EntrepriseResponse>(`/api/entreprises/${id}/statut?valeur=${statut}`);
    return res.data;
  },
  delete: async (id: number): Promise<void> => {
    await api.delete(`/api/entreprises/${id}`);
  },
};

// ─── Visites API ──────────────────────────────────────────────────────────────
export const visitesApi = {
  getAll: async (): Promise<VisiteResponse[]> => {
    const res = await api.get<VisiteResponse[]>('/api/visites');
    return res.data;
  },
  getById: async (id: number): Promise<VisiteResponse> => {
    const res = await api.get<VisiteResponse>(`/api/visites/${id}`);
    return res.data;
  },
  getUpcoming: async (): Promise<VisiteResponse[]> => {
    const res = await api.get<VisiteResponse[]>('/api/visites/upcoming');
    return res.data;
  },
  create: async (data: VisiteRequest): Promise<VisiteResponse> => {
    const res = await api.post<VisiteResponse>('/api/visites', data);
    return res.data;
  },
  update: async (id: number, data: VisiteRequest): Promise<VisiteResponse> => {
    const res = await api.put<VisiteResponse>(`/api/visites/${id}`, data);
    return res.data;
  },
  changerStatut: async (id: number, statut: string): Promise<VisiteResponse> => {
    const res = await api.patch<VisiteResponse>(`/api/visites/${id}/statut?valeur=${statut}`);
    return res.data;
  },
  delete: async (id: number): Promise<void> => {
    await api.delete(`/api/visites/${id}`);
  },
};

// ─── Activites API ────────────────────────────────────────────────────────────
export const activitesApi = {
  getAll: async (): Promise<ActiviteResponse[]> => {
    const res = await api.get<ActiviteResponse[]>('/api/activites');
    return res.data;
  },
  getByVisite: async (visiteId: number): Promise<ActiviteResponse[]> => {
    const res = await api.get<ActiviteResponse[]>(`/api/activites?visiteId=${visiteId}`);
    return res.data;
  },
  create: async (data: ActiviteRequest): Promise<ActiviteResponse> => {
    const res = await api.post<ActiviteResponse>('/api/activites', data);
    return res.data;
  },
  update: async (id: number, data: ActiviteRequest): Promise<ActiviteResponse> => {
    const res = await api.put<ActiviteResponse>(`/api/activites/${id}`, data);
    return res.data;
  },
  delete: async (id: number): Promise<void> => {
    await api.delete(`/api/activites/${id}`);
  },
};

// ─── Comptes Rendus API ───────────────────────────────────────────────────────
export const comptesRendusApi = {
  getAll: async (): Promise<CompteRenduResponse[]> => {
    const res = await api.get<CompteRenduResponse[]>('/api/comptes-rendus');
    return res.data;
  },
  getByVisite: async (visiteId: number): Promise<CompteRenduResponse[]> => {
    const res = await api.get<CompteRenduResponse[]>(`/api/comptes-rendus?visiteId=${visiteId}`);
    return res.data;
  },
  create: async (data: CompteRenduRequest): Promise<CompteRenduResponse> => {
    const res = await api.post<CompteRenduResponse>('/api/comptes-rendus', data);
    return res.data;
  },
  update: async (id: number, data: CompteRenduRequest): Promise<CompteRenduResponse> => {
    const res = await api.put<CompteRenduResponse>(`/api/comptes-rendus/${id}`, data);
    return res.data;
  },
  changerStatut: async (id: number, statut: string): Promise<CompteRenduResponse> => {
    const res = await api.patch<CompteRenduResponse>(`/api/comptes-rendus/${id}/statut?valeur=${statut}`);
    return res.data;
  },
  delete: async (id: number): Promise<void> => {
    await api.delete(`/api/comptes-rendus/${id}`);
  },
};

// ─── Evaluations API ──────────────────────────────────────────────────────────
export const evaluationsApi = {
  getAll: async (): Promise<EvaluationResponse[]> => {
    const res = await api.get<EvaluationResponse[]>('/api/evaluations');
    return res.data;
  },
  getByVisite: async (visiteId: number): Promise<EvaluationResponse[]> => {
    const res = await api.get<EvaluationResponse[]>(`/api/evaluations?visiteId=${visiteId}`);
    return res.data;
  },
  getMoyenne: async (): Promise<number> => {
    const res = await api.get<number>('/api/evaluations/moyenne');
    return res.data;
  },
  create: async (data: EvaluationRequest): Promise<EvaluationResponse> => {
    const res = await api.post<EvaluationResponse>('/api/evaluations', data);
    return res.data;
  },
  update: async (id: number, data: EvaluationRequest): Promise<EvaluationResponse> => {
    const res = await api.put<EvaluationResponse>(`/api/evaluations/${id}`, data);
    return res.data;
  },
  delete: async (id: number): Promise<void> => {
    await api.delete(`/api/evaluations/${id}`);
  },
};

// ─── Notifications API ────────────────────────────────────────────────────────
export const notificationsApi = {
  getAll: async (): Promise<NotificationResponse[]> => {
    const res = await api.get<NotificationResponse[]>('/api/notifications');
    return res.data;
  },
  create: async (data: NotificationRequest): Promise<NotificationResponse> => {
    const res = await api.post<NotificationResponse>('/api/notifications', data);
    return res.data;
  },
  delete: async (id: number): Promise<void> => {
    await api.delete(`/api/notifications/${id}`);
  },
};

export const personnesApi = {
  getAll: async (role?: 'ENCADRANT' | 'ETUDIANT' | 'ADMIN'): Promise<PersonneResponse[]> => {
    const query = role ? `?role=${role}` : '';
    const res = await api.get<PersonneResponse[]>(`/api/personnes${query}`);
    return res.data;
  },
};

export default api;
