@echo off
echo ============================================
echo Connexion a GitHub CLI
echo ============================================
echo.
echo Un navigateur va s'ouvrir.
echo Connectez-vous a votre compte GitHub.
echo.
echo Appuyez sur une touche pour continuer...
pause > nul
echo.
echo Lancement de la connexion...
"C:\Program Files\GitHub CLI\gh.exe" auth login
echo.
echo ============================================
echo Une fois connecte, revenez ici et je pourrai
echo creer le repository automatiquement!
echo ============================================
echo.
pause
