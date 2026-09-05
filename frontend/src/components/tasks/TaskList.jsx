import React, { useEffect, useState } from "react";
import axios from "axios";
import EmptyState from "../common/EmptyState";

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const fetchTasks = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get(
        "http://localhost:8081/api/tasks/all"
      );

      const data = response.data;

      // Backend may return either an array or Spring Page object
      const list = Array.isArray(data)
        ? data
        : data?.content || [];

      setTasks(list);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          err.message ||
          "Unable to load delivery tasks."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchTasks();
  }, []);

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <p className="eyebrow">DELIVERY OPERATIONS</p>

          <h1>Logistics Optimization Queue</h1>

          <p className="page-description">
            Monitor and manage delivery tasks.
          </p>
        </div>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading Delivery Tasks...</p>
        </div>
      ) : error ? (
        <div className="error-panel">
          {String(error)}
        </div>
      ) : tasks.length === 0 ? (
        <EmptyState message="No delivery tasks found." />
      ) : (
        <div className="table-card">
          <div className="table-wrapper">
            <table className="task-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Parcel</th>
                  <th>Pickup</th>
                  <th>Delivery</th>
                  <th>Weight</th>
                  <th>Status</th>
                  <th>Priority</th>
                </tr>
              </thead>

              <tbody>
                {tasks.map((task) => (
                  <tr key={task.id}>
                    <td>#{task.id}</td>

                    <td className="task-id">
                      {task.parcelName ||
                        task.name ||
                        `Task ${task.id}`}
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
                      {task.priority || "—"}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}

export default TaskList;