import React, { useEffect, useState } from "react";
import api from "../../services/api";

import "./ManagerHome.css";

function ManagerHome() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadTasks = async () => {
      try {
        const response = await api.get("/api/tasks/all");

        const data = response.data;

        const list = Array.isArray(data)
          ? data
          : data?.content || [];

        setTasks(list);
      } catch (error) {
        console.error(
          "Unable to load manager dashboard:",
          error
        );

        setTasks([]);
      } finally {
        setLoading(false);
      }
    };

    loadTasks();
  }, []);

  const totalMissions = tasks.length;

  const newOperations = tasks.filter(
    (task) => task.status === "OPEN"
  ).length;

  const activeMissions = tasks.filter(
    (task) =>
      task.status === "PENDING" ||
      task.status === "PICKED_UP"
  ).length;

  const failedRoutes = tasks.filter(
    (task) => task.status === "CANCELLED"
  ).length;

  return (
    <main className="manager-home-page">

      {/* =========================
          HEADER
         ========================= */}

      <section className="manager-home-header">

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


      {/* =========================
          STATISTICS
         ========================= */}

      <section className="manager-stats-grid">

        <div className="manager-stat-card">
          <span>
            TOTAL MISSIONS
          </span>

          <strong>
            {loading ? "—" : totalMissions}
          </strong>
        </div>


        <div className="manager-stat-card">
          <span>
            NEW OPERATIONS
          </span>

          <strong>
            {loading ? "—" : newOperations}
          </strong>
        </div>


        <div className="manager-stat-card">
          <span>
            ON-HAND MISSIONS
          </span>

          <strong>
            {loading ? "—" : activeMissions}
          </strong>
        </div>


        <div className="manager-stat-card">
          <span>
            FAILED ROUTES
          </span>

          <strong>
            {loading ? "—" : failedRoutes}
          </strong>
        </div>

      </section>


      {/* =========================
          STRATEGIC OVERSIGHT
         ========================= */}

      <section className="manager-oversight-card">

        <div className="manager-oversight-content">

          <p className="manager-oversight-label">
            STRATEGIC OVERSIGHT
          </p>

          <p className="manager-oversight-text">
            Optimize hyper-local logistics by
            orchestrating fleet deployment and
            monitoring real-time delivery throughput
            to ensure target SLA compliance.
          </p>

        </div>

      </section>

    </main>
  );
}

export default ManagerHome;