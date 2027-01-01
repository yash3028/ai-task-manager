

# AI Task Manager – MCP Server

An AI-powered task management system built using **TypeScript, Model Context Protocol (MCP), Ollama, Qwen 3 and MySQL**.

The project allows users to manage tasks using natural-language instructions. An AI agent interprets user requests and dynamically selects MCP tools to perform database operations.

## Tech Stack

- **TypeScript** – Programming language
- **Node.js** – Runtime environment
- **Model Context Protocol (MCP)** – AI tool integration
- **Ollama** – Local LLM execution
- **Qwen 3 1.7B** – Natural-language understanding and tool calling
- **MySQL 8.4** – Database
- **TypeORM** – Object-relational mapping
- **Docker** – Database containerization
- **Zod** – Input validation

## Architecture

```text
          User Instruction
                 |
                 v
             AI Agent
                 |
                 v
           Ollama + Qwen
                 |
          Tool Selection
                 |
                 v
             MCP Client
                 |
                 v
             MCP Server
                 |
                 v
              TypeORM
                 |
                 v
            MySQL Database
```


## Project Structure

```text
mcp-server/
│
├── src/
│   ├── database/
│   │   ├── Task.ts
│   │   ├── data-source.ts
│   │   └── test-db.ts
│   │
│   ├── services/
│   │   └── ollama.ts
│   │
│   ├── tools/
│   │   ├── createTask.ts
│   │   ├── getTasks.ts
│   │   └── updateTask.ts
│   │
│   ├── index.ts
│   ├── agent.ts
│   ├── test-client.ts
│   ├── test-ollama.ts
│   └── test-tool-calling.ts
│
├── package.json
└── tsconfig.json
```

## Prerequisites

- Node.js 22 or later
- npm
- Docker Desktop
- Ollama

## Installation

### 1. Clone the repository

```bash
git clone https://github.com/yash3028/ai-task-manager.git
cd ai-task-manager/mcp-server
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root (one level above `mcp-server`).

```env
MYSQL_ROOT_PASSWORD=your_root_password
MYSQL_PASSWORD=your_database_password

DB_HOST=localhost
DB_PORT=3307
DB_USERNAME=todo_user
DB_PASSWORD=your_database_password
DB_DATABASE=todo_db
```

Keep `.env` private and never commit database credentials.

### 4. Start MySQL

From the project root, start the configured MySQL service:

```bash
docker compose up -d mysql
```

### 5. Set up Ollama

Install the Qwen model:

```bash
ollama pull qwen3:1.7b
```

Verify the model:

```bash
ollama list
```

Ensure Ollama is running and accessible at:

```text
http://localhost:11434
```

## Running the AI Agent

From the `mcp-server` directory:

```bash
npx tsx src/agent.ts
```

Enter a natural-language instruction:

```text
Create a task called Learn Python
with description Study Python basics
and priority high.
```

The AI agent will interpret the instruction, select the appropriate MCP tool, execute the operation and return a response.

## Testing Individual Components

**Test database connection**

```bash
npx tsx src/database/test-db.ts
```

**Test MCP client**

```bash
npm run build
npx tsx src/test-client.ts
```

**Test Ollama communication**

```bash
npx tsx src/test-ollama.ts
```

**Test Qwen tool calling**

```bash
npx tsx src/test-tool-calling.ts
```


