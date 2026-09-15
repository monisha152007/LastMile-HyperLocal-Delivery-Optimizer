import React, { useEffect, useState } from "react";
import merchantService from "../../services/merchantService";
import EmptyState from "../common/EmptyState";
import "./MyOrders.css";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState(null);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await merchantService.getMyTasks();

      const list = Array.isArray(data)
        ? data
        : data?.content || [];

      setOrders(list);
    } catch (err) {
      console.error("Failed to load orders:", err);

      setError(
        err.response?.data?.message ||
          err.response?.data ||
          err.message ||
          "Unable to load your orders."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (task) => {
    const parcelName =
      task?.parcelName ||
      task?.name ||
      `Task #${task?.id}`;

    const confirmed = window.confirm(
      `Are you sure you want to delete "${parcelName}"? This action cannot be undone.`
    );

    if (!confirmed) {
      return;
    }

    try {
      setDeletingId(task.id);
      setError("");

      await merchantService.deleteTask(task.id);

      await loadOrders();
    } catch (err) {
      console.error("Failed to delete order:", err);

      setError(
        err.response?.data?.message ||
          err.response?.data ||
          err.message ||
          "Unable to delete this parcel."
      );
    } finally {
      setDeletingId(null);
    }
  };

  // Safely display store/merchant objects
  const getStoreName = (task) => {
    if (!task) return "—";

    if (typeof task.store === "string") {
      return task.store;
    }

    if (task.store?.name) {
      return task.store.name;
    }

    if (task.store?.storeName) {
      return task.store.storeName;
    }

    if (task.merchantStore?.name) {
      return task.merchantStore.name;
    }

    if (task.merchant?.name) {
      return task.merchant.name;
    }

    if (typeof task.merchantName === "string") {
      return task.merchantName;
    }

    return "—";
  };

  const getCourierName = (task) => {
    if (!task) return "—";

    if (typeof task.courier === "string") {
      return task.courier;
    }

    if (task.courier?.username) {
      return task.courier.username;
    }

    if (task.courier?.name) {
      return task.courier.name;
    }

    if (typeof task.courierName === "string") {
      return task.courierName;
    }

    return "Not Assigned";
  };

  const getStatusClass = (status) => {
    return `status-badge status-${String(
      status || ""
    ).toLowerCase()}`;
  };

  if (loading) {
    return (
      <section className="page-section">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Syncing Order Books...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">

      {/* HEADER */}

      <div className="page-header">
        <div>
          <p className="eyebrow">
            MERCHANT OPERATIONS
          </p>

          <h1>
            Merchant Order Management
          </h1>

          <p className="page-description">
            Comprehensive tracking of all hyper-local
            logistics operations including completed missions.
          </p>
        </div>
      </div>

      {/* ERROR */}

      {error && (
        <div className="error-panel">
          {String(error)}
        </div>
      )}

      {/* EMPTY */}

      {!error && orders.length === 0 ? (
        <EmptyState
          message="No delivery orders found."
        />
      ) : !error ? (

        <div className="merchant-orders-card">

          <div className="merchant-table-wrapper">

            <table className="merchant-orders-table">

              <thead>

                <tr>
                  <th>Task ID</th>
                  <th>Parcel Name</th>
                  <th>Merchant/Outlet</th>
                  <th>Pickup Address</th>
                  <th>Destination Address</th>
                  <th>Weight</th>
                  <th>Status</th>
                  <th>Courier Info</th>
                  <th>Actions</th>
                </tr>

              </thead>

              <tbody>

                {orders.map((task) => (

                  <tr key={task.id}>

                    {/* TASK ID */}

                    <td>
                      {task.id ?? "—"}
                    </td>

                    {/* PARCEL */}

                    <td className="parcel-name">
                      {task.parcelName ||
                        task.name ||
                        "—"}
                    </td>

                    {/* STORE */}

                    <td>
                      {getStoreName(task)}
                    </td>

                    {/* PICKUP */}

                    <td>
                      {task.pickupLocation ||
                        task.pickupAddress ||
                        "—"}
                    </td>

                    {/* DESTINATION */}

                    <td>
                      {task.deliveryLocation ||
                        task.destinationAddress ||
                        "—"}
                    </td>

                    {/* WEIGHT */}

                    <td>
                      {task.packageWeightKg ??
                        task.weight ??
                        "—"}

                      {(
                        task.packageWeightKg ??
                        task.weight
                      ) !== undefined &&
                        " kg"}
                    </td>

                    {/* STATUS */}

                    <td>

                      <span
                        className={getStatusClass(
                          task.status
                        )}
                      >
                        {task.status ||
                          "UNKNOWN"}
                      </span>

                    </td>

                    {/* COURIER */}

                    <td>
                      {getCourierName(task)}
                    </td>

                    {/* DELETE */}

                    <td className="order-action-cell">

                      <button
                        type="button"
                        className="delete-order-button"
                        onClick={() =>
                          handleDelete(task)
                        }
                        disabled={deletingId === task.id}
                      >
                        {deletingId === task.id
                          ? "Deleting..."
                          : "Delete"}
                      </button>

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      ) : null}

    </section>
  );
}

export default MyOrders;