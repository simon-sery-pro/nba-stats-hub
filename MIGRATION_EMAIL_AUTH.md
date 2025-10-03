# Migration : Ajout de l'authentification Email/Password

## 📝 Ce qui a été ajouté

1. **Authentification par email/password** en plus de OAuth2
2. **Pages de connexion et inscription** avec formulaires
3. **Protection des routes** : seuls l'accueil et les matchs sont accessibles sans compte
4. **Cryptage des mots de passe** avec bcrypt

## 🗄️ Migration de la base de données

### Étape 1 : Appliquer la migration SQL

```bash
psql nba_stats_db < backend/src/database/migration_email_auth.sql
```

Cette migration va :
- Ajouter la colonne `password_hash` pour stocker les mots de passe cryptés
- Ajouter la colonne `auth_type` (`'email'` ou `'oauth'`)
- Rendre `oauth_provider` et `oauth_id` optionnels (pour les comptes email)
- Ajouter des colonnes pour la vérification d'email (préparé pour le futur)

### Vérifier que la migration a fonctionné

```bash
psql nba_stats_db -c "\d users"
```

Vous devriez voir les nouvelles colonnes :
- `password_hash`
- `auth_type`
- `email_verified`
- `verification_token`

## 🚀 Redémarrage des serveurs

### Backend

Le backend devrait redémarrer automatiquement avec nodemon. Sinon :

```bash
cd backend
npm run dev
```

### Frontend

Redémarrez le frontend pour charger les nouvelles pages :

```bash
cd frontend
# Ctrl+C puis
npm run dev
```

## ✅ Tester le système

### 1. Créer un compte avec email

1. Allez sur http://localhost:3000
2. Cliquez sur "Inscription"
3. Remplissez le formulaire :
   - Nom : Test User
   - Email : test@example.com
   - Mot de passe : password123
4. Cliquez sur "Créer mon compte"
5. Vous devriez être connecté et redirigé vers l'accueil

### 2. Se déconnecter et se reconnecter

1. Cliquez sur "Déconnexion"
2. Cliquez sur "Connexion"
3. Entrez vos identifiants
4. Vérifiez que vous êtes connecté

### 3. Tester la protection des routes

**Sans être connecté :**
- ✅ Accueil (`/`) : Accessible
- ✅ Matchs (`/games`) : Accessible
- ❌ Joueurs (`/players`) : Redirige vers la page de connexion
- ❌ Stats (`/stats`) : Redirige vers la page de connexion
- ❌ Stats avancées (`/advanced-stats`) : Redirige vers la page de connexion
- ❌ Shot charts (`/shot-charts`) : Redirige vers la page de connexion
- ❌ Profil (`/profile`) : Redirige vers l'accueil

**Connecté :**
- ✅ Toutes les pages sont accessibles

### 4. Tester OAuth2 Google (optionnel)

1. Déconnectez-vous
2. Sur la page de connexion, cliquez sur "Se connecter avec Google"
3. Autorisez l'application
4. Vous devriez être connecté

## 🔐 Sécurité

- ✅ Les mots de passe sont cryptés avec bcrypt (10 rounds de hashing)
- ✅ Les mots de passe doivent faire minimum 8 caractères
- ✅ Les sessions sont sécurisées avec httpOnly cookies
- ✅ Les emails sont stockés en minuscules pour éviter les doublons

## 📊 Routes API ajoutées

### Inscription
```
POST /auth/email/register
Body: { "name": "John Doe", "email": "john@example.com", "password": "password123" }
Response: { "user": {...}, "message": "Inscription réussie" }
```

### Connexion
```
POST /auth/email/login
Body: { "email": "john@example.com", "password": "password123" }
Response: { "user": {...}, "message": "Connexion réussie" }
```

## 🎨 Pages ajoutées

- `/login` - Page de connexion avec formulaire et bouton Google
- `/register` - Page d'inscription avec formulaire et bouton Google

## 🔧 Composants ajoutés

- `AuthContext` - Gère l'état d'authentification global
- `ProtectedRoute` - Wrapper pour protéger les pages

## 📝 Prochaines étapes (optionnel)

- [ ] Ajouter la vérification d'email
- [ ] Ajouter "Mot de passe oublié"
- [ ] Ajouter Facebook et Apple OAuth
- [ ] Permettre aux utilisateurs de changer leur mot de passe
- [ ] Ajouter un système de rôles (admin, user)

## ❓ Problèmes courants

### Erreur : "Column already exists"

La migration a déjà été appliquée. Vous pouvez l'ignorer.

### Erreur : "Email déjà utilisé"

Un compte existe déjà avec cet email (probablement via OAuth2). Utilisez un autre email ou connectez-vous avec Google.

### Erreur de connexion : "Email ou mot de passe incorrect"

Vérifiez que :
1. L'email est correct
2. Le compte a été créé avec email/password (pas OAuth2)
3. Le mot de passe est correct

---

✅ **Migration terminée !** Votre application supporte maintenant l'authentification email/password ET OAuth2 Google.
