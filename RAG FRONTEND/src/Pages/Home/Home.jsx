import React from "react";
import { useNavigate } from "react-router-dom";
import { useTheme } from "../../context/ThemeContext";
import "./Home.css";

export default function Home() {
  const theme = useTheme();
  const navigate = useNavigate();

  const features = [
    {
      title: "📤 Document Intelligence",
      desc: "Upload PDFs → Convert into chunks → Store embeddings in Qdrant vector DB.",
    },
    {
      title: "💬 RAG Chat System",
      desc: "Ask questions and get AI answers using retrieved knowledge from documents.",
    },
    {
      title: "🧠 Session Memory",
      desc: "Each chat session is stored with full history using PostgreSQL.",
    },
    {
      title: "⚡ Vector Search",
      desc: "Fast semantic search using embeddings instead of keyword matching.",
    },
  ];

  const cards = [
    {
      title: "Start Chat",
      desc: "Ask questions from your knowledge base",
      action: () => navigate("/chat"),
    },
    {
      title: "Upload Documents",
      desc: "Add PDFs into AI knowledge system",
      action: () => navigate("/document"),
    },
    {
      title: "Chat History",
      desc: "View previous conversations",
      action: () => navigate("/history"),
    },
  ];

  return (
    <div
      className="home-container"
      style={{ background: theme.foundation.loginBackground }}
    >
      {/* HERO SECTION */}
      <div className="hero-section">
        <h1 style={{ color: theme.foundation.primaryColor }}>
          RAG AI Knowledge System
        </h1>

        <p style={{ color: theme.typography.helperText }}>
          Upload documents, build your knowledge base, and chat with AI using
          real enterprise-grade RAG architecture.
        </p>

        <button
          className="doc-btn"
          style={{
            background: theme.foundation.primaryColor,
            color: "#fff",
          }}
          onClick={() =>
            window.open(
              "https://docs.google.com/document/d/1LONB7UDTYmYacAuQrUi8MVfDFy7JW53svq-HrBxmlo8/edit?usp=sharing",
              "_blank"
            )
          }
        >
          📘 View Full Documentation
        </button>
      </div>

      {/* QUICK ACTIONS */}
      <div className="home-grid">
        {cards.map((c, i) => (
          <div
            key={i}
            className="home-card"
            onClick={c.action}
            style={{
              border: `2px solid ${theme.foundation.primaryColor}`,
            }}
          >
            <h3>{c.title}</h3>
            <p>{c.desc}</p>
          </div>
        ))}
      </div>

      {/* FEATURES SECTION */}
      <div className="features-section">
        <h2 style={{ color: theme.foundation.primaryColor }}>
          🚀 System Features
        </h2>

        <div className="features-grid">
          {features.map((f, i) => (
            <div key={i} className="feature-card">
              <h4>{f.title}</h4>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </div>

      {/* HOW IT WORKS */}
      <div className="how-section">
        <h2 style={{ color: theme.foundation.primaryColor }}>
          🧠 How It Works
        </h2>

        <div className="steps">
          <div>1️⃣ Upload PDF → Backend reads document</div>
          <div>2️⃣ Split into chunks → Generate embeddings</div>
          <div>3️⃣ Store in Qdrant → Vector database</div>
          <div>4️⃣ Ask question → Semantic search</div>
          <div>5️⃣ LLM generates answer → Chat response</div>
        </div>
      </div>

      {/* FOOTER */}
      <div className="footer">
        <p style={{ color: theme.typography.helperText }}>
          Built with Spring Boot • Spring AI • Qdrant • Ollama • PostgreSQL
        </p>
      </div>
    </div>
  );
}