import React from "react";
import { Link } from "react-router-dom";

const NotFound = () => (
  <div className="auth-page">
    <div className="auth-card">
      <h1>404</h1>
      <p className="auth-subtitle">This page doesn't exist.</p>
      <Link className="auth-button auth-button-link" to="/">
        Go home
      </Link>
    </div>
  </div>
);

export default NotFound;
