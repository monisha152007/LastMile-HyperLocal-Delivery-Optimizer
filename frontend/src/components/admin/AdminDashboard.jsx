import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

import "./AdminDashboard.css";

function AdminDashboard() {
  const user = useSelector(
    (state) => state.auth.user
  );

  return (
    <main className="admin-dashboard-page">

      {/* =========================
          PAGE HEADER
         ========================= */}

      <section className="admin-dashboard-header">

        <div className="admin-header-accent"></div>

        <div>
          <p className="admin-eyebrow">
            ADMINISTRATION
          </p>

          <h1>
            Admin Control Center
          </h1>

          <p className="admin-page-description">
            Strategic management of platform users and
            logistics audit logs.
          </p>
        </div>

      </section>


      {/* =========================
          SYSTEM STATUS
         ========================= */}

      <section className="admin-status-card">

        <div className="admin-status-left">

          <div className="admin-status-dot"></div>

          <div>
            <p className="admin-status-label">
              SYSTEM STATUS
            </p>

            <h2>
              Operational
            </h2>
          </div>

        </div>

        <div className="admin-status-message">
          All logistics modules are active. Use the
          navigation below to manage personnel and
          review audit activities.
        </div>

      </section>


      {/* =========================
          MODULE CARDS
         ========================= */}

      <section className="admin-module-grid">

        <Link
          to="/admin/users"
          className="admin-module-card"
        >

          <div className="admin-module-icon">
            👥
          </div>

          <div className="admin-module-content">

            <p className="admin-module-label">
              PERSONNEL
            </p>

            <h2>
              User Management
            </h2>

            <p>
              Manage platform users, roles, and access
              status.
            </p>

            <span className="admin-module-link">
              Manage Users →
            </span>

          </div>

        </Link>


        <Link
          to="/admin/audit"
          className="admin-module-card"
        >

          <div className="admin-module-icon">
            ◷
          </div>

          <div className="admin-module-content">

            <p className="admin-module-label">
              AUDIT
            </p>

            <h2>
              System Audit Log
            </h2>

            <p>
              Review logistics activity and delivery
              task audit records.
            </p>

            <span className="admin-module-link">
              View Audit Log →
            </span>

          </div>

        </Link>

      </section>


      {/* =========================
          ADMIN PROFILE
         ========================= */}

      <section className="admin-welcome-panel">

        <div className="admin-welcome-avatar">
          {(user?.username || "A")
            .charAt(0)
            .toUpperCase()}
        </div>

        <div className="admin-welcome-info">

          <p>
            AUTHENTICATED ADMINISTRATOR
          </p>

          <strong>
            {user?.username || "Administrator"}
          </strong>

        </div>

        <div className="admin-welcome-role">
          PLATFORM ADMIN
        </div>

      </section>

    </main>
  );
}

export default AdminDashboard;