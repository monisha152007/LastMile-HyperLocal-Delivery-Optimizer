import React, { useEffect, useState } from "react";
import axios from "axios";
import EmptyState from "../common/EmptyState";

function AdminAuditLog() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadAuditTasks = async () => {
    setLoading(true);
    setError("");

    try {
      /*
       * Backend endpoint from AdminController:
       * GET /api/admin/tasks
       */
      const response = await axios.get(
        "http://localhost:8081/api/admin/tasks"
      );

      const data = response.data;

      const list = Array.isArray(data)
        ? data
        : data?.content || [];

      setTasks(list);
    } catch (err) {
      console.error(
        "Failed to load audit log:",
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

  return (
    <section className="page-section">
      <div className="page-header audit-header">
        <div className="audit-title-wrapper">
          <div className="audit-title-line"></div>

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
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>

          <p>
            Loading System Audit Log...
          </p>
        </div>
      ) : error ? (
        <div className="error-panel">
          {String(error)}
        </div>
      ) : tasks.length === 0 ? (
        <EmptyState
          message="No logistics audit records found."
        />
      ) : (
        <div className="audit-table-container">
          <div className="table-wrapper">
            <table className="audit-table">
              <thead>
                <tr>
                  <th>TASK ID</th>
                  <th>PARCEL NAME</th>
                  <th>MERCHANT INFO</th>
                  <th>COURIER INFO</th>
                  <th>PICKUP</th>
                  <th>DESTINATION</th>
                  <th>WEIGHT</th>
                  <th>STATUS</th>
                </tr>
              </thead>

              <tbody>
                {tasks.map((task) => (
                  <tr key={task.id}>
                    <td>
                      {task.id}
                    </td>

                    <td className="audit-parcel">
                      {task.parcelName ||
                        task.name ||
                        "—"}
                    </td>

                    <td>
                      {task.merchantName ||
                        "—"}
                    </td>

                    <td>
                      {task.courierName ||
                        "—"}
                    </td>

                    <td>
                      {task.pickupLocation ||
                        "—"}
                    </td>

                    <td>
                      {task.deliveryLocation ||
                        "—"}
                    </td>

                    <td>
                      {task.packageWeightKg ??
                        "—"}{" "}
                      kg
                    </td>

                    <td>
                      <span
                        className={`audit-status audit-status-${String(
                          task.status || ""
                        ).toLowerCase()}`}
                      >
                        {task.status ||
                          "UNKNOWN"}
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

export default AdminAuditLog;