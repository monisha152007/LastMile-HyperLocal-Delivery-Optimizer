import React, { useEffect, useState } from "react";
import adminService from "../../services/adminService";
import EmptyState from "../common/EmptyState";
import "./SystemAuditLog.css";

function SystemAuditLog() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadAuditTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await adminService.getAuditTasks();

      const list = Array.isArray(data)
        ? data
        : data?.content || [];

      setTasks(list);
    } catch (err) {
      console.error(
        "Failed to load system audit log:",
        err
      );

      setError(
        err.response?.data?.message ||
          err.response?.data ||
          err.message ||
          "Unable to load system audit log."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadAuditTasks();
  }, []);

  if (loading) {
    return (
      <section className="system-audit-page">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading System Audit Log...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="system-audit-page">
      <div className="page-header">
        <div>
          <p className="eyebrow">
            ADMINISTRATION
          </p>

          <h1>System Audit Log</h1>

          <p className="page-description">
            Comprehensive historical oversight of all
            logistics missions.
          </p>
        </div>
      </div>

      {error ? (
        <div className="error-panel">
          {String(error)}
        </div>
      ) : tasks.length === 0 ? (
        <EmptyState message="No audit records found." />
      ) : (
        <div className="table-card">
          <div className="table-wrapper">
            <table className="task-table">
              <thead>
                <tr>
                  <th>Task ID</th>
                  <th>Parcel Name</th>
                  <th>Merchant Info</th>
                  <th>Courier Info</th>
                  <th>Pickup</th>
                  <th>Destination</th>
                  <th>Weight</th>
                  <th>Status</th>
                </tr>
              </thead>

              <tbody>
                {tasks.map((task) => (
                  <tr key={task.id}>
                    <td>
                      #{task.id}
                    </td>

                    <td className="task-id">
                      {task.parcelName ||
                        task.name ||
                        "—"}
                    </td>

                    <td>
                      {task.merchantName ||
                        task.merchant?.username ||
                        task.merchant?.name ||
                        "—"}
                    </td>

                    <td>
                      {task.courierName ||
                        task.courier?.username ||
                        task.courier?.name ||
                        "—"}
                    </td>

                    <td>
                      {task.pickupLocation || "—"}
                    </td>

                    <td>
                      {task.deliveryLocation ||
                        task.destination ||
                        "—"}
                    </td>

                    <td>
                      {task.packageWeightKg ??
                        task.weight ??
                        "—"}

                      {(
                        task.packageWeightKg != null ||
                        task.weight != null
                      )
                        ? " kg"
                        : ""}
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