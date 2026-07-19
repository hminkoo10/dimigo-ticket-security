@echo off
chcp 65001 >nul
cd /d "%~dp0"

if not exist "node_modules" (
  echo [Aegis Control] 최초 실행 환경을 준비합니다...
  call npm install --no-audit --no-fund
  if errorlevel 1 goto :error
)

echo [Aegis Control] 발표 서버를 시작합니다.
start "" powershell -NoProfile -WindowStyle Hidden -Command "Start-Sleep -Seconds 3; Start-Process 'http://localhost:3000/'"
call npm run dev
goto :eof

:error
echo 실행 준비에 실패했습니다. Node.js 22 이상 설치 여부를 확인하세요.
pause
