import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function CourierHome() {
  const user = useSelector(
    (state) => state.auth.user
  );

  return (
    <section className="page-section courier-home">
      <div className="page-header">
        <div>
          <p className="eyebrow">
            FIELD OPERATIONS
          </p>

          <h1>
            Courier Home
          </h1>

          <p className="page-description">
            Welcome to your delivery operations center.
            Manage assigned deliveries and track your
            delivery progress.
          </p>
        </div>
      </div>

      <div className="courier-welcome-card">
        <div>
          <p className="module-label">
            COURIER
          </p>

          <h2>
            Welcome, {user?.username || "Courier"}
          </h2>

          <p>
            Your assigned delivery missions and current
            delivery status can be managed from here.
          </p>
        </div>

        <div className="courier-status">
          <span className="status-dot"></span>

          <span>
            ACTIVE
          </span>
        </div>
      </div>

      <div className="courier-home-grid">
        <Link
          to="/courier/tasks"
          className="courier-module-card"
        >
          <div className="module-icon">
            🚚
          </div>

          <div>
            <p className="module-label">
              DELIVERY OPERATIONS
            </p>

            <h3>
              My Deliveries
            </h3>

            <p>
              View your assigned deliveries and update
              their status.
            </p>
          </div>
        </Link>

        <div className="courier-module-card">
          <div className="module-icon">
            ✓
          </div>

          <div>
            <p className="module-label">
              WORKFLOW
            </p>

            <h3>
              Delivery Process
            </h3>

            <p>
              Pick up, start delivery, and complete
              your assigned missions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default CourierHome;