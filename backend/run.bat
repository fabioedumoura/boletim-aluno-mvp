@echo off
cls
echo ============================================
echo  Sistema de Boletim Escolar - Backend
echo ============================================
echo.
echo Verificando porta 8080...
netstat -ano | findstr :8080 > nul
if %errorlevel% equ 0 (
    echo [AVISO] Porta 8080 ja esta em uso!
    echo Encerrando processo...
    for /f "tokens=5" %%a in ('netstat -ano ^| findstr :8080') do taskkill /F /PID %%a
    timeout /t 2 > nul
)

echo.
echo Iniciando aplicacao Spring Boot...
echo.
echo Acesse: http://localhost:8080/api/alunos
echo Console H2: http://localhost:8080/api/h2-console
echo.

mvn spring-boot:run

pause
