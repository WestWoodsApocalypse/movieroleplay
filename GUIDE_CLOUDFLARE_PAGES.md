# Guide Déploiement Cloudflare Pages - Movie Roleplay

## 📋 Étape 1 : Créer un compte Cloudflare (Gratuit)

1. **Allez sur Cloudflare** : https://dash.cloudflare.com/sign-up
2. **Remplissez le formulaire** :
   - **Email** : Votre adresse email
   - **Password** : Un mot de passe sécurisé
3. **Cliquez sur "Create Account"**
4. **Vérifiez votre email** :
   - Ouvrez votre boîte mail
   - Cliquez sur le lien de vérification
5. **Connectez-vous** à votre nouveau compte

---

## 🚀 Étape 2 : Déployer sur Cloudflare Pages

### Méthode 1 : Via GitHub (Recommandé - Automatique)

1. **Connectez-vous** à Cloudflare : https://dash.cloudflare.com
2. Dans le menu de gauche, cliquez sur **"Workers & Pages"**
3. Cliquez sur le bouton **"Create application"**
4. Sélectionnez **"Pages"**
5. Cliquez sur **"Connect to Git"**
6. **Autorisez Cloudflare** à accéder à votre compte GitHub (si demandé)
7. **Sélectionnez votre repository** : `WestWoodsApocalypse/movieroleplay`
8. **Configurez les paramètres** :
   - **Project name** : `movieroleplay`
   - **Production branch** : `main`
   - **Framework preset** : `None` (c'est du HTML statique)
   - **Build command** : Laissez vide
   - **Build output directory** : Laissez vide (racine du projet)
9. Cliquez sur **"Save and Deploy"**

**Cloudflare va automatiquement** :
- Récupérer vos fichiers depuis GitHub
- Construire le site
- Le déployer en ligne
- Vous donner une URL gratuite

### Méthode 2 : Upload Direct (Alternative)

Si la méthode GitHub ne fonctionne pas :

1. Dans **Workers & Pages**, cliquez sur **"Create application"**
2. Sélectionnez **"Pages"**
3. Cliquez sur **"Upload assets"**
4. **Glissez-déposez** tous les fichiers du dossier movieroleplay :
   - index.html
   - admin.html
   - styles.css
   - script.js
   - admin.js
   - logo.png
   - README.md
5. Nommez le projet : `movieroleplay`
6. Cliquez sur **"Deploy site"**

---

## 🌐 Étape 3 : Obtenir l'URL du site

Une fois le déploiement terminé (quelques minutes) :

1. Cloudflare vous donnera une URL comme :
   - `https://movieroleplay.pages.dev`
   - OU `https://movieroleplay-westwoodsapocalypse.pages.dev`

2. **Cliquez sur l'URL** pour voir votre site en ligne !

3. **Testez** :
   - Page d'accueil
   - Page admin (admin.html)
   - Navigation
   - Design responsive

---

## 🎨 Étape 4 : Configurer un domaine personnalisé (Optionnel)

### Option A : Utiliser le domaine gratuit Cloudflare

L'URL gratuite (ex: movieroleplay.pages.dev) est **100% gratuite** et fonctionne parfaitement.

### Option B : Utiliser movieroleplay.ca (Payant)

1. **Acheter le domaine** :
   - Allez sur https://www.cloudflare.com/products/registrar/
   - Recherchez "movieroleplay.ca"
   - Prix : ~10-15 CAD/an
   - Achetez via Cloudflare (plus simple)

2. **Configurer le domaine** :
   - Dans votre projet Cloudflare Pages
   - Cliquez sur l'onglet **"Custom domains"**
   - Cliquez sur **"Set up a custom domain"**
   - Entrez : `movieroleplay.ca`
   - Cliquez sur **"Activate domain"**

3. **Ajouter www** (optionnel) :
   - Cliquez encore sur **"Set up a custom domain"**
   - Entrez : `www.movieroleplay.ca`
   - Cliquez sur **"Activate domain"**

Cloudflare configurera automatiquement les DNS !

---

## 🔄 Étape 5 : Mises à jour automatiques

Avec la méthode GitHub, les mises à jour sont automatiques :

1. **Modifiez les fichiers** localement
2. **Push sur GitHub** :
   ```powershell
   cd C:\Users\MOONTTV\Desktop\MYPOTEGAME\movieroleplay
   git add .
   git commit -m "Description du changement"
   git push
   ```
3. **Cloudflare détecte** automatiquement le changement
4. **Redéploie** automatiquement le site

---

## 📊 Étape 6 : Vérifier le déploiement

1. **Ouvrez votre site** avec l'URL Cloudflare
2. **Vérifiez** :
   - ✅ Page d'accueil s'affiche
   - ✅ Logo est visible
   - ✅ Design (couleurs bleu/rose)
   - ✅ Animation d'étoiles
   - ✅ Navigation fonctionne
   - ✅ Page admin accessible (/admin.html)

3. **Testez sur mobile** :
   - Ouvrez sur votre téléphone
   - Vérifiez le design responsive

---

## ⚙️ Étape 7 : Configurer Discord & TXAdmin (Après déploiement)

Une fois le site en ligne :

1. **Allez sur** `https://votre-site.pages.dev/admin.html`
2. **Connectez-vous** (simulation pour l'instant)
3. **Configurez** :
   - URL TXAdmin dans les paramètres
   - Discord Bot Token (optionnel)
   - Channel ID pour les annonces

---

## 💰 Coûts

- **Cloudflare Pages** : **100% GRATUIT**
- **Domaine gratuit** : movieroleplay.pages.dev (GRATUIT)
- **Domaine movieroleplay.ca** : ~10-15 CAD/an (optionnel)
- **GitHub** : GRATUIT

---

## 📋 Checklist

- [ ] Compte Cloudflare créé
- [ ] Projet Cloudflare Pages créé
- [ ] GitHub connecté (méthode 1) OU fichiers uploadés (méthode 2)
- [ ] Site déployé avec succès
- [ ] URL Cloudflare obtenue
- [ ] Site testé et fonctionnel
- [ ] (Optionnel) Domaine personnalisé configuré

---

## 🎯 Résumé rapide

1. Créez un compte Cloudflare
2. Allez dans Workers & Pages → Create application
3. Connectez GitHub ou uploadez les fichiers
4. Attendez le déploiement (2-5 minutes)
5. Cliquez sur l'URL pour voir votre site !

---

## 🆘 Problèmes courants

### "Repository not found"
- Vérifiez que le repository GitHub est public
- Vérifiez que vous avez autorisé Cloudflare sur GitHub

### "Build failed"
- Pour un site HTML statique, utilisez "None" comme framework preset
- Laissez build command et output directory vides

### "Deployment taking too long"
- Le premier déploiement peut prendre 5-10 minutes
- Soyez patient et rafraîchissez la page

---

## 📞 Besoin d'aide ?

- Documentation Cloudflare Pages : https://developers.cloudflare.com/pages/
- Support Cloudflare : https://support.cloudflare.com/

---

## 🚀 Une fois terminé

Votre site sera accessible en ligne 24/7 gratuitement !

URL : https://movieroleplay.pages.dev (ou votre domaine personnalisé)
