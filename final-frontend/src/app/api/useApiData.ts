import { useState, useEffect, useCallback } from 'react';
import { useApp } from '../context/AppContext';

/**
 * Hook that fetches from the API if connected, falls back to mock data otherwise.
 * Usage: const { data, loading, error, refetch } = useApiData(apiFn, mockData);
 */
export function useApiData<T>(
  apiFn: () => Promise<T>,
  mockData: T,
  deps: unknown[] = []
): { data: T; loading: boolean; error: string | null; refetch: () => void } {
  const { useApi } = useApp();
  const [data, setData] = useState<T>(mockData);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    if (!useApi) {
      setData(mockData);
      return;
    }
    setLoading(true);
    setError(null);
    try {
      const result = await apiFn();
      setData(result);
    } catch (err: unknown) {
      const msg = (err as { response?: { data?: { error?: string }; status?: number } })
        ?.response?.data?.error || 'Erreur de connexion au serveur. Données de démo affichées.';
      setError(msg);
      setData(mockData); // fallback to mock on error
    } finally {
      setLoading(false);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [useApi, ...deps]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
}

/**
 * Map Spring Boot statut enum to French display label
 */
export function mapStatutEntreprise(statut: string): string {
  const map: Record<string, string> = {
    VALIDEE: 'validée',
    EN_ATTENTE: 'en attente',
    REFUSEE: 'refusée',
  };
  return map[statut] || statut.toLowerCase();
}

export function mapStatutVisite(statut: string): string {
  const map: Record<string, string> = {
    PLANIFIEE: 'planifiée',
    EN_COURS: 'en cours',
    TERMINEE: 'terminée',
    ANNULEE: 'annulée',
  };
  return map[statut] || statut.toLowerCase();
}

export function mapStatutActivite(statut: string): string {
  const map: Record<string, string> = {
    A_VENIR: 'à venir',
    EN_COURS: 'en cours',
    TERMINEE: 'terminée',
  };
  return map[statut] || statut.toLowerCase();
}

export function reverseMapStatutActivite(statut: string): string {
  const map: Record<string, string> = {
    'à venir': 'A_VENIR',
    'en cours': 'EN_COURS',
    'terminée': 'TERMINEE',
  };
  return map[statut] || statut.toUpperCase();
}

export function mapStatutCompteRendu(statut: string): string {
  const map: Record<string, string> = {
    BROUILLON: 'brouillon',
    SOUMIS: 'soumis',
    VALIDE: 'validé',
    REJETE: 'rejeté',
  };
  return map[statut] || statut.toLowerCase();
}
