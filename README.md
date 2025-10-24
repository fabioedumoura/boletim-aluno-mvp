# 🎓 Sistema de Boletim Escolar - MVP

![Java](https://img.shields.io/badge/Java-17-orange)
![Spring Boot](https://img.shields.io/badge/Spring%20Boot-3.1.5-green)
![Angular](https://img.shields.io/badge/Angular-16-red)
![H2 Database](https://img.shields.io/badge/H2-Database-blue)

Sistema web completo para lançamento e gestão de notas escolares com cálculo automático de média ponderada.

---

## 📋 Funcionalidades Principais

✅ **Lançamento de Notas em Lote**: Interface tabular para inserir notas de todos os alunos simultaneamente  
✅ **Cálculo Automático de Média**: Média ponderada calculada em tempo real conforme as notas são inseridas  
✅ **Gestão de Alunos**: CRUD completo (Criar, Listar, Editar, Excluir)  
✅ **Gestão de Avaliações**: Cadastro de avaliações com pesos de 1 a 5  
✅ **Status Visual**: Aprovação automática (≥7.0) / Reprovação (<7.0) / Pendente  
✅ **Validação Robusta**: Notas entre 0 e 10, pesos entre 1 e 5  
✅ **Interface Responsiva**: Design moderno e intuitivo  

---

## 🔢 Fórmula da Média Ponderada

```
Média = (∑ nota × peso) ÷ (∑ pesos)
```

**Exemplo prático:**
- Prova Final (Peso 5): Nota 8.0 → 8×5 = 40
- Trabalho (Peso 3): Nota 7.5 → 7.5×3 = 22.5
- Atividade (Peso 2): Nota 9.0 → 9×2 = 18
- **Média = (40+22.5+18) ÷ (5+3+2) = 80.5 ÷ 10 = 8.05** ✅ **APROVADO**

---

## 🛠️ Stack Tecnológica

### **Backend (Spring Boot)**
- **Java 17** - Linguagem de programação
- **Spring Boot 3.1.5** - Framework principal
- **Spring Data JPA** - Persistência e ORM
- **Spring Web** - API REST
- **H2 Database** - Banco de dados em memória
- **Bean Validation** - Validação de dados
- **Maven** - Gerenciamento de dependências

### **Frontend (Angular)**
- **Angular 16** - Framework SPA
- **TypeScript** - Linguagem tipada
- **RxJS** - Programação reativa
- **Bootstrap CSS** - Estilização responsiva
- **Angular CLI** - Tooling e build

---

## 📂 Arquitetura e Organização

### **Backend - Arquitetura em Camadas**

```
backend/
├── src/main/java/com/escola/boletim/
│   ├── BoletimApplication.java           # Classe principal Spring Boot
│   ├── config/
│   │   └── CorsConfig.java               # Configuração CORS
│   ├── controller/                       # Camada de Apresentação (REST)
│   │   ├── AlunoController.java          
│   │   ├── AvaliacaoController.java      
│   │   └── LancamentoNotaController.java 
│   ├── model/                           # Camada de Domínio (Entidades)
│   │   ├── Aluno.java                   
│   │   ├── Avaliacao.java               
│   │   └── LancamentoNota.java          
│   └── repository/                      # Camada de Dados (Persistência)
│       ├── AlunoRepository.java         
│       ├── AvaliacaoRepository.java     
│       └── LancamentoNotaRepository.java
└── src/main/resources/
    └── application.properties           # Configurações da aplicação
```

### **Frontend - Arquitetura Modular**

```
frontend/src/app/
├── app.component.ts                     # Componente raiz
├── app.module.ts                        # Módulo principal
├── components/                          # Componentes visuais
│   ├── aluno-lista/                     # Gestão de alunos
│   ├── avaliacao-lista/                 # Gestão de avaliações
│   └── lancamento-notas/                # Lançamento de notas
├── models/                              # Interfaces TypeScript
│   ├── aluno.model.ts                   
│   ├── avaliacao.model.ts               
│   └── lancamento-nota.model.ts         
└── services/                            # Serviços HTTP
    ├── aluno.service.ts                 
    ├── avaliacao.service.ts              
    └── lancamento-nota.service.ts       
```

---

## 🚀 Como Executar

### **Pré-requisitos**
- **Java 17+** ([Download Oracle JDK](https://www.oracle.com/java/technologies/downloads/))
- **Maven 3.8+** ([Download Maven](https://maven.apache.org/download.cgi))
- **Node.js 18+** ([Download Node.js](https://nodejs.org/))
- **Angular CLI 16** (`npm install -g @angular/cli@16`)

### **1️⃣ Clonar o Repositório**

```bash
git clone https://github.com/SEU_USUARIO/boletim-aluno-mvp.git
cd boletim-aluno-mvp
```

### **2️⃣ Executar Backend**

```bash
cd backend
mvn clean install
mvn spring-boot:run
```

**OU usando o script:**

```bash
cd backend
./run.bat    # Windows
./run.sh     # Linux/Mac
```

✅ **Backend:** http://localhost:8080/api  
✅ **Console H2:** http://localhost:8080/api/h2-console

**Credenciais H2:**
- **JDBC URL:** `jdbc:h2:mem:boletimdb`
- **Username:** `sa`
- **Password:** *(vazio)*

### **3️⃣ Executar Frontend**

```bash
cd frontend
npm install
ng serve
```

✅ **Frontend:** http://localhost:4200

---

## 📊 Dados de Teste (Seed)

O sistema inicia vazio. Para testar, siga esta sequência:

### **1. Cadastrar Avaliações:**
```json
[
  { "titulo": "Prova 1", "peso": 4, "descricao": "Primeira prova bimestral" },
  { "titulo": "Trabalho Final", "peso": 3, "descricao": "Projeto final da disciplina" },
  { "titulo": "Atividade Prática", "peso": 2, "descricao": "Atividade em sala" },
  { "titulo": "Participação", "peso": 1, "descricao": "Participação nas aulas" }
]
```

### **2. Cadastrar Alunos:**
```json
[
  { "nome": "João Silva", "matricula": "2024001", "dataNascimento": "2000-05-15", "email": "joao@email.com" },
  { "nome": "Maria Santos", "matricula": "2024002", "dataNascimento": "1999-08-22", "email": "maria@email.com" },
  { "nome": "Pedro Costa", "matricula": "2024003", "dataNascimento": "2001-03-10", "email": "pedro@email.com" }
]
```

### **3. Lançar Notas:**
Na tela "📊 Lançamento de Notas", insira as notas na tabela e veja a média sendo calculada automaticamente.

---

## 🎯 Endpoints da API

| Método | Endpoint | Descrição |
|--------|----------|-----------|
| **Alunos** |
| GET | `/api/alunos` | Lista todos os alunos |
| POST | `/api/alunos` | Cria novo aluno |
| PUT | `/api/alunos/{id}` | Atualiza aluno |
| DELETE | `/api/alunos/{id}` | Remove aluno |
| **Avaliações** |
| GET | `/api/avaliacoes` | Lista todas as avaliações |
| POST | `/api/avaliacoes` | Cria nova avaliação |
| PUT | `/api/avaliacoes/{id}` | Atualiza avaliação |
| DELETE | `/api/avaliacoes/{id}` | Remove avaliação |
| **Lançamento de Notas** |
| GET | `/api/lancamentos-notas` | Lista todos os lançamentos |
| POST | `/api/lancamentos-notas` | Cria/Atualiza lançamento |
| PUT | `/api/lancamentos-notas/{id}` | Atualiza nota |
| DELETE | `/api/lancamentos-notas/{id}` | Remove lançamento |
| GET | `/api/lancamentos-notas/aluno/{id}` | Busca notas por aluno |

---

## 🏗️ Principais Decisões Técnicas

### **1. Arquitetura Backend**
- **MVC Clássico:** Separação clara entre Controller (apresentação), Model (domínio) e Repository (dados)
- **Spring Data JPA:** Abstração para operações de banco sem SQL manual
- **Bean Validation:** Validações declarativas nas entidades
- **H2 Database:** Banco em memória para simplicidade do MVP
- **CORS habilitado:** Permite comunicação com frontend Angular

### **2. Arquitetura Frontend**
- **Componentização:** Cada funcionalidade em componente isolado
- **Services Pattern:** Serviços dedicados para comunicação HTTP
- **Reactive Programming:** RxJS para operações assíncronas
- **Single Page Application:** Navegação fluida sem recarregamento

### **3. Modelagem de Dados**
- **Relacionamentos JPA:** ManyToOne entre LancamentoNota → Aluno/Avaliacao
- **Validações de Negócio:** Notas 0-10, Pesos 1-5, Matrícula única
- **Eager Loading:** Carregamento imediato das entidades relacionadas

### **4. Interface do Usuário**
- **Formulários Reativos:** ngModel para two-way binding
- **Tabela Editável:** Interface intuitiva para lançamento em lote
- **Cálculo em Tempo Real:** Média atualizada automaticamente
- **Feedback Visual:** Mensagens de sucesso/erro, loading states

### **5. Padrões de Desenvolvimento**
- **RESTful API:** Endpoints seguindo convenções REST
- **Injeção de Dependência:** Spring e Angular DI containers
- **Separation of Concerns:** Cada classe com responsabilidade única
- **Error Handling:** Tratamento consistente de erros

---

## 📱 Como Usar o Sistema

### **1. Configurar Avaliações**
1. Acesse "📝 Avaliações"
2. Clique "➕ Nova Avaliação"
3. Defina título, peso (1-5) e descrição
4. Exemplo: "Prova Final" com peso 4

### **2. Cadastrar Alunos**
1. Acesse "👥 Alunos"
2. Clique "➕ Novo Aluno"
3. Preencha nome, matrícula, data e email
4. Matrícula deve ser única

### **3. Lançar Notas**
1. Acesse "📊 Lançamento de Notas"
2. Visualize tabela: Alunos (linhas) × Avaliações (colunas)
3. Digite notas (0-10) nas células
4. Observe média calculada automaticamente
5. Verde (≥7.0) = APROVADO, Vermelho (<7.0) = REPROVADO
6. Clique "💾 Salvar Todas as Notas"

---

## 🧪 Testes

### **Backend**
```bash
cd backend
mvn test
```

### **Frontend**
```bash
cd frontend
ng test
```

### **Integração**
```bash
# Terminal 1
cd backend && mvn spring-boot:run

# Terminal 2
cd frontend && ng serve

# Abrir http://localhost:4200
```

---

## 📊 Regras de Negócio Implementadas

✅ **Validação de Notas:** Entre 0.0 e 10.0  
✅ **Validação de Pesos:** Entre 1 e 5  
✅ **Matrícula Única:** Não pode haver alunos com mesma matrícula  
✅ **Média Ponderada:** Cálculo automático baseado nos pesos  
✅ **Status de Aprovação:** ≥7.0 aprovado, <7.0 reprovado  
✅ **Lançamento Único:** Uma nota por aluno por avaliação  
✅ **Atualização de Notas:** Sobrescreve nota existente  

---

## 🔮 Melhorias Futuras

- [ ] **Autenticação JWT** - Sistema de login
- [ ] **PostgreSQL/MySQL** - Banco de dados persistente
- [ ] **Relatórios PDF** - Boletins exportáveis
- [ ] **Sistema de Turmas** - Organização por classes
- [ ] **Multiple Disciplinas** - Suporte a várias matérias
- [ ] **Dashboard Analytics** - Gráficos de performance
- [ ] **Notificações Email** - Avisos automáticos
- [ ] **Mobile App** - Aplicativo nativo
- [ ] **Backup/Restore** - Sistema de backup
- [ ] **Audit Log** - Histórico de alterações

---

## 📝 Licença

Este projeto é um **MVP educacional** desenvolvido como demonstração de sistema fullstack.

---

## 👨‍💻 Autor

**Sistema de Boletim Escolar**  
Desenvolvido com ❤️ usando Spring Boot + Angular

---

## 🤝 Contribuições

Contribuições são bem-vindas! Por favor:

1. Fork o projeto
2. Crie uma branch (`git checkout -b feature/nova-funcionalidade`)
3. Commit suas mudanças (`git commit -m 'Adiciona nova funcionalidade'`)
4. Push para a branch (`git push origin feature/nova-funcionalidade`)
5. Abra um Pull Request

---

## 📞 Suporte

Para dúvidas ou problemas:
- Abra uma **Issue** no GitHub
- Consulte a documentação dos endpoints
- Verifique os logs do console (F12)

---

**🎉 Sistema pronto para produção!**