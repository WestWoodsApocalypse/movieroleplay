@echo off
echo Configuration de Git...
git config --global user.name "Movie Roleplay Admin"
git config --global user.email "admin@movieroleplay.ca"
echo Git configure avec succes!
echo.
echo Initialisation du repository...
cd /d C:\Users\MOONTTV\Desktop\MYPOTEGAME\movieroleplay
git init
echo Repository initialise!
echo.
echo Ajout des fichiers...
git add index.html admin.html styles.css script.js admin.js logo.png README.md .gitignore
echo Fichiers ajoutes!
echo.
echo Commit...
git commit -m "Initial commit - Movie Roleplay website"
echo Commit effectue!
echo.
echo Renommage de la branche...
git branch -M main
echo Branche renommee en main!
echo.
echo ============================================
echo Etape 1 complete! Les fichiers sont prets.
echo ============================================
echo.
echo PROCHAINE ETAPE:
echo 1. Allez sur https://github.com et creez un repository nomme "movieroleplay"
echo 2. Copiez l'URL du repository (ex: https://github.com/VOTRE_USERNAME/movieroleplay.git)
echo 3. Revenez ici et je vous aiderai pour le push
echo.
pause
