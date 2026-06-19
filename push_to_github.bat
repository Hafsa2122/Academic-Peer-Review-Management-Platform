@echo off
echo ========================================================
echo Pushing Academic Peer Review Management Platform to GitHub
echo ========================================================
echo.

git rm -r --cached node_modules
git add .
git commit -m "Finalizing Premium Academic Peer Review Platform frontend UI"
git branch -M main
git remote set-url origin https://github.com/Hafsa2122/Academic-Peer-Review-Management-Platform.git
if %errorlevel% neq 0 git remote add origin https://github.com/Hafsa2122/Academic-Peer-Review-Management-Platform.git
git push -u origin main

echo.
echo ========================================================
echo Done! Please check GitHub to see if your code is there.
echo ========================================================
pause
