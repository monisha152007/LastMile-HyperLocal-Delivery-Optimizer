import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

function ManagerDashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  const loadTasks = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        "http://localhost:8081/api/tasks/all"
      );

      const data = response.data;

      const list = Array.isArray(data)
        ? data
        : data?.content || [];

      setTasks(list);
    } catch (error) {
      console.error(
        "Unable to load dispatch statistics:",
        error
      );

      setTasks([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const totalMissions = tasks.length;

  const newShipments = tasks.filter(
    (task) =>
      task.status === "OPEN" ||
      task.status === "PENDING"
  ).length;

  const ongoingLogistics = tasks.filter(
    (task) =>
      task.status === "ASSIGNED" ||
      task.status === "PICKED_UP" ||
      task.status === "IN_TRANSIT"
  ).length;

  const deliveredMissions = tasks.filter(
    (task) => task.status === "COMPLETED"
  ).length;

  return (
    <section className="page-section manager-dashboard">
      <div className="page-header">
        <div>
          <p className="eyebrow">
            DISPATCH OPERATIONS
          </p>

          <h1>
            Dispatch Command Center
          </h1>

          <p className="page-description">
            Logistics Optimization &amp; Strategy
          </p>
        </div>
      </div>

      <div className="stats-grid dispatch-stats">
        <div className="stat-card">
          <span className="stat-label">
            TOTAL MISSIONS
          </span>

          <strong>
            {loading ? "—" : totalMissions}
          </strong>
        </div>

        <div className="stat-card">
          <span className="stat-label">
            NEW SHIPMENTS
          </span>

          <strong>
            {loading ? "—" : newShipments}
          </strong>
        </div>

        <div className="stat-card">
          <span className="stat-label">
            ONGOING LOGISTICS
          </span>

          <strong>
            {loading ? "—" : ongoingLogistics}
          </strong>
        </div>

        <div className="stat-card">
          <span className="stat-label">
            DELIVERED MISSIONS
          </span>

          <strong>
            {loading ? "—" : deliveredMissions}
          </strong>
        </div>
      </div>

      <div className="strategic-oversight">
        <p className="module-label">
          STRATEGIC OVERSIGHT
        </p>

        <h2>
          Strategic Oversight
        </h2>

        <p>
          Optimize hyper-local logistics by
          orchestrating fleet deployment and
          monitoring real-time delivery throughput
          to ensure target SLA compliance.
        </p>
      </div>

      <div className="manager-action-card">
        <div>
          <p className="module-label">
            DELIVERY OPERATIONS
          </p>

          <h3>
            Manage Delivery Tasks
          </h3>

          <p>
            Review pending missions, assign couriers,
            and monitor delivery progress.
          </p>
        </div>

        <Link
          to="/tasks"
          className="primary-button"
        >
          Open Delivery Task
        </Link>
      </div>
    </section>
  );
}

export default ManagerDashboard;