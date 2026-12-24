# Guide Installation Git & Déploiement GitHub - Movie Roleplay

## 📥 Étape 1 : Installer Git sur Windows

### Méthode 1 : Via le site officiel (Recommandé)

1. **Télécharger Git** :
   - Allez sur https://git-scm.com/download/win
   - Le téléchargement démarrera automatiquement
   - Enregistrez le fichier (ex: Git-2.x.x.x-64-bit.exe)

2. **Installer Git** :
   - Double-cliquez sur le fichier téléchargé
   - Cliquez sur "Next" à chaque étape
   - **Paramètres recommandés** (conservez les valeurs par défaut) :
     - "Next" (Select Components)
     - "Next" (Choosing the default editor)
     - "Next" (Adjusting the name of the initial branch)
     - "Next" (Adjusting PATH environment)
     - "Next" (Choosing HTTPS transport)
     - "Next" (Configuring the line ending)
     - "Next" (Configuring terminal)
     - "Next" (Choose default behavior)
     - "Install" (Installation)
   - Attendez que l'installation se termine
   - Cliquez sur "Finish"

3. **Vérifier l'installation** :
   - Ouvrez PowerShell ou Command Prompt
   - Tapez : `git --version`
   - Vous devriez voir : `git version 2.x.x.x`

### Méthode 2 : Via Chocolatey (Si vous l'avez déjà)

Si vous avez Chocolatey installé :

```powershell
choco install git
```

---

## ⚙️ Étape 2 : Configurer Git

Ouvrez PowerShell et exécutez ces commandes (remplacez avec vos infos) :

```powershell
git config --global user.name "Votre Nom"
git config --global user.email "votre@email.com"
```

Exemple :
```powershell
git config --global user.name "Movie Roleplay Admin"
git config --global user.email "admin@movieroleplay.ca"
```

---

## 📦 Étape 3 : Créer le repository sur GitHub

1. **Connectez-vous** à GitHub : https://github.com
2. Cliquez sur le **+** en haut à droite
3. Sélectionnez **"New repository"**
4. Remplissez :
   - **Repository name** : `movieroleplay`
   - **Description** : `Site web pour le serveur Movie Roleplay FiveM`
   - **Public/Private** : Public (recommandé)
   - **NE COCHEZ PAS** "Add a README file"
   - **NE COCHEZ PAS** "Add .gitignore"
   - **NE COCHEZ PAS** "Choose a license"
5. Cliquez sur **"Create repository"**

6. **Copiez l'URL du repository** :
   - Sur la page suivante, vous verrez une section "Quick setup"
   - Copiez l'URL HTTPS (ex: `https://github.com/VOTRE_USERNAME/movieroleplay.git`)

---

## 🚀 Étape 4 : Initialiser Git et Uploader les fichiers

Ouvrez PowerShell et naviguez vers votre dossier :

```powershell
cd C:\Users\MOONTTV\Desktop\MYPOTEGAME\movieroleplay
```

Puis exécutez ces commandes une par une :

### 1. Initialiser Git
```powershell
git init
```

### 2. Ajouter tous les fichiers (sauf config.json)
```powershell
git add index.html admin.html styles.css script.js admin.js logo.png README.md .gitignore
```

### 3. Vérifier ce qui sera ajouté
```powershell
git status
```
Vous devriez voir tous les fichiers listés en vert.

### 4. Faire le premier commit
```powershell
git commit -m "Initial commit - Movie Roleplay website"
```

### 5. Renommer la branche en main
```powershell
git branch -M main
```

### 6. Ajouter le repository distant (remplacez l'URL)
```powershell
git remote add origin https://github.com/VOTRE_USERNAME/movieroleplay.git
```
⚠️ **Important** : Remplacez `VOTRE_USERNAME` par votre vrai username GitHub

### 7. Push les fichiers sur GitHub
```powershell
git push -u origin main
```

Si c'est la première fois, GitHub vous demandera de vous connecter :
- Entrez votre email GitHub
- Entrez votre mot de passe GitHub
- OU utilisez un Personal Access Token (plus sécurisé)

---

## ✅ Étape 5 : Vérifier sur GitHub

1. Allez sur votre repository GitHub
2. Vous devriez voir tous vos fichiers
3. Le fichier README.md s'affichera automatiquement

---

## 🔐 Alternative : Utiliser un Personal Access Token (Plus sécurisé)

Si GitHub bloque le mot de passe :

1. Allez sur GitHub → Settings → Developer settings → Personal access tokens → Tokens (classic)
2. Cliquez sur "Generate new token" → "Generate new token (classic)"
3. Donnez un nom (ex: "Movie Roleplay")
4. Cochez "repo" (et "workflow" si nécessaire)
5. Cliquez sur "Generate token"
6. **COPIEZ LE TOKEN** (il ne sera affiché qu'une seule fois !)
7. Utilisez ce token à la place de votre mot de passe lors du git push

---

## 🔄 Commandes utiles pour plus tard

### Voir le statut
```powershell
git status
```

### Voir les commits
```powershell
git log
```

### Modifier un fichier et le push
```powershell
git add nom-du-fichier
git commit -m "Description du changement"
git push
```

### Modifier tous les fichiers et les push
```powershell
git add .
git commit -m "Description du changement"
git push
```

---

## 📋 Checklist

- [ ] Git installé
- [ ] Git configuré (user.name et user.email)
- [ ] Repository GitHub créé
- [ ] Git initialisé dans le dossier movieroleplay
- [ ] Fichiers ajoutés (git add)
- [ ] Commit effectué
- [ ] Branche renommée en main
- [ ] Remote ajouté
- [ ] Push effectué sur GitHub

---

## 🆘 Problèmes courants

### "git is not recognized"
- Git n'est pas installé ou pas dans le PATH
- Réinstallez Git et redémarrez PowerShell

### "fatal: remote origin already exists"
```powershell
git remote remove origin
git remote add origin https://github.com/VOTRE_USERNAME/movieroleplay.git
```

### "Authentication failed"
- Utilisez un Personal Access Token au lieu du mot de passe
- Vérifiez que vous utilisez la bonne URL

### "Nothing to commit"
- Les fichiers sont déjà commités
- Utilisez `git status` pour voir

---

## 🎯 Prochaine étape

Une fois les fichiers sur GitHub, passez au déploiement sur Cloudflare Pages !

Voir GUIDE_CLOUDFLARE.md pour les instructions.
