import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../../services/api";

import "./ManagerDashboard.css";

function ManagerDashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/api/tasks/all");

      const data = response.data;

      const list = Array.isArray(data)
        ? data
        : data?.content || [];

      setTasks(list);
    } catch (err) {
      console.error(
        "Failed to load dashboard:",
        err
      );

      setError(
        err.response?.data?.message ||
          err.response?.data ||
          err.message ||
          "Unable to load dashboard."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const totalVolume = tasks.length;

  const newShipments = tasks.filter(
    (task) => task.status === "OPEN"
  ).length;

  const ongoingRoutes = tasks.filter(
    (task) =>
      task.status === "PENDING" ||
      task.status === "PICKED_UP"
  ).length;

  const deliveredRoutes = tasks.filter(
    (task) => task.status === "COMPLETED"
  ).length;

  const cancelledRoutes = tasks.filter(
    (task) => task.status === "CANCELLED"
  ).length;

  if (loading) {
    return (
      <main className="manager-dashboard-page">
        <div className="manager-loading">
          <div className="manager-spinner"></div>

          <p>
            Loading Dispatch Command Center...
          </p>
        </div>
      </main>
    );
  }

  if (error) {
    return (
      <main className="manager-dashboard-page">

        <section className="manager-header">
          <div className="manager-header-accent"></div>

          <div>
            <p className="manager-eyebrow">
              DELIVERY OPERATIONS
            </p>

            <h1>
              Dispatch Command Center
            </h1>

            <p className="manager-subtitle">
              Logistics Optimization &amp; Strategy
            </p>
          </div>
        </section>

        <div className="manager-error">
          {String(error)}
        </div>

      </main>
    );
  }

  return (
    <main className="manager-dashboard-page">

      {/* =========================
          HEADER
         ========================= */}

      <section className="manager-header">

        <div className="manager-header-accent"></div>

        <div className="manager-header-content">

          <p className="manager-eyebrow">
            DELIVERY OPERATIONS
          </p>

          <h1>
            Dispatch Command Center
          </h1>

          <p className="manager-subtitle">
            Logistics Optimization &amp; Strategy
          </p>

          <p className="manager-welcome">
            Welcome back,{" "}
            <strong>
              {user?.username || "Manager"}
            </strong>
            . Monitor delivery operations and
            coordinate active missions from one place.
          </p>

        </div>

      </section>


      {/* =========================
          STATISTICS
         ========================= */}

      <section className="manager-stats-grid">

        <div className="manager-stat-card">

          <div className="manager-stat-icon">
            ▣
          </div>

          <div className="manager-stat-content">

            <span>
              TOTAL VOLUME
            </span>

            <strong>
              {totalVolume}
            </strong>

            <p>
              Total delivery missions
            </p>

          </div>

        </div>


        <div className="manager-stat-card">

          <div className="manager-stat-icon">
            +
          </div>

          <div className="manager-stat-content">

            <span>
              NEW SHIPMENTS
            </span>

            <strong>
              {newShipments}
            </strong>

            <p>
              Awaiting dispatch
            </p>

          </div>

        </div>


        <div className="manager-stat-card">

          <div className="manager-stat-icon">
            →
          </div>

          <div className="manager-stat-content">

            <span>
              ONGOING ROUTES
            </span>

            <strong>
              {ongoingRoutes}
            </strong>

            <p>
              Currently in progress
            </p>

          </div>

        </div>


        <div className="manager-stat-card">

          <div className="manager-stat-icon">
            ✓
          </div>

          <div className="manager-stat-content">

            <span>
              DELIVERED ROUTES
            </span>

            <strong>
              {deliveredRoutes}
            </strong>

            <p>
              Successfully completed
            </p>

          </div>

        </div>

      </section>


      {/* =========================
          SECONDARY INFORMATION
         ========================= */}

      <section className="manager-summary-row">

        <div className="manager-summary-card">

          <div>
            <span className="manager-summary-label">
              CURRENT OPERATIONS
            </span>

            <h2>
              {ongoingRoutes}
            </h2>

            <p>
              Missions are currently being
              processed by the courier fleet.
            </p>
          </div>

          <div className="manager-summary-number">
            {ongoingRoutes}
          </div>

        </div>


        <div className="manager-summary-card">

          <div>
            <span className="manager-summary-label">
              CANCELLED ROUTES
            </span>

            <h2>
              {cancelledRoutes}
            </h2>

            <p>
              Routes that require operational
              attention or review.
            </p>
          </div>

          <div className="manager-summary-number">
            {cancelledRoutes}
          </div>

        </div>

      </section>


      {/* =========================
          STRATEGIC OVERSIGHT
         ========================= */}

      <section className="strategic-card">

        <div className="strategic-content">

          <p className="strategic-label">
            STRATEGIC OVERSIGHT
          </p>

          <h2>
            Optimize Hyper-Local Logistics
          </h2>

          <p>
            Optimize hyper-local logistics by
            orchestrating fleet deployment and
            monitoring real-time delivery throughput
            to ensure target SLA compliance.
          </p>

        </div>

      </section>


      {/* =========================
          QUICK ACTIONS
         ========================= */}

      <section className="manager-actions">

        <div className="manager-actions-heading">

          <div>
            <p>
              OPERATIONS
            </p>

            <h2>
              Quick Access
            </h2>
          </div>

        </div>


        <div className="manager-action-grid">

          <Link
            to="/tasks"
            className="manager-action-card"
          >

            <div className="manager-action-icon">
              ≡
            </div>

            <div>
              <span>
                DELIVERY OPERATIONS
              </span>

              <h3>
                Logistics Optimization Queue
              </h3>

              <p>
                View, assign, reassign and monitor
                delivery tasks.
              </p>

              <strong>
                Open Delivery Tasks →
              </strong>
            </div>

          </Link>


          <div className="manager-action-card manager-action-info">

            <div className="manager-action-icon">
              ◉
            </div>

            <div>
              <span>
                FLEET STATUS
              </span>

              <h3>
                Active Operations
              </h3>

              <p>
                {ongoingRoutes} routes are currently
                active across the delivery network.
              </p>

              <strong>
                System Operational
              </strong>
            </div>

          </div>

        </div>

      </section>

    </main>
  );
}

export default ManagerDashboard;