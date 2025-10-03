# 🚀 Guide de configuration rapide

## Étape 1 : Base de données PostgreSQL

### Option A : Installation locale

```bash
# macOS (avec Homebrew)
brew install postgresql
brew services start postgresql

# Linux (Ubuntu/Debian)
sudo apt install postgresql postgresql-contrib
sudo systemctl start postgresql

# Créer la base de données
createdb nba_stats_db

# Exécuter le schéma
psql nba_stats_db < backend/src/database/schema.sql
```

### Option B : Docker

```bash
docker run --name nba-postgres \
  -e POSTGRES_DB=nba_stats_db \
  -e POSTGRES_USER=postgres \
  -e POSTGRES_PASSWORD=your_password \
  -p 5432:5432 \
  -d postgres:14

# Exécuter le schéma
docker exec -i nba-postgres psql -U postgres nba_stats_db < backend/src/database/schema.sql
```

### Option C : Service cloud (Supabase, Railway, etc.)

Créez une base PostgreSQL et notez les identifiants de connexion.

## Étape 2 : Configuration OAuth2

### Google OAuth2

1. Allez sur https://console.cloud.google.com
2. Créez un nouveau projet ou sélectionnez-en un existant
3. Allez dans "APIs & Services" > "Credentials"
4. Cliquez sur "Create Credentials" > "OAuth client ID"
5. Choisissez "Web application"
6. Ajoutez les URIs de redirection autorisées :
   - `http://localhost:5000/auth/google/callback` (développement)
   - `https://votre-domaine.com/auth/google/callback` (production)
7. Copiez le Client ID et le Client Secret

### Facebook OAuth2

1. Allez sur https://developers.facebook.com
2. Créez une nouvelle application
3. Ajoutez le produit "Facebook Login"
4. Dans les paramètres de Facebook Login, ajoutez les URIs de redirection :
   - `http://localhost:5000/auth/facebook/callback`
5. Copiez l'App ID et l'App Secret

### Apple Sign In (optionnel)

1. Allez sur https://developer.apple.com/account
2. Créez un nouvel identifiant
3. Configurez "Sign in with Apple"
4. Générez et téléchargez la clé privée

## Étape 3 : Configuration Backend

```bash
cd backend

# Copier le fichier d'environnement
cp .env.example .env

# Éditer le fichier .env
nano .env  # ou utilisez votre éditeur préféré
```

**Remplissez ces variables :**

```env
# Serveur
PORT=5000
NODE_ENV=development

# Base de données
DB_HOST=localhost
DB_PORT=5432
DB_NAME=nba_stats_db
DB_USER=postgres
DB_PASSWORD=votre_mot_de_passe

# Sécurité (générez des secrets forts)
SESSION_SECRET=votre_secret_session_aleatoire_tres_long
JWT_SECRET=votre_secret_jwt_aleatoire_tres_long

# Google OAuth2
GOOGLE_CLIENT_ID=votre_google_client_id.apps.googleusercontent.com
GOOGLE_CLIENT_SECRET=votre_google_client_secret
GOOGLE_CALLBACK_URL=http://localhost:5000/auth/google/callback

# Facebook OAuth2
FACEBOOK_APP_ID=votre_facebook_app_id
FACEBOOK_APP_SECRET=votre_facebook_app_secret
FACEBOOK_CALLBACK_URL=http://localhost:5000/auth/facebook/callback

# URLs
FRONTEND_URL=http://localhost:3000
NBA_API_BASE_URL=https://api.server.nbaapi.com
```

**Générer des secrets forts :**

```bash
# Générer un secret aléatoire
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

## Étape 4 : Configuration Frontend

```bash
cd frontend

# Copier le fichier d'environnement
cp .env.local.example .env.local

# Éditer le fichier
nano .env.local
```

**Contenu de `.env.local` :**

```env
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## Étape 5 : Installation des dépendances

```bash
# Backend
cd backend
npm install

# Frontend (dans un autre terminal)
cd frontend
npm install
```

## Étape 6 : Lancement de l'application

### Terminal 1 : Backend

```bash
cd backend
npm run dev
```

Vous devriez voir :
```
🚀 Server running on http://localhost:5000
📊 NBA Stats API Backend
🌍 Environment: development
✅ Connected to PostgreSQL database
```

### Terminal 2 : Frontend

```bash
cd frontend
npm run dev
```

Vous devriez voir :
```
▲ Next.js 15.x.x
- Local:        http://localhost:3000
- ready in X ms
```

## Étape 7 : Tester l'application

1. Ouvrez http://localhost:3000 dans votre navigateur
2. Testez la connexion OAuth2 via le bouton de connexion
3. Explorez les différentes pages (matchs, joueurs, stats)
4. Configurez vos favoris dans votre profil

## 🐛 Résolution des problèmes

### Erreur de connexion PostgreSQL

```bash
# Vérifiez que PostgreSQL est en cours d'exécution
psql -U postgres -d nba_stats_db

# Si échec, redémarrez le service
# macOS
brew services restart postgresql

# Linux
sudo systemctl restart postgresql
```

### Erreur OAuth2

- Vérifiez que les URIs de redirection sont corrects
- Vérifiez que les credentials sont bien copiés dans `.env`
- Vérifiez que l'application OAuth2 est activée

### Port déjà utilisé

```bash
# Trouver le processus utilisant le port 5000
lsof -i :5000

# Tuer le processus
kill -9 <PID>

# Ou changez le port dans .env
PORT=5001
```

### Erreur CORS

Assurez-vous que `FRONTEND_URL` dans le backend `.env` correspond à l'URL de votre frontend.

## 📚 Commandes utiles

```bash
# Backend
npm run dev      # Développement avec hot reload
npm run build    # Compiler TypeScript
npm start        # Lancer en production

# Frontend
npm run dev      # Développement avec hot reload
npm run build    # Build de production
npm start        # Lancer le build de production
npm run lint     # Vérifier le code
```

## 🚀 Prêt à démarrer !

Votre application NBA Stats Hub devrait maintenant fonctionner correctement. Profitez-en ! 🏀

Si vous rencontrez des problèmes, consultez le README.md ou ouvrez une issue.
