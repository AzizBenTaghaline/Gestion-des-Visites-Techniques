import { createBrowserRouter } from 'react-router-dom';
import { Layout } from './Layout';
import Login from './pages/Login';
import Home from './pages/Home';
import Entreprises from './pages/Entreprises';
import Planification from './pages/Planification';
import Logistique from './pages/Logistique';
import Communications from './pages/Communications';
import Activites from './pages/Activites';
import Collecte from './pages/Collecte';
import CommunicationInstantanee from './pages/CommunicationInstantanee';
import ComptesRendus from './pages/ComptesRendus';
import Evaluation from './pages/Evaluation';
import NotFound from './pages/NotFound';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Login,
  },
  {
    path: '/home',
    Component: Layout,
    children: [
      { index: true, Component: Home },
      // Avant la visite
      { path: 'entreprises', Component: Entreprises },
      { path: 'planification', Component: Planification },
      { path: 'logistique', Component: Logistique },
      { path: 'communications', Component: Communications },
      // Pendant la visite
      { path: 'activites', Component: Activites },
      { path: 'collecte', Component: Collecte },
      { path: 'communication-instantanee', Component: CommunicationInstantanee },
      // Après la visite
      { path: 'comptes-rendus', Component: ComptesRendus },
      { path: 'evaluation', Component: Evaluation },
      // 404
      { path: '*', Component: NotFound },
    ],
  },
]);
