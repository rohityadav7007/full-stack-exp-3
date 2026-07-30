import React, { useState } from "react";
import Sidebar from "../components/Sidebar";
import api from "../api/axios";

const Compose = () => {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("sending");
    try {
      // adjust the endpoint to match your backend
      await api.post("/messages", { subject, body });
      setStatus("sent");
      setSubject("");
      setBody("");
    } catch {
      setStatus("error");
    }
  };

  return (
    <div className="app-layout">
      <Sidebar />
      <main className="app-content">
        <h1>Compose</h1>
        <p className="page-subtitle">Draft and send a new message.</p>

        <form className="compose-card" onSubmit={handleSubmit}>
          <label className="auth-label" htmlFor="subject">
            Subject
          </label>
          <input
            id="subject"
            className="auth-input"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            required
          />

          <label className="auth-label" htmlFor="body">
            Message
          </label>
          <textarea
            id="body"
            className="auth-input compose-textarea"
            value={body}
            onChange={(e) => setBody(e.target.value)}
            rows={8}
            required
          />

          <button className="auth-button" type="submit" disabled={status === "sending"}>
            {status === "sending" ? "Sending..." : "Send"}
          </button>

          {status === "sent" && <p className="compose-success">Message sent!</p>}
          {status === "error" && <p className="auth-error">Something went wrong.</p>}
        </form>
      </main>
    </div>
  );
};

export default Compose;
