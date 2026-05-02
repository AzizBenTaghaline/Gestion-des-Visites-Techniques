# Gestion des Visites Techniques — Frontend React

Interface React connectée au backend Spring Boot.

---

## 🚀 Installation & Démarrage

### Prérequis
- Node.js 18+ (https://nodejs.org)
- npm ou pnpm

### Installation des dépendances

```bash
npm install
```

### Démarrage en mode développement

```bash
npm run dev
```

Ouvrir : **http://localhost:5173**

---

## 🔗 Connexion au backend Spring Boot

### Le projet fonctionne en deux modes :

| Mode | Description |
|------|-------------|
| **Démo (sans backend)** | Données fictives intégrées, aucun serveur requis |
| **API (avec backend)** | Données réelles depuis Spring Boot sur `localhost:8080` |

### Démarrer avec le backend

1. Lancer Spring Boot sur le port 8080 (IntelliJ / STS)
2. Lancer ce frontend avec `npm run dev`
3. Cliquer **"Se connecter"** sur la page de login avec un des comptes :

| Rôle | Email | Mot de passe |
|------|-------|-------------|
| Admin | `admin@ecole.fr` | `admin123` |
| Encadrant | `l.blanc@ecole.fr` | `encadrant123` |
| Étudiant | `s.martin@ecole.fr` | `etudiant123` |

4. Ou cliquer **"Continuer en mode démo"** pour utiliser les données fictives.

---

## 📁 Structure du projet

```
src/
├── app/
│   ├── api/
│   │   ├── apiService.ts      ← Tous les appels API vers Spring Boot
│   │   └── useApiData.ts      ← Hook React pour fetch API ou mock
│   ├── context/
│   │   └── AppContext.tsx     ← Auth JWT + état global
│   ├── components/
│   │   └── ui/                ← Composants ShadCN (identiques au design Figma)
│   ├── pages/
│   │   ├── Login.tsx          ← Page de connexion
│   │   ├── Home.tsx
│   │   ├── Entreprises.tsx    ← Connecté à /api/entreprises
│   │   ├── Planification.tsx
│   │   ├── Logistique.tsx
│   │   ├── Communications.tsx
│   │   ├── Activites.tsx
│   │   ├── Collecte.tsx
│   │   ├── CommunicationInstantanee.tsx
│   │   ├── ComptesRendus.tsx
│   │   └── Evaluation.tsx
│   ├── data/
│   │   └── mockData.ts        ← Données fictives (fallback si API indisponible)
│   ├── types.ts
│   ├── routes.ts
│   ├── Layout.tsx
│   └── App.tsx
├── styles/
│   ├── tailwind.css
│   ├── theme.css
│   └── index.css
└── main.tsx
```

---

## ⚙️ Configuration

### Changer le port du backend

Dans `.env` :
```
VITE_API_URL=http://localhost:8080
```

### Build de production

```bash
npm run build
```

Les fichiers seront dans `dist/`. Déployer sur Nginx, Apache, Vercel, etc.

---

## 🔧 Proxy Vite (développement)

Le fichier `vite.config.ts` configure un proxy qui redirige les appels `/api/*`
vers `http://localhost:8080` automatiquement — cela évite les erreurs CORS
pendant le développement.
