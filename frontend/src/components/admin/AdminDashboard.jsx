import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function AdminDashboard() {
  const user = useSelector(
    (state) => state.auth.user
  );

  return (
    <section className="page-section admin-dashboard">
      <div className="admin-hero">
        <div className="admin-hero-line"></div>

        <div>
          <p className="eyebrow">
            ADMINISTRATION
          </p>

          <h1>Admin Control Center</h1>

          <p className="page-description">
            Strategic management of platform users and
            logistics audit logs.
          </p>
        </div>
      </div>

      <div className="admin-status-card">
        <div className="status-indicator">
          <span className="status-dot"></span>

          <div>
            <h2>System Status: Operational</h2>

            <p>
              All logistics modules are active. Use the
              navigation links to manage personnel and
              audit activities.
            </p>
          </div>
        </div>
      </div>

      <div className="admin-dashboard-grid">
        <Link
          to="/admin/users"
          className="admin-module-card"
        >
          <div className="module-icon">
            👥
          </div>

          <div>
            <p className="module-label">
              PERSONNEL
            </p>

            <h3>User Management</h3>

            <p>
              Manage platform users, roles, and access
              status.
            </p>
          </div>
        </Link>

        <Link
          to="/admin/audit"
          className="admin-module-card"
        >
          <div className="module-icon">
            ◷
          </div>

          <div>
            <p className="module-label">
              AUDIT
            </p>

            <h3>System Audit Log</h3>

            <p>
              Review logistics activity and delivery
              task audit records.
            </p>
          </div>
        </Link>
      </div>

      <div className="admin-welcome-panel">
        <span>
          Authenticated Administrator
        </span>

        <strong>
          {user?.username || "Administrator"}
        </strong>
      </div>
    </section>
  );
}

export default AdminDashboard;