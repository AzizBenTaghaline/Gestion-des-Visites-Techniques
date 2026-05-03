import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Role } from '../types';
import { authApi } from '../api/apiService';

interface UserInfo {
  id: number;
  email: string;
  role: string;
}

interface AppContextType {
  // Role for UI display (demo mode)
  role: Role;
  setRole: (role: Role) => void;
  // Auth state
  isAuthenticated: boolean;
  userInfo: UserInfo | null;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
  // API mode vs Mock mode
  useApi: boolean;
  setUseApi: (v: boolean) => void;
  // Loading & error
  loading: boolean;
  error: string | null;
  setError: (e: string | null) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>('admin');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userInfo, setUserInfo] = useState<UserInfo | null>(null);
  const [useApi, setUseApi] = useState(true); // toujours connecté au serveur
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Check for existing token on mount
  useEffect(() => {
    const authenticated = authApi.isAuthenticated();
    const info = authApi.getUserInfo();
    if (authenticated && info) {
      setIsAuthenticated(true);
      setUserInfo(info);
      setUseApi(true);
      // Map backend role to frontend role
      const roleMap: Record<string, Role> = {
        ADMIN: 'admin',
        ENCADRANT: 'encadrant',
        ETUDIANT: 'etudiant',
      };
      setRole(roleMap[info.role] || 'admin');
    }
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    setError(null);
    try {
      const data = await authApi.login({ email, motDePasse: password });
      setIsAuthenticated(true);
      setUserInfo({ id: data.id, email: data.email, role: data.role });
      setUseApi(true);
      const roleMap: Record<string, Role> = {
        ADMIN: 'admin',
        ENCADRANT: 'encadrant',
        ETUDIANT: 'etudiant',
      };
      setRole(roleMap[data.role] || 'admin');
    } catch (err: unknown) {
      const message = (err as { response?: { data?: { error?: string } } })
        ?.response?.data?.error || 'Connexion échouée. Vérifiez vos identifiants.';
      setError(message);
      throw err;
    } finally {
      setLoading(false);
    }
  };

  const logout = () => {
    authApi.logout();
    setIsAuthenticated(false);
    setUserInfo(null);
    setRole('admin');
  };

  return (
    <AppContext.Provider value={{
      role, setRole,
      isAuthenticated, userInfo,
      login, logout,
      useApi, setUseApi,
      loading, error, setError,
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
