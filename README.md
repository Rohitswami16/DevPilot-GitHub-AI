# DevPilot 🚀

**AI-powered GitHub Repository Assistant using Retrieval-Augmented Generation (RAG).**

DevPilot helps developers understand and explore their GitHub repositories by asking questions in natural language. It retrieves relevant code from the connected repository and uses an AI model to generate context-aware answers.

## ✨ Features

- **GitHub Authentication** – Sign in securely using GitHub OAuth2.
- **Repository Management** – Connect and manage your GitHub repositories.
- **Code Indexing** – Fetch, process, chunk, and index repository source code.
- **AI-Powered Q&A** – Ask natural-language questions about your codebase.
- **Retrieval-Augmented Generation (RAG)** – Retrieve relevant code context before generating answers.
- **Vector Search** – Store and search code embeddings using PostgreSQL and pgvector.
- **Streaming Responses** – Receive AI-generated answers progressively.

## 🛠️ Tech Stack

### Backend
- Java 21
- Spring Boot
- Spring AI
- Spring Security & OAuth2
- PostgreSQL
- pgvector
- Groq API
- Ollama (nomic-embed-text)

### Frontend
- Next.js
- React
- TypeScript
- TanStack Query
- Tailwind CSS
- shadcn/ui

### Tools & Infrastructure
- Docker
- GitHub REST API
- Maven
- Git

## 🏗️ Architecture

DevPilot follows a Retrieval-Augmented Generation workflow:

1. Authenticate the user through GitHub OAuth2.
2. Connect and synchronize GitHub repositories.
3. Fetch repository files through the GitHub REST API.
4. Split source code into manageable chunks.
5. Generate embeddings using Ollama.
6. Store embeddings in PostgreSQL with pgvector.
7. Retrieve relevant code chunks based on user questions.
8. Send retrieved context to the Groq chat model.
9. Stream the generated response to the frontend.

## 📁 Project Structure

```text
DEVPILOT/
├── backend/          # Spring Boot backend
├── client/           # Next.js frontend
├── docker/
│   └── postgres/     # PostgreSQL initialization scripts
├── docker-compose.yml
└── README.md
```

## ⚙️ Prerequisites

- Java 21
- Node.js and npm
- Docker Desktop
- Git
- Ollama
- Groq API key
- GitHub OAuth application credentials

## 🚀 Getting Started

Setup instructions and environment variable configuration will be added here.

## 🔐 Environment Variables

Store credentials and secrets in local environment configuration. Never commit API keys, OAuth secrets, or encryption credentials to GitHub.

## 📌 Project Status

DevPilot is under active development.

## 👨‍💻 Author

**Rohit Swami**

- GitHub: [@Rohitswami16](https://github.com/Rohitswami16)
- Portfolio: [My Portfolio](https://rohitswami16.github.io/MYPORTFOLIO/)

---

*Built to make understanding large codebases easier with AI and RAG.*