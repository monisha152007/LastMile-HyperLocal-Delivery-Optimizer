import React, { useEffect, useState } from "react";
import merchantService from "../../services/merchantService";
import EmptyState from "../common/EmptyState";
import "./MyOrders.css";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [deletingId, setDeletingId] = useState(null);
  const [editingId, setEditingId] = useState(null);

  const [editForm, setEditForm] = useState({
    parcelName: "",
    pickupLocation: "",
    deliveryLocation: "",
    packageWeightKg: "",
  });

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

  const handleEditClick = (task) => {
    setEditingId(task.id);

    setEditForm({
      parcelName: task.parcelName || task.name || "",
      pickupLocation:
        task.pickupLocation ||
        task.pickupAddress ||
        "",
      deliveryLocation:
        task.deliveryLocation ||
        task.destinationAddress ||
        "",
      packageWeightKg:
        task.packageWeightKg ??
        task.weight ??
        "",
    });

    setError("");
  };

  const handleEditChange = (event) => {
    const { name, value } = event.target;

    setEditForm((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleEditSubmit = async (event) => {
    event.preventDefault();

    if (!editForm.parcelName.trim()) {
      setError("Parcel name is required.");
      return;
    }

    if (!editForm.pickupLocation.trim()) {
      setError("Pickup location is required.");
      return;
    }

    if (!editForm.deliveryLocation.trim()) {
      setError("Destination address is required.");
      return;
    }

    if (
      editForm.packageWeightKg === "" ||
      Number(editForm.packageWeightKg) <= 0
    ) {
      setError("Package weight must be greater than 0.");
      return;
    }

    try {
      setError("");

      await merchantService.updateTask(editingId, {
        parcelName: editForm.parcelName.trim(),
        pickupLocation: editForm.pickupLocation.trim(),
        deliveryLocation: editForm.deliveryLocation.trim(),
        packageWeightKg: Number(editForm.packageWeightKg),
      });

      setEditingId(null);

      await loadOrders();
    } catch (err) {
      console.error("Failed to update order:", err);

      setError(
        err.response?.data?.message ||
          err.response?.data ||
          err.message ||
          "Unable to update this parcel."
      );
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

  const canModify = (status) => {
    return (
      status !== "COMPLETED" &&
      status !== "CANCELLED"
    );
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

      {error && (
        <div className="error-panel">
          {String(error)}
        </div>
      )}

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

                    <td>
                      {task.id ?? "—"}
                    </td>

                    <td className="parcel-name">
                      {task.parcelName ||
                        task.name ||
                        "—"}
                    </td>

                    <td>
                      {getStoreName(task)}
                    </td>

                    <td>
                      {task.pickupLocation ||
                        task.pickupAddress ||
                        "—"}
                    </td>

                    <td>
                      {task.deliveryLocation ||
                        task.destinationAddress ||
                        "—"}
                    </td>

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

                    <td>
                      {getCourierName(task)}
                    </td>

                    <td className="order-action-cell">

                      {canModify(task.status) ? (
                        <div className="order-action-buttons">

                          <button
                            type="button"
                            className="edit-order-button"
                            onClick={() =>
                              handleEditClick(task)
                            }
                            disabled={
                              deletingId === task.id
                            }
                          >
                            Edit
                          </button>

                          <button
                            type="button"
                            className="delete-order-button"
                            onClick={() =>
                              handleDelete(task)
                            }
                            disabled={
                              deletingId === task.id
                            }
                          >
                            {deletingId === task.id
                              ? "Deleting..."
                              : "Delete"}
                          </button>

                        </div>
                      ) : (
                        <span className="locked-order-text">
                          Locked
                        </span>
                      )}

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>

      ) : null}

      {/* EDIT MODAL */}

      {editingId !== null && (
        <div
          className="edit-modal-overlay"
          onClick={() => setEditingId(null)}
        >
          <div
            className="edit-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            <div className="edit-modal-header">
              <div>
                <p className="eyebrow">
                  MERCHANT OPERATIONS
                </p>

                <h2>Edit Parcel</h2>

                <p>
                  Update the delivery information below.
                </p>
              </div>

              <button
                type="button"
                className="edit-modal-close"
                onClick={() =>
                  setEditingId(null)
                }
              >
                ×
              </button>
            </div>

            <form
              className="edit-parcel-form"
              onSubmit={handleEditSubmit}
            >

              <div className="edit-form-group">
                <label htmlFor="edit-parcel-name">
                  Parcel Name
                </label>

                <input
                  id="edit-parcel-name"
                  name="parcelName"
                  type="text"
                  value={editForm.parcelName}
                  onChange={handleEditChange}
                  placeholder="e.g., Artisanal Bread"
                  required
                />
              </div>

              <div className="edit-form-group">
                <label htmlFor="edit-pickup-location">
                  Pickup Location
                </label>

                <input
                  id="edit-pickup-location"
                  name="pickupLocation"
                  type="text"
                  value={editForm.pickupLocation}
                  onChange={handleEditChange}
                  placeholder="Full pickup coordinates"
                  required
                />
              </div>

              <div className="edit-form-group">
                <label htmlFor="edit-delivery-location">
                  Destination Address
                </label>

                <input
                  id="edit-delivery-location"
                  name="deliveryLocation"
                  type="text"
                  value={editForm.deliveryLocation}
                  onChange={handleEditChange}
                  placeholder="Full drop-off coordinates"
                  required
                />
              </div>

              <div className="edit-form-group">
                <label htmlFor="edit-package-weight">
                  Package Weight (kg)
                </label>

                <input
                  id="edit-package-weight"
                  name="packageWeightKg"
                  type="number"
                  min="0.01"
                  step="0.01"
                  value={editForm.packageWeightKg}
                  onChange={handleEditChange}
                  required
                />
              </div>

              <div className="edit-modal-actions">

                <button
                  type="button"
                  className="cancel-edit-button"
                  onClick={() =>
                    setEditingId(null)
                  }
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="save-edit-button"
                >
                  Save Changes
                </button>

              </div>

            </form>

          </div>
        </div>
      )}

    </section>
  );
}

export default MyOrders;