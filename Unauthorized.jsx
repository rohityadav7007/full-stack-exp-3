import React from "react";
import { Link } from "react-router-dom";

const Unauthorized = () => (
  <div className="auth-page">
    <div className="auth-card">
      <h1>403</h1>
      <p className="auth-subtitle">You don't have permission to view this page.</p>
      <Link className="auth-button auth-button-link" to="/analytics">
        Back to Analytics
      </Link>
    </div>
  </div>
);

export default Unauthorized;
