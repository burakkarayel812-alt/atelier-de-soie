@echo off
chcp 65001 >nul
cd /d "%~dp0"

echo ============================================
echo   Atelier de Soie - GitHub Pages Yayinla
echo ============================================
echo.

git add -A
git diff --cached --quiet
if %errorlevel%==0 (
    echo Degisiklik yok, yayinlanacak bir sey bulunmuyor.
    pause
    exit /b 0
)

set /p MESAJ="Commit mesaji (bos birakirsan varsayilan kullanilir): "
if "%MESAJ%"=="" set MESAJ=Site guncellemesi

git commit -m "%MESAJ%"
if errorlevel 1 (
    echo Commit basarisiz oldu.
    pause
    exit /b 1
)

git push
if errorlevel 1 (
    echo Push basarisiz oldu.
    pause
    exit /b 1
)

echo.
echo Yayina gonderildi. Birkac dakika icinde guncellenir:
echo https://burakkarayel812-alt.github.io/atelier-de-soie/
pause
