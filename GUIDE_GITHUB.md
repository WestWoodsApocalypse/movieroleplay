# Guide Déploiement GitHub - Movie Roleplay

## 📋 Étape 1 : Créer un compte GitHub

1. **Allez sur GitHub** : https://github.com/signup
2. **Remplissez le formulaire** :
   - **Email** : Votre adresse email
   - **Password** : Un mot de passe sécurisé
   - **Username** : Choisissez un nom d'utilisateur (ex: movieroleplay-admin)
3. **Cliquez sur "Continue"**
4. **Vérifiez votre email** :
   - Ouvrez votre boîte mail
   - Cliquez sur le lien de vérification de GitHub
5. **Personnalisez votre profil** (optionnel) :
   - Vous pouvez skipper cette étape pour l'instant
6. **Connectez-vous** à votre nouveau compte

---

## 📦 Étape 2 : Créer un nouveau repository

1. Une fois connecté, cliquez sur le **+** en haut à droite de la page
2. Sélectionnez **"New repository"**
3. Remplissez les informations :
   - **Repository name** : `movieroleplay` (exactement ce nom)
   - **Description** : `Site web pour le serveur Movie Roleplay FiveM`
   - **Public/Private** : 
     - **Public** (recommandé) - Le code sera visible par tous
     - **Private** - Seul vous pourrez voir le code
   - **NE COCHEZ PAS** "Add a README file"
   - **NE COCHEZ PAS** "Add .gitignore"
   - **NE COCHEZ PAS** "Choose a license"
4. Cliquez sur le bouton vert **"Create repository"**

---

## 📤 Étape 3 : Uploader les fichiers (Méthode Simple - Interface Web)

C'est la méthode la plus simple et ne nécessite pas d'installer Git.

1. Sur la page de votre nouveau repository, vous verrez un message :
   ```
   ...or upload an existing file
   ```
2. Cliquez sur le lien **"uploading an existing file"** en bleu

3. **Ouvrez votre dossier movieroleplay** :
   - Allez dans `C:\Users\MOONTTV\Desktop\MYPOTEGAME\movieroleplay`
   - Sélectionnez TOUS les fichiers suivants :
     - ✅ index.html
     - ✅ admin.html
     - ✅ styles.css
     - ✅ script.js
     - ✅ admin.js
     - ✅ logo.png
     - ✅ README.md
     - ✅ .gitignore
   - **NE UPLOADEZ PAS** config.json (contient des secrets)

4. **Glissez-déposez** les fichiers dans la zone de upload sur GitHub

5. **Dans la section "Commit changes"** :
   - Dans la boîte "Add files via upload", tapez ou sélectionnez :
     ```
     Initial commit - Movie Roleplay website
     ```
   - Assurez-vous que "Commit directly to the main branch" est sélectionné

6. Cliquez sur le bouton vert **"Commit changes"**

7. **Attendez** que les fichiers soient uploadés (quelques secondes)

8. **Vérifiez** que tous les fichiers sont bien présents dans votre repository

---

## ✅ Étape 4 : Vérifier le déploiement

1. Sur la page de votre repository, vous devriez voir tous vos fichiers
2. Cliquez sur `index.html` pour voir le contenu
3. Le fichier README.md devrait s'afficher automatiquement en bas de la page

---

## 🔄 Étape 5 : (Optionnel) Si vous voulez modifier des fichiers plus tard

Pour modifier des fichiers après le premier upload :

1. **Ouvrir un fichier** : Cliquez sur le fichier que vous voulez modifier
2. **Modifier** : Cliquez sur le crayon ✏️ en haut à droite
3. **Faire vos changements** dans l'éditeur
4. **Commit changes** :
   - Tapez une description des changements
   - Cliquez sur "Commit changes"

---

## 📋 Checklist

- [ ] Compte GitHub créé
- [ ] Repository movieroleplay créé
- [ ] Tous les fichiers uploadés (sauf config.json)
- [ ] Vérification que les fichiers sont présents

---

## 🎯 Prochaine étape

Une fois les fichiers sur GitHub, vous pouvez :

1. **Déployer sur Cloudflare Pages** (voir GUIDE_CLOUDFLARE.md)
2. **Partager le lien** avec votre équipe
3. **Continuer à modifier** les fichiers directement sur GitHub

---

## 💡 Astuces

- **README.md** s'affichera automatiquement sur la page du repository
- **logo.png** doit être l'image de votre logo astronaute/lune
- **.gitignore** empêchera le commit de fichiers indésirables
- **config.json** ne doit JAMAIS être commité (contient des secrets)

---

## 🆘 Problèmes courants

### "File too large"
- Si logo.png est trop lourd (>25MB), compressez-le avant upload

### "Upload failed"
- Vérifiez votre connexion internet
- Réessayez en uploadant les fichiers un par un

### "Repository name already exists"
- Choisissez un autre nom (ex: movieroleplay-website)
- OU ajoutez votre username (ex: votreusername-movieroleplay)

---

## 📞 Besoin d'aide ?

Si vous rencontrez des problèmes :
1. Vérifiez que vous êtes bien connecté à GitHub
2. Assurez-vous d'avoir sélectionné tous les fichiers nécessaires
3. Réessayez le processus

Une fois les fichiers sur GitHub, passez à l'étape suivante : **Déploiement sur Cloudflare Pages**
