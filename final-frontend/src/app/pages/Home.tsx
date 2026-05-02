import { Link, useNavigate } from 'react-router-dom';
import { Building2, Calendar, Truck, Bell, Activity, Camera, MessageSquare, FileText, BarChart3, ArrowRight, LogIn } from 'lucide-react';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { useApp } from '../context/AppContext';
import { entreprisesApi, visitesApi, comptesRendusApi, EntrepriseResponse, VisiteResponse, CompteRenduResponse } from '../api/apiService';
import { useApiData } from '../api/useApiData';

export default function Home() {
  const navigate = useNavigate();
  const { role, isAuthenticated } = useApp();
  const roleLabels = { admin: 'Administrateur', encadrant: 'Encadrant', etudiant: 'Étudiant' };

  const { data: entreprises } = useApiData(entreprisesApi.getAll, [] as EntrepriseResponse[]);
  const { data: visites } = useApiData(visitesApi.getAll, [] as VisiteResponse[]);
  const { data: crs } = useApiData(comptesRendusApi.getAll, [] as CompteRenduResponse[]);

  const stats = {
    entreprises: entreprises.length,
    entreprisesValidees: entreprises.filter(e => e.statut === 'VALIDEE').length,
    entreprisesAttente: entreprises.filter(e => e.statut === 'EN_ATTENTE').length,
    visitesPlanifiees: visites.filter(v => v.statut === 'PLANIFIEE').length,
    prochaine: visites.filter(v => v.statut === 'PLANIFIEE').sort((a, b) => a.date.localeCompare(b.date))[0]?.date || 'N/A',
    participants: visites.reduce((s, v) => s + (v.nombreParticipants || 0), 0),
    crs: crs.length,
    crsValides: crs.filter(c => c.statut === 'VALIDE').length,
    crsSoumis: crs.filter(c => c.statut === 'SOUMIS').length,
  };

  const sections = [
    { title: 'Avant la visite', description: 'Organisation, sélection et préparation', color: 'blue',
      features: [
        { name: 'Entreprises', icon: Building2, href: '/home/entreprises', roles: ['admin', 'encadrant'] },
        { name: 'Planification', icon: Calendar, href: '/home/planification', roles: ['admin', 'encadrant'] },
        { name: 'Logistique', icon: Truck, href: '/home/logistique', roles: ['admin', 'encadrant'] },
        { name: 'Communications', icon: Bell, href: '/home/communications', roles: ['admin', 'encadrant', 'etudiant'] },
      ]
    },
    { title: 'Pendant la visite', description: 'Suivi, activités et communication temps réel', color: 'amber',
      features: [
        { name: 'Activités', icon: Activity, href: '/home/activites', roles: ['admin', 'encadrant', 'etudiant'] },
        { name: 'Collecte', icon: Camera, href: '/home/collecte', roles: ['encadrant'] },
        { name: 'Communication', icon: MessageSquare, href: '/home/communication-instantanee', roles: ['admin', 'encadrant', 'etudiant'] },
      ]
    },
    { title: 'Après la visite', description: 'Évaluation, validation et suivi', color: 'green',
      features: [
        { name: 'Comptes rendus', icon: FileText, href: '/home/comptes-rendus', roles: ['admin', 'encadrant', 'etudiant'] },
        { name: 'Suivi & Évaluation', icon: BarChart3, href: '/home/evaluation', roles: ['admin', 'encadrant', 'etudiant'] },
      ]
    }
  ];

  return (
    <div className="space-y-8">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 rounded-lg p-8 text-white">
        <div className="max-w-3xl">
          <h1 className="text-3xl mb-3">Bienvenue dans la plateforme de gestion des visites techniques</h1>
          <p className="text-blue-100 text-lg mb-4">Organisez, suivez et évaluez les visites techniques des entreprises partenaires.</p>
          <div className="flex items-center gap-2 text-sm">
            <div className="bg-blue-500/30 px-3 py-1 rounded-full">Connecté en tant que : <span className="font-semibold">{roleLabels[role]}</span></div>
            {isAuthenticated && <div className="bg-green-500/30 px-3 py-1 rounded-full text-green-100">🟢 Serveur actif</div>}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <Card><CardHeader className="pb-3"><CardDescription>Entreprises partenaires</CardDescription><CardTitle className="text-3xl">{stats.entreprises}</CardTitle></CardHeader><CardContent><p className="text-sm text-slate-500">{stats.entreprisesValidees} validées, {stats.entreprisesAttente} en attente</p></CardContent></Card>
        <Card><CardHeader className="pb-3"><CardDescription>Visites planifiées</CardDescription><CardTitle className="text-3xl">{stats.visitesPlanifiees}</CardTitle></CardHeader><CardContent><p className="text-sm text-slate-500">Prochaine le {stats.prochaine}</p></CardContent></Card>
        <Card><CardHeader className="pb-3"><CardDescription>Participants total</CardDescription><CardTitle className="text-3xl">{stats.participants}</CardTitle></CardHeader><CardContent><p className="text-sm text-slate-500">Étudiants inscrits</p></CardContent></Card>
        <Card><CardHeader className="pb-3"><CardDescription>Comptes rendus</CardDescription><CardTitle className="text-3xl">{stats.crs}</CardTitle></CardHeader><CardContent><p className="text-sm text-slate-500">{stats.crsValides} validé(s), {stats.crsSoumis} soumis</p></CardContent></Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {sections.map((section) => {
          const colorClasses = { blue: 'border-blue-200 bg-blue-50', amber: 'border-amber-200 bg-amber-50', green: 'border-green-200 bg-green-50' };
          const filtered = section.features.filter(f => f.roles.includes(role));
          if (filtered.length === 0) return null;
          return (
            <Card key={section.title} className={colorClasses[section.color as keyof typeof colorClasses]}>
              <CardHeader><CardTitle className="text-xl">{section.title}</CardTitle><CardDescription>{section.description}</CardDescription></CardHeader>
              <CardContent className="space-y-2">
                {filtered.map((feature) => {
                  const Icon = feature.icon;
                  return (
                    <Link key={feature.name} to={feature.href}>
                      <Button variant="ghost" className="w-full justify-between hover:bg-white/50">
                        <span className="flex items-center gap-2"><Icon className="w-4 h-4" />{feature.name}</span>
                        <ArrowRight className="w-4 h-4" />
                      </Button>
                    </Link>
                  );
                })}
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
