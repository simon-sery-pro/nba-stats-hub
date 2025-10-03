# 🚀 Guide pour pousser sur GitHub

## ✅ Préparation terminée

Ton projet est prêt à être poussé sur GitHub ! Voici ce qui a été fait :

- ✅ `.gitignore` configuré (fichiers sensibles exclus)
- ✅ `.gitattributes` configuré (normalisation des fins de ligne)
- ✅ Premier commit créé
- ✅ 55 fichiers prêts à être poussés
- ✅ **Aucun fichier sensible** détecté (.env, node_modules, etc.)

## 📋 Étapes pour pousser sur GitHub

### 1. Créer un repository sur GitHub

1. Va sur https://github.com/new
2. Nom du repository : `nba-stats-hub` (ou autre)
3. **NE PAS** initialiser avec README, .gitignore ou licence (déjà fait localement)
4. Clique sur "Create repository"

### 2. Connecter ton repository local

Copie l'URL de ton nouveau repository GitHub, puis :

```bash
# Remplace USERNAME et REPO_NAME par tes valeurs
git remote add origin https://github.com/USERNAME/REPO_NAME.git

# Ou avec SSH si configuré
git remote add origin git@github.com:USERNAME/REPO_NAME.git
```

### 3. Pousser le code

```bash
# Pousser la branche main
git push -u origin main
```

### 4. Optionnel : Ajouter le README GitHub

Si tu veux utiliser le README optimisé pour GitHub :

```bash
# Remplacer le README actuel
mv README.md README.local.md
mv README.github.md README.md

# Commit et push
git add .
git commit -m "docs: Update README for GitHub"
git push
```

## 🔐 Fichiers exclus (ne seront PAS poussés)

- ❌ `backend/.env` - Variables d'environnement (secrets)
- ❌ `frontend/.env.local` - Configuration locale
- ❌ `node_modules/` - Dépendances (30k+ fichiers)
- ❌ `.next/` - Build Next.js
- ❌ `dist/` - Build backend
- ❌ Logs, cache, fichiers temporaires
- ❌ `.claude/` - Fichiers Claude Code

## ✅ Fichiers inclus (seront poussés)

- ✅ Code source (TypeScript/JavaScript)
- ✅ Configuration (package.json, tsconfig.json, etc.)
- ✅ Schémas SQL
- ✅ Documentation (README, SETUP, etc.)
- ✅ `.env.example` (template sans secrets)
- ✅ `.gitignore` et `.gitattributes`

## 🎯 Après le push

1. **Ajoute des secrets GitHub** pour le déploiement :
   - Settings > Secrets and variables > Actions
   - Ajoute : DB_PASSWORD, SESSION_SECRET, JWT_SECRET, GOOGLE_CLIENT_SECRET

2. **Configure GitHub Pages** (optionnel)
   - Pour la documentation Markdown

3. **Ajoute des badges** au README :
   ```markdown
   ![Build](https://img.shields.io/github/workflow/status/USERNAME/REPO_NAME/CI)
   ![License](https://img.shields.io/github/license/USERNAME/REPO_NAME)
   ```

4. **Active les GitHub Discussions** :
   - Settings > Features > Discussions

## 📊 Statistiques du projet

- **55 fichiers** à pousser
- **4,819 lignes** de code
- **2 applications** (frontend + backend)
- **15 pages** Next.js
- **8 routes API**
- **3 fichiers** de documentation

## 🔒 Sécurité - Checklist finale

Avant de pousser, vérifie une dernière fois :

```bash
# Vérifier qu'aucun fichier .env n'est tracké
git ls-files | grep "\.env$"
# Résultat attendu : RIEN (vide)

# Vérifier les fichiers trackés
git ls-files | grep -E "node_modules|dist|\.log"
# Résultat attendu : RIEN (vide)

# Voir tous les fichiers qui seront poussés
git ls-files
```

Si ces commandes ne retournent rien de suspect, tu es prêt ! 🚀

## ❓ Questions fréquentes

**Q: Dois-je créer une branche ?**
R: Non, tu peux pousser directement sur `main` pour le premier commit.

**Q: Et si j'ai oublié quelque chose ?**
R: Pas de panique ! Tu peux toujours faire un nouveau commit :
```bash
git add fichier_oublie.ts
git commit -m "feat: Add forgotten file"
git push
```

**Q: Comment supprimer un fichier sensible accidentellement poussé ?**
R: Utilise BFG Repo-Cleaner ou `git filter-branch`, mais c'est compliqué.
Mieux vaut **vérifier avant de pousser** !

**Q: Le fichier .env.example sera visible ?**
R: Oui, c'est normal ! C'est un template SANS secrets pour guider les utilisateurs.

---

## 🎉 Prêt à pousser !

Tout est configuré et sécurisé. Tu peux maintenant pousser ton code en toute confiance !

```bash
git remote add origin https://github.com/TON_USERNAME/TON_REPO.git
git push -u origin main
```

Bonne chance ! 🚀
