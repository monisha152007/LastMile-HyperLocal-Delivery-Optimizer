import React, { useEffect, useState } from "react";
import axios from "axios";
import EmptyState from "../common/EmptyState";

function SystemAuditLog() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("http://localhost:8081/api/admin/tasks")
      .then((response) => {
        const data = response.data;

        if (Array.isArray(data)) {
          setTasks(data);
        } else {
          setTasks(data.content || []);
        }
      })
      .catch((err) => {
        console.error(err);
        setError("Unable to load system audit log.");
      })
      .finally(() => {
        setLoading(false);
      });
  }, []);

  if (loading) {
    return (
      <section className="page-section">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading System Audit Log...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="page-section">
        <div className="error-panel">{error}</div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <p className="eyebrow">ADMINISTRATION</p>
          <h1>System Audit Log</h1>
          <p className="page-description">
            Comprehensive historical oversight of all logistics missions.
          </p>
        </div>
      </div>

      {tasks.length === 0 ? (
        <EmptyState message="No logistics audit records found." />
      ) : (
        <div className="audit-table-container">
          <div className="table-wrapper">
            <table className="audit-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>PARCEL</th>
                  <th>MERCHANT</th>
                  <th>COURIER</th>
                  <th>PICKUP</th>
                  <th>DESTINATION</th>
                  <th>WEIGHT</th>
                  <th>STATUS</th>
                </tr>
              </thead>

              <tbody>
                {tasks.map((task) => (
                  <tr key={task.id}>
                    <td>{task.id}</td>

                    <td>
                      {task.parcelName || task.name || "—"}
                    </td>

                    <td>
                      {task.merchantName || "—"}
                    </td>

                    <td>
                      {task.courierName || "—"}
                    </td>

                    <td>
                      {task.pickupLocation || "—"}
                    </td>

                    <td>
                      {task.deliveryLocation || "—"}
                    </td>

                    <td>
                      {task.packageWeightKg
                        ? `${task.packageWeightKg} kg`
                        : "—"}
                    </td>

                    <td>
                      <span
                        className={`audit-status audit-status-${(
                          task.status || "unknown"
                        ).toLowerCase()}`}
                      >
                        {task.status || "UNKNOWN"}
                      </span>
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

export default SystemAuditLog;