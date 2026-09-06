import React, { useEffect, useState } from "react";
import api from "../../services/api";
import EmptyState from "../common/EmptyState";
import CapacityBar from "../common/CapacityBar";

function CourierDashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadMyTasks = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get(
        "/api/couriers/my-tasks"
      );

      const data = response.data;

      setTasks(
        Array.isArray(data)
          ? data
          : data?.content || []
      );
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          err.message ||
          "Unable to load your delivery tasks."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadMyTasks();
  }, []);

  const updateStatus = async (taskId, status) => {
    try {
      await api.put(
        `/api/tasks/${taskId}/status?status=${status}`
      );

      await loadMyTasks();
    } catch (err) {
      alert(
        err.response?.data?.message ||
          "Unable to update delivery status."
      );
    }
  };

  const completedTasks = tasks.filter(
    (task) => task.status === "COMPLETED"
  ).length;

  const totalTasks = tasks.length;

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <p className="eyebrow">
            FIELD OPERATIONS
          </p>

          <h1>
            Courier Dashboard
          </h1>

          <p className="page-description">
            Manage your assigned deliveries and update
            delivery status.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>

          <p>
            Loading Assigned Deliveries...
          </p>
        </div>
      ) : error ? (
        <div className="error-panel">
          {String(error)}
        </div>
      ) : (
        <>
          <div className="stats-grid">

            <div className="stat-card">
              <span className="stat-label">
                ASSIGNED TASKS
              </span>

              <strong>
                {totalTasks}
              </strong>
            </div>

            <div className="stat-card">
              <span className="stat-label">
                COMPLETED
              </span>

              <strong>
                {completedTasks}
              </strong>
            </div>

            <div className="stat-card">
              <span className="stat-label">
                REMAINING
              </span>

              <strong>
                {totalTasks - completedTasks}
              </strong>
            </div>

            <div className="stat-card">
              <span className="stat-label">
                CAPACITY
              </span>

              <CapacityBar
                value={
                  totalTasks - completedTasks
                }
                max={10}
              />
            </div>

          </div>

          {tasks.length === 0 ? (
            <EmptyState
              message="No deliveries are currently assigned to you."
            />
          ) : (
            <div className="table-card">

              <div className="table-wrapper">

                <table className="task-table">

                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Pickup</th>
                      <th>Delivery</th>
                      <th>Weight</th>
                      <th>Status</th>
                      <th>Action</th>
                    </tr>
                  </thead>

                  <tbody>

                    {tasks.map((task) => (
                      <tr key={task.id}>

                        <td>
                          #{task.id}
                        </td>

                        <td>
                          {task.pickupLocation || "—"}
                        </td>

                        <td>
                          {task.deliveryLocation || "—"}
                        </td>

                        <td>
                          {task.packageWeightKg ?? "—"} kg
                        </td>

                        <td>
                          <span
                            className={`status-badge status-${String(
                              task.status || ""
                            ).toLowerCase()}`}
                          >
                            {task.status || "UNKNOWN"}
                          </span>
                        </td>

                        <td>

                          {task.status === "ASSIGNED" && (
                            <button
                              type="button"
                              className="small-button"
                              onClick={() =>
                                updateStatus(
                                  task.id,
                                  "PICKED_UP"
                                )
                              }
                            >
                              Pick Up
                            </button>
                          )}

                          {task.status === "PICKED_UP" && (
                            <button
                              type="button"
                              className="small-button"
                              onClick={() =>
                                updateStatus(
                                  task.id,
                                  "IN_TRANSIT"
                                )
                              }
                            >
                              Start Delivery
                            </button>
                          )}

                          {task.status === "IN_TRANSIT" && (
                            <button
                              type="button"
                              className="small-button"
                              onClick={() =>
                                updateStatus(
                                  task.id,
                                  "COMPLETED"
                                )
                              }
                            >
                              Complete
                            </button>
                          )}

                          {task.status === "COMPLETED" && (
                            <span className="completed-text">
                              Delivered
                            </span>
                          )}

                        </td>

                      </tr>
                    ))}

                  </tbody>

                </table>

              </div>

            </div>
          )}
        </>
      )}
    </section>
  );
}

export default CourierDashboard;