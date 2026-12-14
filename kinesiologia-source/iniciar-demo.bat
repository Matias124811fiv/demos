@echo off
chcp 65001 >nul
title Kinesiologia Palermo - demo local
cd /d "%~dp0"

where node >nul 2>nul
if errorlevel 1 (
  echo.
  echo   [ERROR] No encuentro Node.js en este equipo.
  echo.
  echo   Instala la version LTS desde https://nodejs.org
  echo   Despues volve a ejecutar este archivo.
  echo.
  pause
  exit /b 1
)

if not exist "node_modules" (
  echo.
  echo   Instalando dependencias por primera vez ^(puede tardar un minuto^)...
  echo.
  call npm install
  if errorlevel 1 (
    echo.
    echo   [ERROR] Fallo "npm install". Revisa el mensaje de arriba.
    echo.
    pause
    exit /b 1
  )
)

echo.
echo   Levantando el sitio en http://localhost:5173
echo   Cuando termine de compilar se abre solo en el navegador.
echo.
echo   Para cortarlo: Ctrl + C  (o cerra esta ventana)
echo.
call npm run dev -- --port 5173 --open

echo.
echo   El servidor se detuvo.
pause
