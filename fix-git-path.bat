@echo off
echo ============================================
echo Ajout de Git au PATH systeme
echo ============================================
echo.
echo Ce script doit etre execute en tant qu'ADMINISTRATEUR
echo.
setx PATH "%PATH%;C:\Program Files\Git\bin" /M
echo.
echo Git a ete ajoute au PATH systeme!
echo.
echo IMPORTANT: Fermez cette fenetre et ROUVREZ une nouvelle
echo fenetre PowerShell pour que les changements prennent effet.
echo.
pause
