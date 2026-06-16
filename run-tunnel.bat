@echo off
title BJCC — ngrok Tunnel (ANY Network)
color 0A
echo.
echo  =====================================================
echo   BJCC BACKEND TUNNEL — Works on ANY WiFi/Network!
echo  =====================================================
echo.
echo  Your permanent public URL:
echo  https://marxism-sulfite-remedial.ngrok-free.dev
echo.
echo  Keep this window OPEN while using the app.
echo  The mobile app is already configured to use this URL.
echo.
echo  Press Ctrl+C to stop the tunnel.
echo  =====================================================
echo.

set NGROK_PATH=%LOCALAPPDATA%\Microsoft\WinGet\Packages\Ngrok.Ngrok_Microsoft.Winget.Source_8wekyb3d8bbwe\ngrok.exe

"%NGROK_PATH%" http 8010 --url=marxism-sulfite-remedial.ngrok-free.dev

pause
