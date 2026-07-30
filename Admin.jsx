import React from "react";
import Sidebar from "../components/Sidebar";

const Admin = () => {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="app-content">
        <h1>Admin</h1>
        <p className="page-subtitle">Restricted to users with the "admin" role.</p>
      </main>
    </div>
  );
};

export default Admin;
