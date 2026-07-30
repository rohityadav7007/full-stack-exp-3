import React from "react";
import Sidebar from "../components/Sidebar";

const stats = [
  { label: "Active Users", value: "2,431" },
  { label: "Sessions Today", value: "918" },
  { label: "Avg. Session", value: "4m 12s" },
  { label: "Bounce Rate", value: "38%" },
];

const Analytics = () => {
  return (
    <div className="app-layout">
      <Sidebar />
      <main className="app-content">
        <h1>Analytics</h1>
        <p className="page-subtitle">A quick snapshot of how things are trending.</p>

        <div className="stat-grid">
          {stats.map((s) => (
            <div className="stat-card" key={s.label}>
              <span className="stat-value">{s.value}</span>
              <span className="stat-label">{s.label}</span>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Analytics;
