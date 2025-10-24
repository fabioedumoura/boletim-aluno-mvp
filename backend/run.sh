#!/bin/bash

echo "============================================"
echo " Sistema de Boletim Escolar - Backend"
echo "============================================"
echo ""

# Verificar se a porta 8080 está disponível
echo "Verificando porta 8080..."
if lsof -Pi :8080 -sTCP:LISTEN -t >/dev/null ; then
    echo "  Porta 8080 já está em uso!"
    echo "   Finalize outros processos ou use: kill \"
    echo ""
fi

echo "Iniciando aplicacao Spring Boot..."
echo ""
echo "Acesse: http://localhost:8080/api/alunos"
echo "Console H2: http://localhost:8080/api/h2-console"
echo ""

mvn spring-boot:run