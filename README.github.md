# 🏀 NBA Stats Hub

> Une application web moderne pour consulter les statistiques NBA en temps réel avec authentification et préférences personnalisées.

![Next.js](https://img.shields.io/badge/Next.js-15-black?logo=next.js)
![TypeScript](https://img.shields.io/badge/TypeScript-5-blue?logo=typescript)
![Node.js](https://img.shields.io/badge/Node.js-18+-green?logo=node.js)
![PostgreSQL](https://img.shields.io/badge/PostgreSQL-14+-blue?logo=postgresql)

## ✨ Fonctionnalités

### 🔐 Authentification
- **Connexion Google OAuth2** - Connexion rapide avec votre compte Google
- **Email/Mot de passe** - Créez un compte avec votre email
- **Sessions sécurisées** - Cookies httpOnly et mots de passe cryptés (bcrypt)

### 📊 Statistiques NBA Complètes
- **Matchs en direct** - Résultats et calendrier complet
- **Statistiques des joueurs** - Stats standard et avancées (PER, TS%, WS, BPM, VORP)
- **Fiches joueurs** - Page détaillée pour chaque joueur avec toutes ses stats
- **Shot Charts** - Visualisation des tentatives de tirs
- **Recherche intelligente** - Recherche avec debouncing (500ms)
- **Pagination optimisée** - 50 joueurs par page, triés par points

### ⭐ Personnalisation
- **Joueurs favoris** - Ajoutez vos joueurs préférés et consultez leurs stats
- **Équipes favorites** - Suivez vos équipes favorites
- **Page d'accueil personnalisée** - Stats de vos favoris en priorité
- **Profil utilisateur** - Gérez toutes vos préférences

### 🎨 Design
- **Interface moderne** - Dark mode élégant avec gradients
- **Responsive** - Adapté desktop, tablette et mobile
- **Animations fluides** - Transitions et hover effects
- **UX optimisée** - Loading states, messages d'erreur clairs

## 🚀 Démarrage rapide

### Prérequis
- Node.js 18+
- PostgreSQL 14+
- Compte Google Cloud (pour OAuth2)

### Installation

```bash
# Cloner le repository
git clone https://github.com/votre-username/nba-stats-hub.git
cd nba-stats-hub

# Installer les dépendances
cd backend && npm install
cd ../frontend && npm install
```

### Configuration

#### 1. Base de données PostgreSQL

```bash
# Créer la base de données
createdb nba_stats_db

# Appliquer le schéma
psql nba_stats_db < backend/src/database/schema.sql

# Appliquer la migration pour l'authentification email
psql nba_stats_db < backend/src/database/migration_email_auth.sql

# Ou utiliser le script Node.js
cd backend && node apply-migration.js
```

#### 2. Variables d'environnement

**Backend** (`backend/.env`)
```env
# Server
PORT=5001
NODE_ENV=development

# Database
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nba_stats_db
DB_USER=postgres
DB_PASSWORD=votre_mot_de_passe

# Security
SESSION_SECRET=votre_secret_aleatoire
JWT_SECRET=votre_secret_aleatoire

# Google OAuth2
GOOGLE_CLIENT_ID=votre_client_id
GOOGLE_CLIENT_SECRET=votre_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5001/auth/google/callback

# URLs
FRONTEND_URL=http://localhost:3000
NBA_API_BASE_URL=https://api.server.nbaapi.com
```

**Frontend** (`frontend/.env.local`)
```env
NEXT_PUBLIC_API_URL=http://localhost:5001
```

#### 3. Configurer Google OAuth2

1. Allez sur [Google Cloud Console](https://console.cloud.google.com)
2. Créez un nouveau projet
3. Activez "Google+ API"
4. Créez des identifiants OAuth2
5. Ajoutez `http://localhost:5001/auth/google/callback` dans les URLs autorisées
6. Copiez le Client ID et le Client Secret dans `.env`

### Lancement

```bash
# Terminal 1 - Backend
cd backend
npm run dev

# Terminal 2 - Frontend
cd frontend
npm run dev
```

Ouvrez http://localhost:3000 🎉

## 📁 Structure du projet

```
nba-stats-hub/
├── backend/                    # API Node.js + Express
│   ├── src/
│   │   ├── config/            # Configuration (DB, Passport)
│   │   ├── database/          # Schémas SQL
│   │   ├── middleware/        # Middlewares (auth)
│   │   ├── routes/            # Routes API
│   │   │   ├── auth.ts        # OAuth2 (Google)
│   │   │   ├── emailAuth.ts   # Email/password
│   │   │   ├── users.ts       # Profil & préférences
│   │   │   └── nba.ts         # Stats NBA
│   │   └── services/          # Services (NBA API)
│   └── package.json
│
├── frontend/                   # Next.js 15 + React 19
│   ├── src/
│   │   ├── app/               # Pages Next.js
│   │   │   ├── page.tsx                 # Home
│   │   │   ├── login/                   # Connexion
│   │   │   ├── register/                # Inscription
│   │   │   ├── profile/                 # Profil
│   │   │   ├── games/                   # Matchs
│   │   │   ├── players/                 # Joueurs
│   │   │   │   └── [playerId]/         # Fiche joueur
│   │   │   ├── stats/                   # Stats standard
│   │   │   ├── advanced-stats/          # Stats avancées
│   │   │   └── shot-charts/             # Shot charts
│   │   ├── components/        # Composants React
│   │   ├── contexts/          # Context (Auth)
│   │   └── lib/               # Utils & API client
│   └── package.json
│
├── README.md                   # Documentation
├── SETUP.md                    # Guide d'installation détaillé
└── MIGRATION_EMAIL_AUTH.md     # Guide de migration
```

## 🔒 Sécurité

- ✅ Mots de passe cryptés avec **bcrypt** (10 rounds)
- ✅ Sessions sécurisées avec **httpOnly cookies**
- ✅ Protection CSRF
- ✅ Variables sensibles dans `.env` (gitignored)
- ✅ Validation des entrées utilisateur
- ✅ Protection des routes (authentification requise)

## 📡 API Routes

### Authentification
- `GET /auth/google` - Connexion Google OAuth2
- `POST /auth/email/register` - Inscription email/password
- `POST /auth/email/login` - Connexion email/password
- `POST /auth/logout` - Déconnexion
- `GET /auth/me` - Utilisateur actuel

### Utilisateurs
- `GET /api/users/profile` - Profil complet
- `PUT /api/users/preferences` - Mise à jour préférences
- `POST /api/users/favorites/teams/:teamAbbr` - Ajouter équipe favorite
- `POST /api/users/favorites/players/:playerId` - Ajouter joueur favori

### NBA Stats
- `GET /api/nba/games` - Liste des matchs
- `GET /api/nba/games/today` - Matchs du jour
- `GET /api/nba/players/totals` - Stats des joueurs
- `GET /api/nba/players/advanced-stats` - Stats avancées
- `GET /api/nba/players/shot-chart` - Shot charts

## 🛠️ Technologies

### Frontend
- **Next.js 15** - Framework React avec App Router
- **React 19** - Bibliothèque UI
- **TypeScript** - Typage statique
- **Tailwind CSS** - Styles utilitaires
- **Lucide React** - Icônes
- **Axios** - Requêtes HTTP

### Backend
- **Node.js** - Runtime JavaScript
- **Express** - Framework web
- **TypeScript** - Typage statique
- **PostgreSQL** - Base de données relationnelle
- **Passport.js** - Authentification OAuth2
- **bcrypt** - Cryptage des mots de passe

### API Externe
- **NBA Stats API** - https://api.server.nbaapi.com

## 🎯 Pages protégées

**Publiques** (sans connexion)
- ✅ Accueil (`/`)
- ✅ Matchs (`/games`)

**Protégées** (connexion requise)
- 🔒 Joueurs (`/players`)
- 🔒 Statistiques (`/stats`)
- 🔒 Stats avancées (`/advanced-stats`)
- 🔒 Shot charts (`/shot-charts`)
- 🔒 Profil (`/profile`)

## 📝 Todo / Améliorations futures

- [ ] Vérification d'email
- [ ] Mot de passe oublié
- [ ] Authentification Facebook & Apple
- [ ] Visualisation graphique des shot charts (D3.js)
- [ ] Comparaison de joueurs
- [ ] Notifications en temps réel
- [ ] Mode PWA (offline)
- [ ] Export des données (PDF/CSV)
- [ ] Prédictions IA

## 📄 Licence

MIT

## 👨‍💻 Auteur

Créé avec ❤️ pour les fans de NBA

---

**API Source**: [NBA Stats API](https://api.server.nbaapi.com)
