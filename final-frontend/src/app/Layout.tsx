import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import { Building2, Calendar, Truck, Bell, Activity, Camera, MessageSquare, FileText, BarChart3, Menu, X, User, LogOut } from 'lucide-react';
import { Button } from './components/ui/button';
import { useApp } from './context/AppContext';
import { Badge } from './components/ui/badge';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from './components/ui/dialog';
import { useState } from 'react';

export function Layout() {
  const location = useLocation();
  const navigate = useNavigate();
  const { role, setRole, isAuthenticated, logout } = useApp();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);

  const roleLabels = {
    admin: 'Administrateur',
    encadrant: 'Encadrant',
    etudiant: 'Étudiant'
  };

  const navigation = {
    avant: [
      { name: 'Entreprises', href: '/home/entreprises', icon: Building2, roles: ['admin', 'encadrant'] },
      { name: 'Planification', href: '/home/planification', icon: Calendar, roles: ['admin', 'encadrant'] },
      { name: 'Logistique', href: '/home/logistique', icon: Truck, roles: ['admin', 'encadrant'] },
      { name: 'Communications', href: '/home/communications', icon: Bell, roles: ['admin', 'encadrant', 'etudiant'] },
    ],
    pendant: [
      { name: 'Activités', href: '/home/activites', icon: Activity, roles: ['admin', 'encadrant', 'etudiant'] },
      { name: 'Collecte', href: '/home/collecte', icon: Camera, roles: ['encadrant'] },
      { name: 'Communication instantanée', href: '/home/communication-instantanee', icon: MessageSquare, roles: ['admin', 'encadrant', 'etudiant'] },
    ],
    apres: [
      { name: 'Comptes rendus', href: '/home/comptes-rendus', icon: FileText, roles: ['admin', 'encadrant', 'etudiant'] },
      { name: 'Suivi & Évaluation', href: '/home/evaluation', icon: BarChart3, roles: ['admin', 'encadrant', 'etudiant'] },
    ]
  };

  const filteredNavigation = {
    avant: navigation.avant.filter(item => item.roles.includes(role)),
    pendant: navigation.pendant.filter(item => item.roles.includes(role)),
    apres: navigation.apres.filter(item => item.roles.includes(role))
  };

  const changeRole = (newRole: 'admin' | 'encadrant' | 'etudiant') => {
    setRole(newRole);
    navigate('/home');
    setMobileMenuOpen(false);
  };

  const goHome = () => {
    navigate('/home');
  };

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Header */}
      <header className="bg-white border-b border-slate-200 sticky top-0 z-50 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-blue-800 rounded-lg flex items-center justify-center cursor-pointer hover:from-blue-700 hover:to-blue-900 transition-colors" onClick={goHome}>
                <Building2 className="w-6 h-6 text-white" />
              </div>
              <div onClick={goHome} className="cursor-pointer hover:opacity-80 transition-opacity">
                <h1 className="font-semibold text-slate-900">Gestion des Visites Techniques</h1>
                <p className="text-xs text-slate-500">École d'Ingénieurs</p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <Button
                variant="outline"
                size="sm"
                className="gap-2"
                onClick={() => setSettingsOpen(true)}
              >
                <User className="w-4 h-4" />
                <span className="hidden sm:inline">{roleLabels[role]}</span>
                <Badge variant="secondary" className="hidden sm:inline-flex">{role}</Badge>
              </Button>

              <Button
                variant="ghost"
                size="sm"
                className="lg:hidden"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className={`bg-white border-b border-slate-200 shadow-sm ${mobileMenuOpen ? 'block' : 'hidden lg:block'}`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3">
          <div className="space-y-4">
            <div>
              <Link to="/home">
                <Button variant="ghost" className="gap-2 text-slate-600 hover:bg-slate-100">
                  <Building2 className="w-4 h-4" />
                  Accueil
                </Button>
              </Link>
            </div>
            {/* Avant la visite */}
            {filteredNavigation.avant.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-2">
                  Avant la visite
                </h3>
                <div className="flex flex-wrap gap-2">
                  {filteredNavigation.avant.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.href;
                    return (
                      <Link
                        key={item.name}
                        to={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors ${
                          isActive
                            ? 'bg-blue-50 text-blue-700 font-medium'
                            : 'text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {item.name}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Pendant la visite */}
            {filteredNavigation.pendant.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-2">
                  Pendant la visite
                </h3>
                <div className="flex flex-wrap gap-2">
                  {filteredNavigation.pendant.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.href;
                    return (
                      <Link
                        key={item.name}
                        to={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors ${
                          isActive
                            ? 'bg-amber-50 text-amber-700 font-medium'
                            : 'text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {item.name}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Après la visite */}
            {filteredNavigation.apres.length > 0 && (
              <div>
                <h3 className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-2 px-2">
                  Après la visite
                </h3>
                <div className="flex flex-wrap gap-2">
                  {filteredNavigation.apres.map((item) => {
                    const Icon = item.icon;
                    const isActive = location.pathname === item.href;
                    return (
                      <Link
                        key={item.name}
                        to={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm transition-colors ${
                          isActive
                            ? 'bg-green-50 text-green-700 font-medium'
                            : 'text-slate-600 hover:bg-slate-100'
                        }`}
                      >
                        <Icon className="w-4 h-4" />
                        {item.name}
                      </Link>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>
      </nav>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center text-sm text-slate-500">
            <p>© 2026 École d'Ingénieurs - Gestion des Visites Techniques</p>
            <p className="mt-1">Plateforme de gestion académique professionnelle</p>
          </div>
        </div>
      </footer>

      {/* Settings Modal */}
      <Dialog open={settingsOpen} onOpenChange={setSettingsOpen}>
        <DialogContent className="max-w-md">
          <DialogHeader>
            <DialogTitle>Paramètres Utilisateur</DialogTitle>
          </DialogHeader>

          <div className="space-y-6">
            {/* Logout */}
            {isAuthenticated && (
              <Button
                onClick={() => {
                  logout();
                  navigate('/');
                  setSettingsOpen(false);
                }}
                variant="destructive"
                className="w-full gap-2"
              >
                <LogOut className="w-4 h-4" />
                Se déconnecter
              </Button>
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}