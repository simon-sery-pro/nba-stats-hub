# 🏀 NBA Stats Hub

Une application web moderne pour consulter les statistiques NBA en temps réel, avec authentification OAuth2 et préférences personnalisées.

## 🚀 Fonctionnalités

### ✨ Authentification & Profil
- **OAuth2** : Connexion avec Google, Facebook ou Apple
- **Profil personnalisé** : Gérez vos équipes et joueurs favoris
- **Page d'accueil personnalisée** : Visualisez les stats de vos favoris en priorité

### 📊 Statistiques NBA
- **Matchs du jour** : Consultez les résultats en temps réel
- **Calendrier complet** : Tous les matchs passés et à venir
- **Stats des joueurs** : Statistiques détaillées de tous les joueurs NBA
- **Stats avancées** : Métriques avancées (PER, TS%, WS, BPM, VORP...)
- **Shot Charts** : Visualisation des tentatives de tirs

### 🎨 Design moderne
- Interface dark mode élégante avec gradients
- Composants réactifs et animations fluides
- Navigation intuitive sur desktop et mobile
- Cartes interactives pour matchs et joueurs

## 🏗️ Architecture

### Frontend
- **Next.js 15** (App Router)
- **React 19**
- **TypeScript**
- **Tailwind CSS**
- **Lucide React** (icônes)
- **Axios** (requêtes HTTP)

### Backend
- **Node.js** avec **Express**
- **TypeScript**
- **PostgreSQL** (base de données)
- **Passport.js** (OAuth2)
- **Axios** (appels à l'API NBA)

### API externe
- **NBA API** : https://api.server.nbaapi.com

## 📦 Installation

### Prérequis
- Node.js 18+
- PostgreSQL 14+
- Comptes OAuth2 (Google, Facebook, Apple)

### 1. Cloner le projet
```bash
git clone <votre-repo>
cd nba-project
```

### 2. Configuration de la base de données

```bash
# Créer la base de données PostgreSQL
createdb nba_stats_db

# Exécuter le schéma
psql nba_stats_db < backend/src/database/schema.sql
```

### 3. Configuration du backend

```bash
cd backend

# Installer les dépendances
npm install

# Copier le fichier d'environnement
cp .env.example .env

# Éditer .env avec vos identifiants
# - PostgreSQL
# - Secrets OAuth2 (Google, Facebook, Apple)
# - JWT & Session secrets
```

**Fichier `.env` à configurer :**
```env
PORT=5000
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nba_stats_db
DB_USER=postgres
DB_PASSWORD=votre_mot_de_passe

SESSION_SECRET=votre_secret_session
JWT_SECRET=votre_secret_jwt

# Google OAuth2
GOOGLE_CLIENT_ID=votre_client_id
GOOGLE_CLIENT_SECRET=votre_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/auth/google/callback

# Facebook OAuth2
FACEBOOK_APP_ID=votre_app_id
FACEBOOK_APP_SECRET=votre_app_secret
FACEBOOK_CALLBACK_URL=http://localhost:5000/auth/facebook/callback

FRONTEND_URL=http://localhost:3000
NBA_API_BASE_URL=https://api.server.nbaapi.com
```

### 4. Configuration du frontend

```bash
cd frontend

# Installer les dépendances
npm install

# Copier le fichier d'environnement
cp .env.local.example .env.local

# Éditer .env.local
# NEXT_PUBLIC_API_URL=http://localhost:5000
```

## 🚀 Lancement

### Backend
```bash
cd backend
npm run dev
```
Le backend démarre sur http://localhost:5000

### Frontend
```bash
cd frontend
npm run dev
```
Le frontend démarre sur http://localhost:3000

## 📁 Structure du projet

```
nba-project/
├── backend/
│   ├── src/
│   │   ├── config/          # Configuration (DB, Passport)
│   │   ├── routes/          # Routes API
│   │   ├── services/        # Services (NBA API)
│   │   ├── middleware/      # Middlewares (auth)
│   │   ├── database/        # Schéma SQL
│   │   └── index.ts         # Point d'entrée
│   ├── package.json
│   └── tsconfig.json
│
├── frontend/
│   ├── src/
│   │   ├── app/             # Pages Next.js
│   │   │   ├── page.tsx           # Home
│   │   │   ├── games/             # Matchs
│   │   │   ├── players/           # Joueurs
│   │   │   ├── stats/             # Statistiques
│   │   │   ├── advanced-stats/    # Stats avancées
│   │   │   ├── shot-charts/       # Shot charts
│   │   │   └── profile/           # Profil utilisateur
│   │   ├── components/      # Composants React
│   │   │   ├── Navigation.tsx
│   │   │   ├── GameCard.tsx
│   │   │   ├── PlayerCard.tsx
│   │   │   └── StatsTable.tsx
│   │   └── lib/             # Utilitaires
│   │       ├── api.ts       # Client API
│   │       └── utils.ts
│   ├── package.json
│   └── tailwind.config.ts
│
└── README.md
```

## 🔧 Configuration OAuth2

### Google
1. Créez un projet sur [Google Cloud Console](https://console.cloud.google.com)
2. Activez Google+ API
3. Créez des identifiants OAuth2
4. Ajoutez les URLs de redirection autorisées

### Facebook
1. Créez une app sur [Facebook Developers](https://developers.facebook.com)
2. Configurez Facebook Login
3. Ajoutez les URLs de redirection

### Apple
1. Créez un identifiant sur [Apple Developer](https://developer.apple.com)
2. Configurez Sign in with Apple
3. Générez une clé privée

## 🔐 API Routes

### Authentification
- `GET /auth/google` - Connexion Google
- `GET /auth/facebook` - Connexion Facebook
- `GET /auth/me` - Utilisateur actuel
- `POST /auth/logout` - Déconnexion

### Utilisateurs
- `GET /api/users/profile` - Profil utilisateur
- `PUT /api/users/preferences` - MAJ préférences
- `POST /api/users/favorites/teams/:teamAbbr` - Ajouter équipe favorite
- `DELETE /api/users/favorites/teams/:teamAbbr` - Retirer équipe favorite
- `POST /api/users/favorites/players/:playerId` - Ajouter joueur favori
- `DELETE /api/users/favorites/players/:playerId` - Retirer joueur favori

### NBA Stats
- `GET /api/nba/games` - Liste des matchs
- `GET /api/nba/games/today` - Matchs du jour
- `GET /api/nba/teams/:team/schedule` - Calendrier équipe
- `GET /api/nba/players/totals` - Stats des joueurs
- `GET /api/nba/players/advanced-stats` - Stats avancées
- `GET /api/nba/players/shot-chart` - Shot charts
- `GET /api/nba/players/:playerId/stats` - Stats joueur spécifique

## 🎨 Pages de l'application

1. **Home** (`/`) - Page d'accueil avec matchs du jour et favoris
2. **Matchs** (`/games`) - Calendrier complet avec filtres
3. **Joueurs** (`/players`) - Liste des joueurs avec recherche
4. **Statistiques** (`/stats`) - Tableau des statistiques standard
5. **Stats avancées** (`/advanced-stats`) - Métriques avancées
6. **Shot Charts** (`/shot-charts`) - Visualisation des tirs
7. **Profil** (`/profile`) - Gestion du profil et préférences

## 🚀 Déploiement

### Frontend (Vercel)
```bash
cd frontend
vercel deploy
```

### Backend (Railway/Render/Heroku)
1. Configurez les variables d'environnement
2. Déployez l'application Node.js
3. Connectez PostgreSQL

## 📝 Améliorations futures

- [ ] Visualisation graphique des shot charts (D3.js/Chart.js)
- [ ] Comparaison de joueurs
- [ ] Notifications en temps réel
- [ ] Mode hors ligne (PWA)
- [ ] Export des données (PDF/CSV)
- [ ] Prédictions et analyses IA
- [ ] Chat communautaire

## 🤝 Contribution

Les contributions sont les bienvenues ! N'hésitez pas à ouvrir une issue ou une pull request.

## 📄 Licence

MIT

## 👨‍💻 Auteur

Créé avec ❤️ pour les fans de NBA

---

**Note** : Cette application utilise l'API publique NBA disponible sur https://api.server.nbaapi.com
