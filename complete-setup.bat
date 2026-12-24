@echo off
echo ============================================
echo CONFIGURATION COMPLETE - MOVIEROLEPLAY
echo ============================================
echo.
echo ETAPE 1: Ajout de Git au PATH
echo.
setx PATH "%PATH%;C:\Program Files\Git\bin" /M
echo Git ajoute au PATH!
echo.
echo ETAPE 2: Connexion a GitHub CLI
echo.
echo Un navigateur va s'ouvrir. Connectez-vous a GitHub.
echo.
pause
"C:\Program Files\GitHub CLI\gh.exe" auth login
echo.
echo ============================================
echo CONNECTION EFFECTUEE!
echo ============================================
echo.
echo ETAPE 3: Creation du repository
echo.
cd /d C:\Users\MOONTTV\Desktop\MYPOTEGAME\movieroleplay
"C:\Program Files\GitHub CLI\gh.exe" repo create movieroleplay --public --source=. --remote=origin --push
echo.
echo ============================================
echo TERMINE! Le site est sur GitHub!
echo ============================================
echo.
pause
