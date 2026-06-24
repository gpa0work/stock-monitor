@echo off
echo 啟動盯盤 App...

start "API Server" powershell -NoExit -Command "cd '%~dp0'; node server.js"
timeout /t 3 /nobreak >nul
start "Vite Dev" powershell -NoExit -Command "cd '%~dp0'; npm run dev"
timeout /t 4 /nobreak >nul
start "" "http://localhost:5173"

echo 已啟動！
