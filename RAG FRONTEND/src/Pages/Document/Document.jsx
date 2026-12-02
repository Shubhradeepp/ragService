import React, { useEffect, useState } from "react";
import { useTheme } from "../../context/ThemeContext";
import "./Document.css";

export default function Document() {
  const theme = useTheme();

  const [file, setFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [documents, setDocuments] = useState([]);
  const [uploadMsg, setUploadMsg] = useState("");

  // ─────────────────────────────
  // FETCH DOCUMENTS
  // ─────────────────────────────
  async function fetchDocuments() {
    try {
      const res = await fetch("http://localhost:8080/documents");
      const data = await res.json();
      setDocuments(data);
    } catch (err) {
      console.error("Failed to fetch documents", err);
    }
  }

  useEffect(() => {
    fetchDocuments();
  }, []);

  // ─────────────────────────────
  // UPLOAD DOCUMENT
  // ─────────────────────────────
  async function handleUpload() {
    if (!file) return;

    setLoading(true);
    setUploadMsg("");

    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("http://localhost:8080/documents/upload", {
        method: "POST",
        body: formData,
      });

      const text = await res.text();

      setUploadMsg(text);
      setFile(null);

      await fetchDocuments();
    } catch (err) {
      setUploadMsg("Upload failed");
    } finally {
      setLoading(false);
    }
  }

  // ─────────────────────────────
  // UI
  // ─────────────────────────────
  return (
    <div
      className="doc-container"
      style={{
        background: theme.foundation.loginBackground,
        color: theme.typography.bodyText,
      }}
    >
      {/* HEADER */}
      <div
        className="doc-header"
        style={{
          background: theme.foundation.primaryColor,
          color: "#fff",
        }}
      >
        Document Management
      </div>

      <div className="doc-body">
        {/* UPLOAD CARD */}
        <div
          className="upload-card"
          style={{
            background: theme.foundation.surfaceBackground,
            border: `1px solid ${theme.foundation.borderColor}`,
          }}
        >
          <h3 style={{ color: theme.foundation.primaryColor }}>
            Upload PDF Document
          </h3>

          <input
            type="file"
            accept="application/pdf"
            onChange={(e) => setFile(e.target.files[0])}
          />

          <div style={{ display: "flex", justifyContent: "flex-end" }}>
  <button
    onClick={handleUpload}
    disabled={loading}
    style={{
      background: theme.foundation.primaryColor,
      color: "#fff",
      width: "180px", // slightly wider
      padding: "6px 10px",
      borderRadius: "6px",
      cursor: "pointer",
    }}
  >
    {loading ? "Uploading..." : "Upload"}
  </button>
</div>

          {uploadMsg && (
            <div
              style={{
                marginTop: "10px",
                color: theme.typography.helperText,
              }}
            >
              {uploadMsg}
            </div>
          )}
        </div>

        {/* DOCUMENT LIST */}
        <div className="table-card">
          <h3 style={{ color: theme.foundation.primaryColor }}>
            Uploaded Documents
          </h3>

          <table
            className="doc-table"
            style={{
              borderColor: theme.foundation.borderColor,
            }}
          >
            <thead>
              <tr
                style={{
                  background: theme.foundation.primaryColor,
                  color: "#fff",
                }}
              >
                <th>File Name</th>
                <th>Type</th>
                <th>Size</th>
                <th>Pages</th>
                <th>Chunks</th>
                <th>Uploaded</th>
              </tr>
            </thead>

            <tbody>
              {documents.length === 0 ? (
                <tr>
                  <td colSpan="6" style={{ textAlign: "center" }}>
                    No documents found
                  </td>
                </tr>
              ) : (
                documents.map((doc) => (
                  <tr key={doc.id}>
                    <td>{doc.fileName}</td>
                    <td>{doc.contentType}</td>
                    <td>{(doc.fileSize / 1024).toFixed(2)} KB</td>
                    <td>{doc.totalPages}</td>
                    <td>{doc.totalChunks}</td>
                    <td>{new Date(doc.uploadedAt).toLocaleString()}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
