@echo off
echo ============================================
echo  Sistema de Boletim Escolar - Completo
echo ============================================
echo.

echo Iniciando Backend (Spring Boot)...
start "Backend" cmd /k "cd backend && mvn spring-boot:run"

echo Aguardando backend inicializar...
timeout /t 15 /nobreak > nul

echo Iniciando Frontend (Angular)...
start "Frontend" cmd /k "cd frontend && ng serve"

echo.
echo  Sistema iniciado com sucesso!
echo.
echo  Acesse: http://localhost:4200
echo  API: http://localhost:8080/api
echo  H2 Console: http://localhost:8080/api/h2-console
echo.
echo Pressione qualquer tecla para sair...
pause > nul