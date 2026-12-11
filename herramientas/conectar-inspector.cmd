@echo off
rem Conecta el canal de YouTube El Inspector Billete (cuenta inspector, D-37). Lo corre Santiago, con doble clic.
rem Usa la app de Google que ya tiene El Plano del Golpe (cuenta robos): no hay que pegar ninguna clave.
title Conectar El Inspector Billete
set LEGION_ESPACIO=raiz
set LEGION_CLIENT_KEY=
set LEGION_CLIENT_SECRET=
cd /d "%~dp0.."
echo.
echo  Se va a abrir el navegador. Elige el canal EL INSPECTOR BILLETE y acepta todos los permisos.
echo.
powershell -NoProfile -ExecutionPolicy Bypass -File "legion\03-publicador\publicar.ps1" autorizar -Plataforma youtube -Cuenta inspector -ClienteDe robos
echo.
pause
