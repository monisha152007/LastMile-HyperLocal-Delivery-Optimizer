import React, { useEffect, useState } from "react";
import api from "../../services/api";
import "./CourierDashboard.css";
function CourierDashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get("/api/couriers/my-tasks");

      const data = response.data;

      setTasks(
        Array.isArray(data)
          ? data
          : data?.content || []
      );
    } catch (err) {
      console.error(err);

      setError(
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to load assignments."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTasks();
  }, []);

  const updateStatus = async (id, status) => {
    try {
      await api.put(
        `/api/tasks/${id}/status`,
        null,
        {
          params: {
            status: status
          }
        }
      );

      await loadTasks();
    } catch (err) {
      alert(
        err.response?.data?.message ||
        err.response?.data ||
        "Unable to update status."
      );
    }
  };

  const getAction = (task) => {
    if (
      task.status === "OPEN" ||
      task.status === "PENDING"
    ) {
      return (
        <button
          type="button"
          className="courier-action-button"
          onClick={() =>
            updateStatus(task.id, "PICKED_UP")
          }
        >
          Pick Up
        </button>
      );
    }

    if (task.status === "PICKED_UP") {
      return (
        <button
          type="button"
          className="courier-action-button"
          onClick={() =>
            updateStatus(task.id, "COMPLETED")
          }
        >
          Complete
        </button>
      );
    }

    if (task.status === "COMPLETED") {
      return (
        <span className="delivered-text">
          DELIVERED
        </span>
      );
    }

    if (task.status === "CANCELLED") {
      return (
        <span className="cancelled-text">
          CANCELLED
        </span>
      );
    }

    return "-";
  };

  return (
    <section className="page-section">

      <div className="page-header">

        <div>
          <p className="eyebrow">
            FIELD OPERATIONS
          </p>

          <h1>
            Courier Mission Control
          </h1>

          <p className="page-description">
            On-field logistics execution & assignment
            tracking (historical data included).
          </p>
        </div>

      </div>

      <div className="assignments-card">

        <h2>
          My Assignments
        </h2>

        {loading && (
          <div className="loading-state">
            <div className="spinner"></div>

            <p>
              Loading Assigned Deliveries...
            </p>
          </div>
        )}

        {!loading && error && (
          <div className="error-panel">
            {String(error)}
          </div>
        )}

        {!loading &&
          !error &&
          tasks.length === 0 && (
            <div className="empty-state">
              <p>
                No delivery assignments found.
              </p>
            </div>
          )}

        {!loading &&
          !error &&
          tasks.length > 0 && (

            <div className="table-wrapper">

              <table className="courier-table">

                <thead>
                  <tr>
                    <th>TASK ID</th>
                    <th>PARCEL NAME</th>
                    <th>MERCHANT INFO</th>
                    <th>PICKUP LOCATION</th>
                    <th>DESTINATION ADDRESS</th>
                    <th>WEIGHT</th>
                    <th>STATUS</th>
                    <th>ACTIONS</th>
                  </tr>
                </thead>

                <tbody>

                  {tasks.map((task) => (

                    <tr key={task.id}>

                      <td>
                        {task.id}
                      </td>

                      <td className="parcel-name">
                        {task.parcelName ||
                          task.name ||
                          "Delivery Parcel"}
                      </td>

                      <td>
                        {task.merchantName ||
                          task.merchant?.username ||
                          task.store?.name ||
                          "Merchant"}
                      </td>

                      <td>
                        {task.pickupLocation || "-"}
                      </td>

                      <td>
                        {task.deliveryLocation || "-"}
                      </td>

                      <td>
                        {task.packageWeightKg ??
                          "-"}{" "}
                        kg
                      </td>

                      <td>
                        <span
                          className={
                            `status-badge status-` +
                            String(
                              task.status || ""
                            ).toLowerCase()
                          }
                        >
                          {task.status ||
                            "UNKNOWN"}
                        </span>
                      </td>

                      <td className="action-cell">
                        {getAction(task)}
                      </td>

                    </tr>

                  ))}

                </tbody>

              </table>

            </div>

          )}

      </div>

    </section>
  );
}

export default CourierDashboard;