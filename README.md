# 🤖 Enterprise AI Knowledge Assistant (RAG)

An enterprise-grade **AI-powered Knowledge Assistant** built using **Retrieval-Augmented Generation (RAG)** that enables employees to interact with company handbooks, HR policies, and internal documents using natural language.

Instead of manually searching through lengthy PDF documents, users can upload company documents and ask questions in plain English. The system retrieves the most relevant information using semantic vector search and generates accurate, context-aware responses using a Large Language Model (LLM).

---



## 🚀 Key Features

### 📄 Intelligent Document Management

- Upload PDF documents through a simple web interface
- Automatic PDF parsing
- Document chunking for efficient retrieval
- Embedding generation using Spring AI
- Semantic indexing in Qdrant Vector Database
- Support for multiple enterprise documents

---

### 🤖 AI Knowledge Assistant (RAG)

- Retrieval-Augmented Generation (RAG)
- Natural language question answering
- Semantic similarity search
- Context-aware LLM responses
- Answers generated only from uploaded documents
- Reduced hallucination through retrieval-based prompting

---

### 💬 Chat Experience

- Create a new chat session
- Persistent session-based conversations
- Chat history stored in PostgreSQL
- Retrieve previous conversations
- Clean and responsive chat interface

---

### 📚 Knowledge Base

Ideal for storing:

- Employee Handbooks
- HR Policies
- Company Guidelines
- IT Policies
- Internal Documentation
- SOP Documents
- Compliance Manuals

---

### 📊 Document Dashboard

- Upload PDF documents
- View uploaded documents
- Document metadata
- Page count
- Chunk count
- Upload timestamp

---

## 📖 Project Documentation

A detailed project design, architecture, API flow, and implementation guide is available here:

https://docs.google.com/document/d/1LONB7UDTYmYacAuQrUi8MVfDFy7JW53svq-HrBxmlo8/edit?tab=t.0

---

## 🏗️ System Architecture

```
                    +----------------------+
                    |   React Frontend     |
                    +----------+-----------+
                               |
                               |
                               v
                  +--------------------------+
                  | Spring Boot REST APIs    |
                  +-----------+--------------+
                              |
      +-----------------------+-----------------------+
      |                       |                       |
      |                       |                       |
      v                       v                       v
+-------------+      +----------------+      +----------------+
| PostgreSQL  |      | Qdrant Vector  |      | Ollama LLM     |
| Chat History|      | Database       |      | AI Responses   |
+-------------+      +----------------+      +----------------+
```

---

## ⚙️ Tech Stack

### Backend

- Java 21
- Spring Boot
- Spring AI
- Spring Data JPA
- Maven

### Frontend

- React.js
- Material UI
- Axios

### AI

- Retrieval-Augmented Generation (RAG)
- Ollama
- Embedding-based Semantic Search

### Database

- PostgreSQL

### Vector Database

- Qdrant

---

## 📁 Project Structure

```
RAG
│
├── RAG FRONTEND
│   ├── src
│   ├── public
│   ├── package.json
│   └── ...
│
├── ragService
│   ├── src
│   ├── pom.xml
│   ├── mvnw
│   └── ...
│
└── README.md
```

---

## ✨ How It Works

### Step 1

Upload one or more company handbook PDF files.

↓

### Step 2

The backend

- Reads the PDF
- Splits it into chunks
- Generates embeddings
- Stores vectors in Qdrant

↓

### Step 3

User asks a question.

↓

### Step 4

The system performs semantic vector search.

↓

### Step 5

Relevant document chunks are retrieved.

↓

### Step 6

The retrieved context is passed to the LLM.

↓

### Step 7

The AI generates a context-aware response.

↓

### Step 8

The conversation is stored in PostgreSQL for future retrieval.

---

# REST APIs

## Chat APIs

### Create Session

```
POST /chat/session
```

---

### Ask Question

```
POST /chat/ask
```

Request

```json
{
  "sessionId": "session-id",
  "question": "What is the notice period?"
}
```

---

### Get Chat History

```
GET /chat/history/{sessionId}
```

---

## Document APIs

### Upload Document

```
POST /documents/upload
```

Content-Type

```
multipart/form-data
```

---

### Get Uploaded Documents

```
GET /documents
```

---

## 🚀 Running the Project

### 1. Clone Repository

```bash
git clone https://github.com/Shubhradeepp/ragService.git
```

---

### 2. Backend

```bash
cd ragService
```

Configure:

- PostgreSQL
- Qdrant
- Ollama

Update your `application.properties`.

Run:

```bash
mvn spring-boot:run
```

Backend:

```
http://localhost:8080
```

---

### 3. Frontend

```bash
cd "RAG FRONTEND"
```

Install dependencies

```bash
npm install
```

Run

```bash
npm start
```

Frontend

```
http://localhost:3000
```

---

## 📌 Sample Workflow

Upload Handbook

↓

Ask

> What is the minimum notice period?

↓

Vector Search

↓

Retrieve Relevant Chunks

↓

Generate Response

↓

Save Chat History

---

## 🎯 Use Cases

- HR Assistant
- Company Policy Search
- Employee Handbook Assistant
- Knowledge Management
- Enterprise Documentation Search
- Internal AI Chatbot
- SOP Search
- Compliance Assistant

---

## 🚀 Future Enhancements

- Docker Deployment
- Authentication & Authorization
- Hybrid Search
- Source Citations
- Streaming AI Responses
- Re-ranking
- Better Embedding Models
- Multi-user Support
- Role-based Access
- Feedback-based Answer Improvement

---

## 👨‍💻 Author

**Shubhradeep Maity**

Software Engineer

📧 shubhradeepmaity3@gmail.com

---

## ⭐ If you found this project useful

Consider giving the repository a **Star ⭐**.

It helps others discover the project and supports future improvements.