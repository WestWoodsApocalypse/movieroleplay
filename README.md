# Movie Roleplay - Site Web Complet

Site web complet pour le serveur Movie Roleplay avec système de Patch-Notes et panneau d'administration.

## 📁 Structure du projet

```
movieroleplay/
├── index.html          # Page d'accueil principale
├── admin.html          # Panneau d'administration
├── styles.css          # Styles globaux
├── script.js           # JavaScript principal
├── admin.js            # JavaScript admin
├── config.json         # Configuration du site
├── logo.png            # Logo du serveur
└── README.md           # Ce fichier
```

## 🎨 Fonctionnalités

### Site Public
- ✅ Page d'accueil avec design basé sur votre logo
- ✅ Section Patch-Notes publique
- ✅ Section Fonctionnalités
- ✅ Section Rejoindre (Discord, Téléchargement, Guide)
- ✅ Design responsive (mobile, tablette, desktop)
- ✅ Animation d'étoiles en arrière-plan
- ✅ Navigation fluide avec smooth scrolling

### Panneau Admin
- ✅ Connexion via Discord (OAuth2 à configurer)
- ✅ Tableau de bord avec statistiques
- ✅ Gestion des Patch-Notes (Créer, Modifier, Supprimer)
- ✅ Intégration TXAdmin (iframe)
- ✅ Visualisation des logs
- ✅ Paramètres de configuration
- ✅ Catégories : Ajouts, Modifications, Retraits, Logs techniques

## 🚀 Déploiement sur Cloudflare Pages

### Étape 1 : Créer les comptes

1. **GitHub** (gratuit) : https://github.com/signup
2. **Cloudflare** (gratuit) : https://dash.cloudflare.com/sign-up

### Étape 2 : Créer le repository GitHub

1. Connectez-vous à GitHub
2. Cliquez sur **+** → **New repository**
3. Nom : `movieroleplay`
4. Uploadez tous les fichiers du dossier

### Étape 3 : Déployer sur Cloudflare Pages

1. Allez dans **Workers & Pages** → **Create application**
2. Sélectionnez **Pages** → **Connect to Git**
3. Choisissez votre repository `movieroleplay`
4. Configurez :
   - Project name: `movieroleplay`
   - Production branch: `main`
   - Framework preset: `None`
   - Build command: (vide)
   - Build output directory: (vide)
5. Cliquez sur **Save and Deploy**

### Étape 4 : Configurer le domaine

1. Une fois déployé, cliquez sur **Custom domains**
2. Ajoutez `movieroleplay.ca` (si acheté) ou utilisez l'URL gratuite
3. Suivez les instructions DNS de Cloudflare

## 🔧 Configuration du Backend (Discord & TXAdmin)

### Option 1 : Version Frontend Seule (Actuelle)

Le site fonctionne actuellement avec :
- Stockage local (localStorage) pour les patch-notes
- Simulation de connexion admin
- Intégration TXAdmin via iframe (URL configurable)

**Pour utiliser cette version :**
1. Déployez le site sur Cloudflare Pages
2. Allez sur `/admin.html`
3. Cliquez sur "Se connecter avec Discord" (simulé)
4. Configurez l'URL TXAdmin dans les paramètres

### Option 2 : Version Complète avec Backend (Recommandé)

Pour une vraie intégration Discord et TXAdmin, vous avez besoin d'un backend.

#### Configuration Discord OAuth2

1. **Créer une application Discord** :
   - Allez sur https://discord.com/developers/applications
   - Cliquez sur **New Application**
   - Nom : "Movie Roleplay Admin"
   - Cliquez sur **OAuth2** → **URL Generator**
   - Cochez : `identify`, `guilds`
   - Redirect URI : `https://movieroleplay.ca/admin/callback`
   - Copiez le **Client ID** et **Client Secret**

2. **Créer un bot Discord** (optionnel pour les annonces) :
   - Dans l'application, allez dans **Bot**
   - Cliquez sur **Add Bot**
   - Activez **Message Content Intent**
   - Copiez le **Bot Token**

3. **Mettre à jour config.json** :
```json
{
  "discord": {
    "clientId": "VOTRE_CLIENT_ID",
    "clientSecret": "VOTRE_CLIENT_SECRET",
    "botToken": "VOTRE_BOT_TOKEN",
    "redirectUri": "https://movieroleplay.ca/admin/callback",
    "guildId": "VOTRE_GUILD_ID",
    "adminRoleId": "VOTRE_ADMIN_ROLE_ID",
    "announcementChannelId": "VOTRE_CHANNEL_ID"
  }
}
```

#### Configuration TXAdmin

1. **Obtenir l'URL TXAdmin** :
   - Votre TXAdmin est accessible via `http://votre-ip:port`
   - Exemple : `http://192.168.1.100:40120`

2. **Activer l'API TXAdmin** (si disponible) :
   - Consultez la documentation TXAdmin pour l'API
   - Obtenez une API Key si nécessaire

3. **Mettre à jour config.json** :
```json
{
  "txadmin": {
    "url": "http://votre-ip:40120",
    "apiKey": "VOTRE_API_KEY",
    "port": 40120
  }
}
```

#### Backend Node.js (Exemple)

Pour une vraie intégration, vous aurez besoin d'un backend. Voici un exemple de structure :

```javascript
// server.js (Node.js + Express)
const express = require('express');
const passport = require('passport');
const DiscordStrategy = require('passport-discord').Strategy;

const app = express();

// Discord OAuth2
passport.use(new DiscordStrategy({
    clientID: process.env.DISCORD_CLIENT_ID,
    clientSecret: process.env.DISCORD_CLIENT_SECRET,
    callbackURL: process.env.DISCORD_REDIRECT_URI,
    scope: ['identify', 'guilds']
}, (accessToken, refreshToken, profile, done) => {
    // Vérifier si l'utilisateur est admin
    const isAdmin = profile.roles.includes(process.env.ADMIN_ROLE_ID);
    if (isAdmin) {
        return done(null, profile);
    }
    return done(null, false);
}));

// Routes pour les patch-notes
app.get('/api/patch-notes', async (req, res) => {
    // Récupérer les patch-notes depuis la base de données
});

app.post('/api/patch-notes', async (req, res) => {
    // Créer une nouvelle patch-note
    // Envoyer au bot Discord
});

app.listen(3000);
```

## 📝 Utilisation du Panneau Admin

### 1. Connexion
- Allez sur `https://votre-site.com/admin.html`
- Cliquez sur "Se connecter avec Discord"
- Autorisez l'application
- Vous serez redirigé vers le tableau de bord

### 2. Créer une Patch-Note
1. Cliquez sur l'onglet "Patch-Notes"
2. Cliquez sur "+ Nouvelle Patch-Note"
3. Remplissez les champs :
   - **Version** : ex: v1.2.3
   - **Type** : Mineure, Majeure, ou Hotfix
   - **Ajouts** : Une addition par ligne
   - **Modifications** : Une modification par ligne
   - **Retraits** : Un retrait par ligne
   - **Logs** : Logs techniques détaillés
4. Cliquez sur "Publier"

### 3. Configurer TXAdmin
1. Allez dans l'onglet "TXAdmin"
2. Entrez l'URL de votre TXAdmin
3. Cliquez sur "Connecter"
4. Le panneau TXAdmin s'affichera dans l'iframe

### 4. Voir les Logs
1. Allez dans l'onglet "Logs"
2. Filtrez par type (Info, Warning, Error)
3. Cliquez sur "Rafraîchir" pour mettre à jour

## 🤖 Intégration avec le Bot TXAdmin

### Préférence : Bot TXAdmin

Le bot TXAdmin peut être configuré pour envoyer automatiquement les patch-notes sur Discord.

**Configuration du bot TXAdmin :**
1. Dans TXAdmin, allez dans **Discord Bot**
2. Configurez le bot avec votre token
3. Activez les notifications de mise à jour
4. Le bot enverra automatiquement les annonces

**Alternative : Votre propre bot Discord**

Si vous préférez utiliser votre propre bot :
1. Créez un bot Discord avec discord.js
2. Configurez-le pour écouter les événements de votre site
3. Utilisez l'API de votre site pour publier les patch-notes

## 📊 Catégories des Patch-Notes

Chaque patch-note peut contenir :

- **📦 Ajouts** : Nouvelles fonctionnalités, contenus, scripts
- **🔧 Modifications** : Changements existants, optimisations
- **🗑️ Retraits** : Fonctionnalités supprimées, scripts retirés
- **📋 Logs Techniques** : Logs détaillés pour les développeurs

## 🔒 Sécurité

- ⚠️ **Ne jamais commiter** `config.json` avec vos vrais tokens
- Utilisez des variables d'environnement pour les secrets
- Protégez le panneau admin avec une authentification réelle
- Limitez l'accès aux rôles admin Discord uniquement

## 💰 Coûts

- **GitHub** : Gratuit
- **Cloudflare Pages** : Gratuit
- **Domaine movieroleplay.ca** : ~10-15 CAD/an (optionnel)
- **Backend** : Gratuit sur platforms comme Render, Railway, ou VPS payant

## 🎯 Prochaines étapes

1. ✅ Déployer le site sur Cloudflare Pages
2. ⚙️ Configurer Discord OAuth2 (optionnel)
3. ⚙️ Configurer l'intégration TXAdmin
4. ⚙️ Créer un backend pour l'authentification réelle
5. ⚙️ Connecter le bot Discord pour les annonces automatiques

## 🆘 Support

- Documentation Cloudflare Pages : https://developers.cloudflare.com/pages/
- Documentation Discord OAuth2 : https://discord.com/developers/docs/topics/oauth2
- Documentation TXAdmin : https://txadmin.readthedocs.io/

## 📝 Checklist de déploiement

- [ ] Créer compte GitHub
- [ ] Créer repository movieroleplay
- [ ] Uploader les fichiers
- [ ] Créer compte Cloudflare
- [ ] Déployer sur Cloudflare Pages
- [ ] Configurer le domaine
- [ ] Tester le site public
- [ ] Tester le panneau admin
- [ ] Configurer TXAdmin URL
- [ ] (Optionnel) Configurer Discord OAuth2
- [ ] (Optionnel) Configurer le bot Discord

---

**Note** : La version actuelle utilise localStorage pour le stockage. Pour une vraie production, configurez un backend avec une base de données et une authentification Discord réelle.
