import React, { useEffect, useState } from "react";
import api from "../../services/api";

function ManagerDashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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
      console.error("Failed to load dashboard:", err);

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

  if (loading) {
    return (
      <section className="page-section">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading Command Center...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="page-section">
        <div className="page-header">
          <div>
            <p className="eyebrow">
              DELIVERY OPERATIONS
            </p>

            <h1>Dispatch Command Center</h1>

            <p className="page-description">
              Logistics Optimization &amp; Strategy
            </p>
          </div>
        </div>

        <div className="error-panel">
          {String(error)}
        </div>
      </section>
    );
  }

  return (
    <section className="page-section manager-home">

      {/* HEADER */}

      <div className="page-header">

        <div>
          <p className="eyebrow">
            DELIVERY OPERATIONS
          </p>

          <h1>
            Dispatch Command Center
          </h1>

          <p className="page-description">
            Logistics Optimization &amp; Strategy
          </p>
        </div>

      </div>

      {/* STAT CARDS */}

      <div className="manager-stats-grid">

        <div className="manager-stat-card">

          <div className="manager-stat-line"></div>

          <div>
            <p className="manager-stat-label">
              TOTAL VOLUME
            </p>

            <strong>
              {totalVolume}
            </strong>
          </div>

        </div>

        <div className="manager-stat-card">

          <div className="manager-stat-line"></div>

          <div>
            <p className="manager-stat-label">
              NEW SHIPMENTS
            </p>

            <strong>
              {newShipments}
            </strong>
          </div>

        </div>

        <div className="manager-stat-card">

          <div className="manager-stat-line"></div>

          <div>
            <p className="manager-stat-label">
              ONGOING ROUTES
            </p>

            <strong>
              {ongoingRoutes}
            </strong>
          </div>

        </div>

        <div className="manager-stat-card">

          <div className="manager-stat-line"></div>

          <div>
            <p className="manager-stat-label">
              DELIVERED ROUTES
            </p>

            <strong>
              {deliveredRoutes}
            </strong>
          </div>

        </div>

      </div>

      {/* STRATEGIC OVERSIGHT */}

      <div className="strategic-card">

        <h2>
          Strategic Oversight
        </h2>

        <p>
          Optimize hyper-local logistics by orchestrating
          fleet deployment and monitoring real-time delivery
          throughput to ensure target SLA compliance.
        </p>

      </div>

    </section>
  );
}

export default ManagerDashboard;