# CRUD de Tarefas - Node.js Puro

## 🚀 Sobre o Projeto

API RESTful desenvolvida em Node.js puro (sem frameworks) para gerenciamento completo de tarefas com persistência em arquivo JSON e funcionalidade de importação em massa via CSV.

## 📋 Funcionalidades

- ✅ **CRUD Completo**: Criar, listar, atualizar e deletar tarefas
- 🔍 **Busca e Filtros**: Busca por título e descrição
- ✅ **Status de Conclusão**: Marcar tarefas como concluídas/pendentes
- 📊 **Importação CSV**: Importação em massa de tarefas via arquivo CSV
- 🛡️ **Validações**: Validação de campos obrigatórios e IDs
- 📝 **Logs**: Logging para debugging

## 🛠️ Tecnologias

- **Node.js** (ES6+)
- **HTTP Nativo** (sem frameworks)
- **csv-parse** para importação CSV
- **File-based Database** (JSON)
- **UUID v4** para IDs únicos

## 📋 Instruções e Requisitos

O objetivo é aplicar os conceitos de CRUD (Create, Read, Update, Delete) e manipulação de arquivos/streams no Node.js.

### Estrutura de uma Tarefa

Cada tarefa deve possuir as seguintes propriedades:

* **id**: Identificador único.
* **title**: Título da tarefa.
* **description**: Descrição detalhada.
* **completed_at**: Data de conclusão (inicia como `null`).
* **created_at**: Data de criação.
* **updated_at**: Data da última atualização.

---

## 🛣️ Rotas e Regras de Negócio

| Método | Rota | Descrição |
| --- | --- | --- |
| **POST** | `/tasks` | Cria uma nova tarefa. Recebe `title` e `description` no corpo. |
| **GET** | `/tasks` | Lista todas as tarefas. Permite filtros por `title` e `description`. |
| **PUT** | `/tasks/:id` | Atualiza `title` e/ou `description` de uma tarefa específica. |
| **DELETE** | `/tasks/:id` | Remove uma tarefa específica pelo ID. |
| **PATCH** | `/tasks/:id/complete` | Alterna o status entre concluída (`completed_at`) ou pendente. |

> **Nota:** Para as rotas `PUT`, `DELETE` e `PATCH`, é obrigatório validar se o `id` fornecido existe no banco de dados.

---

## 📂 Importação de CSV

Para simplificar, a importação não será via `multipart/form-data`, mas sim através de um script independente (ex: `import-csv.js`).

**Requisitos do script:**

1. Utilizar a biblioteca `csv-parse`.
2. Ler o arquivo CSV linha por linha (utilizando iteradores assíncronos/streams).
3. Para cada linha, disparar uma requisição `POST` para a rota `/tasks`.
4. Pular a primeira linha (cabeçalho) do arquivo.

**Exemplo de formato CSV:**

```csv
title,description
Task 01,Descrição da Task 01
Task 02,Descrição da Task 02

```

---

## 🏃‍♂️ Como Usar

### Instalação
```bash
# Instalar dependências
npm install

# Iniciar servidor
npm start
```

### API Endpoints

| Método | Rota | Descrição |
| --- | --- | --- |
| **POST** | `/tasks` | Cria uma nova tarefa. Recebe `title` e `description` no corpo. |
| **GET** | `/tasks` | Lista todas as tarefas. Permite filtros por `title` e `description`. |
| **PUT** | `/tasks/:id` | Atualiza `title` e/ou `description` de uma tarefa específica. |
| **DELETE** | `/tasks/:id` | Remove uma tarefa específica pelo ID. |
| **PATCH** | `/tasks/:id/complete` | Alterna o status entre concluída (`completed_at`) ou pendente. |

### Exemplos de Uso

```bash
# Criar tarefa
curl -X POST http://localhost:3000/tasks \
  -H "Content-Type: application/json" \
  -d '{"title": "Nova Tarefa", "description": "Descrição da tarefa"}'

# Listar tarefas
curl http://localhost:3000/tasks

# Buscar tarefas
curl "http://localhost:3000/tasks?search=nova"

# Atualizar tarefa
curl -X PUT http://localhost:3000/tasks/{id} \
  -H "Content-Type: application/json" \
  -d '{"title": "Título Atualizado", "description": "Descrição atualizada"}'

# Marcar como concluída
curl -X PATCH http://localhost:3000/tasks/{id}/complete

# Deletar tarefa
curl -X DELETE http://localhost:3000/tasks/{id}
```

### Importação CSV

```bash
# Importar tarefas de arquivo CSV
npm import tasks-example.csv
```

**Formato CSV esperado:**
```csv
title,description
Task 01,Descrição da Task 01
Task 02,Descrição da Task 02
```

---

## 🏗️ Estrutura do Projeto

```
tasks-crud/
├── src/
│   ├── server.js          # Servidor HTTP principal
│   ├── routes.js          # Definição de rotas e handlers
│   ├── database.js        # Camada de persistência JSON
│   ├── middleware/
│   │   └── json-parser.js # Middleware para parsing JSON
│   └── utils/
│       ├── route-params.js # Extração de parâmetros de rota
│       └── query-params.js # Parser de query string
├── scripts/
│   └── import-csv.js      # Script de importação CSV
├── db.json               # Banco de dados JSON
├── tasks-example.csv     # Exemplo de arquivo CSV
└── package.json
```

---

## ✅ Checklist de Implementação

- [x] Configuração inicial do projeto
- [x] Implementação da camada de dados
- [x] Infraestrutura HTTP e roteamento
- [x] Todos os endpoints CRUD
- [x] Sistema de filtros no GET
- [x] Validação de IDs em PUT/DELETE/PATCH
- [x] Script de importação CSV funcional
- [x] Tratamento adequado de erros
- [x] Mensagens de erro amigáveis
- [x] Documentação completa

---

## 🛠️ Indo Além (Sugestões)

- Validar se `title` e `description` estão presentes no corpo das requisições `POST` e `PUT`.
- Retornar mensagens de erro amigáveis (ex: "Registro não encontrado") quando o `id` for inválido.

---

## ✅ Checklist de Entrega

- [x] Desenvolver a rota `POST /tasks` para criar uma nova tarefa.
- [x] Desenvolver a rota `GET /tasks` para listar todas as tarefas.
- [x] Implementar a funcionalidade de busca por `title` e `description` no `GET`.
- [x] Desenvolver a rota `PUT /tasks/:id` com validação de ID.
- [x] Desenvolver a rota `DELETE /tasks/:id` com validação de ID.
- [x] Desenvolver a rota `PATCH /tasks/:id/complete` com validação de ID.
- [x] Criar o script de importação de tarefas via CSV.
- [x] Utilizar a lib `csv-parse` e realizar as requisições automáticas.
- [x] Implementar a lógica de enviar requisição para `POST /tasks` para cada linha do CSV no script de importação.
