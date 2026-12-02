import React, { useEffect, useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import "./History.css";

export default function History() {
  const theme = useTheme();

  const [messages, setMessages] = useState([]);
  const [loading, setLoading] = useState(true);

  const sessionId = localStorage.getItem("sessionId");

  // ─────────────────────────────
  // FETCH HISTORY
  // ─────────────────────────────
  useEffect(() => {
    async function fetchHistory() {
      try {
        const res = await fetch(
          `http://localhost:8080/chat/history/${sessionId}`
        );

        const data = await res.json();

        // convert backend format → UI format
        const formatted = data.flatMap((item) => [
          {
            type: "user",
            text: item.question,
            time: item.timestamp,
          },
          {
            type: "ai",
            text: item.answer,
            time: item.timestamp,
          },
        ]);

        setMessages(formatted);
      } catch (err) {
        console.error("History fetch failed", err);
      } finally {
        setLoading(false);
      }
    }

    if (sessionId) fetchHistory();
  }, [sessionId]);

  // ─────────────────────────────
  // UI
  // ─────────────────────────────
  return (
    <div
      className="history-container"
      style={{
        background: theme.foundation.loginBackground,
        color: theme.typography.bodyText,
      }}
    >
      {/* HEADER */}
      <div
        className="history-header"
        style={{
          background: theme.foundation.primaryColor,
          color: "#fff",
        }}
      >
        Chat History
      </div>

      {/* BODY */}
      <div className="history-body">
        {loading ? (
          <div>Loading history...</div>
        ) : messages.length === 0 ? (
          <div>No chat history found</div>
        ) : (
          messages.map((msg, index) => (
            <div
              key={index}
              className={`history-message ${msg.type}`}
              style={{
                background:
                  msg.type === "user"
                    ? theme.foundation.primaryColor
                    : theme.foundation.surfaceBackground,
                color:
                  msg.type === "user"
                    ? "#fff"
                    : theme.typography.bodyText,
                border: `1px solid ${theme.foundation.borderColor}`,
              }}
            >
              <div className="history-text">{msg.text}</div>

              <div
                className="history-time"
                style={{
                  color: theme.typography.helperText,
                }}
              >
                {new Date(msg.time).toLocaleString()}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}