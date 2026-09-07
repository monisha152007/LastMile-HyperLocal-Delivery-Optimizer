import React, { useEffect, useState } from "react";
import api from "../../services/api";
import EmptyState from "../common/EmptyState";

function CourierDashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState(null);

  const loadMyTasks = async () => {
    try {
      setLoading(true);
      setError("");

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
          "Unable to load your assignments."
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
      setUpdatingId(taskId);

      await api.put(
        `/api/tasks/${taskId}/status`,
        null,
        {
          params: {
            status: status,
          },
        }
      );

      await loadMyTasks();
    } catch (err) {
      alert(
        err.response?.data?.message ||
          err.response?.data ||
          "Unable to update delivery status."
      );
    } finally {
      setUpdatingId(null);
    }
  };

  const getMerchantName = (task) => {
    if (typeof task.merchantName === "string") {
      return task.merchantName;
    }

    if (
      task.merchant &&
      typeof task.merchant === "object"
    ) {
      return (
        task.merchant.username ||
        task.merchant.name ||
        task.merchant.email ||
        "Merchant"
      );
    }

    if (
      task.store &&
      typeof task.store === "object"
    ) {
      return (
        task.store.name ||
        task.store.storeName ||
        "Store"
      );
    }

    return task.merchantName || "Merchant";
  };

  const getStatusClass = (status) => {
    if (!status) {
      return "status-pending";
    }

    return `status-${String(status).toLowerCase()}`;
  };

  const getAction = (task) => {
    const status = task.status;

    if (
      status === "OPEN" ||
      status === "PENDING"
    ) {
      return (
        <button
          type="button"
          className="courier-action-button"
          disabled={updatingId === task.id}
          onClick={() =>
            updateStatus(task.id, "PICKED_UP")
          }
        >
          {updatingId === task.id
            ? "Updating..."
            : "Pick Up"}
        </button>
      );
    }

    if (status === "PICKED_UP") {
      return (
        <button
          type="button"
          className="courier-action-button"
          disabled={updatingId === task.id}
          onClick={() =>
            updateStatus(task.id, "COMPLETED")
          }
        >
          {updatingId === task.id
            ? "Updating..."
            : "Complete"}
        </button>
      );
    }

    if (status === "COMPLETED") {
      return (
        <span className="delivered-text">
          DELIVERED
        </span>
      );
    }

    if (status === "CANCELLED") {
      return (
        <span className="cancelled-text">
          CANCELLED
        </span>
      );
    }

    return "—";
  };

  return (
    <section className="page-section courier-assignments">

      <div className="page-header courier-header">
        <div>
          <p className="eyebrow courier-eyebrow">
            FIELD OPERATIONS
          </p>

          <h1>Courier Mission Control</h1>

          <p className="page-description">
            On-field logistics execution & assignment tracking
            (historical data included).
          </p>
        </div>
      </div>

      <div className="assignments-card">

        <h2>My Assignments</h2>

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
        ) : tasks.length === 0 ? (
          <EmptyState
            message="No delivery assignments found."
          />
        ) : (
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
                      {getMerchantName(task)}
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
                      {task.packageWeightKg !==
                      undefined &&
                      task.packageWeightKg !==
                      null
                        ? `${task.packageWeightKg} kg`
                        : "—"}
                    </td>

                    <td>
                      <span
                        className={`status-badge ${getStatusClass(
                          task.status
                        )}`}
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