import React, { useEffect, useState, useRef } from "react";
import { useTheme } from "../../context/ThemeContext";
import "./Chat.css";

export default function Chat() {
  const theme = useTheme();

  const [sessionId, setSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  const chatEndRef = useRef(null);

  useEffect(() => {
    async function initChat() {
      let storedSession = localStorage.getItem("sessionId");

      if (!storedSession) {
        const res = await fetch("http://localhost:8080/session", {
          method: "POST",
        });

        const data = await res.json();
        storedSession = data.sessionId;

        localStorage.setItem("sessionId", storedSession);
      }

      setSessionId(storedSession);

      const historyRes = await fetch(
        `http://localhost:8080/chat/history/${storedSession}`
      );

      const history = await historyRes.json();

      const formatted = history.flatMap((h) => [
        { role: "user", text: h.question },
        { role: "assistant", text: h.answer },
      ]);

      setMessages(formatted);
    }

    initChat();
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = async () => {
    if (!input.trim() || loading) return;

    const userMessage = input;
    setInput("");

    setMessages((prev) => [
      ...prev,
      { role: "user", text: userMessage },
    ]);

    setLoading(true);

    try {
      const res = await fetch("http://localhost:8080/chat/ask", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId,
          question: userMessage,
        }),
      });

      const data = await res.json();

      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: data.answer },
      ]);
    } catch (err) {
      setMessages((prev) => [
        ...prev,
        { role: "assistant", text: "Error: Server not reachable" },
      ]);
    }

    setLoading(false);
  };

  return (
    <div
      className="chat-container"
      style={{
        background: theme.foundation.loginBackground,
        color: theme.typography.bodyText,
      }}
    >

      {/* HEADER */}
      <div
        className="chat-header"
        style={{
          background: theme.foundation.primaryColor,
          color: "#fff",
        }}
      >
        RAG Chat Assistant
      </div>

      {/* MESSAGES */}
      <div className="chat-body">
        {messages.map((msg, index) => (
          <div
            key={index}
            className={`chat-message ${
              msg.role === "user" ? "user" : "assistant"
            }`}
            style={{
              background:
                msg.role === "user"
                  ? theme.foundation.primaryColor
                  : theme.foundation.surfaceBackground,

              color:
                msg.role === "user"
                  ? "#fff"
                  : theme.typography.bodyText,

              border: `1px solid ${theme.foundation.borderColor}`,
            }}
          >
            {msg.text}
          </div>
        ))}

        {loading && (
          <div
            className="chat-message assistant"
            style={{
              background: theme.foundation.surfaceBackground,
              color: theme.typography.helperText,
              border: `1px solid ${theme.foundation.borderColor}`,
            }}
          >
            Thinking...
          </div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* INPUT */}
      <div
        className="chat-input"
        style={{
          borderTop: `1px solid ${theme.foundation.borderColor}`,
          background: theme.foundation.surfaceBackground,
        }}
      >
        <input
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Ask something..."
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
          style={{
            background: theme.foundation.loginBackground,
            color: theme.typography.bodyText,
            border: `1px solid ${theme.foundation.borderColor}`,
          }}
        />

        <button
          onClick={sendMessage}
          disabled={loading}
          style={{
            background: theme.foundation.primaryColor,
            color: "#fff",
          }}
        >
          Send
        </button>
      </div>
    </div>
  );
}