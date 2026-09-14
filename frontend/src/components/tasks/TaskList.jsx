import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";
import "./TaskList.css";
import api from "../../services/api";
import EmptyState from "../common/EmptyState";

function TaskList() {
  const user = useSelector((state) => state.auth.user);

  const [tasks, setTasks] = useState([]);
  const [couriers, setCouriers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [selectedTask, setSelectedTask] = useState(null);
  const [assigning, setAssigning] = useState(false);

  // =========================
  // FETCH ALL TASKS
  // =========================
  const fetchTasks = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await api.get("/api/tasks/all");

      const data = response.data;

      const list = Array.isArray(data)
        ? data
        : data?.content || [];

      setTasks(list);
    } catch (err) {
      console.error("Failed to load tasks:", err);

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

  // =========================
  // FETCH AVAILABLE COURIERS
  // =========================
  const fetchCouriers = async () => {
    try {
      const response = await api.get(
        "/api/tasks/available-couriers"
      );

      const data = response.data;

      const list = Array.isArray(data)
        ? data
        : data?.content || [];

      setCouriers(list);
    } catch (err) {
      console.error(
        "Failed to load available couriers:",
        err
      );

      setCouriers([]);
    }
  };

  // =========================
  // INITIAL LOAD
  // =========================
  useEffect(() => {
    fetchTasks();

    if (user?.role === "DISPATCH_MANAGER") {
      fetchCouriers();
    }
  }, [user?.role]);

  // =========================
  // OPEN ASSIGN MODAL
  // =========================
  const openAssignModal = (task) => {
    setSelectedTask(task);
  };

  // =========================
  // CLOSE ASSIGN MODAL
  // =========================
  const closeAssignModal = () => {
    if (!assigning) {
      setSelectedTask(null);
    }
  };

  // =========================
  // ASSIGN / REASSIGN COURIER
  // =========================
  const handleAssign = async (courierId) => {
    if (!selectedTask || !courierId) {
      return;
    }

    setAssigning(true);

    try {
      await api.put(
        `/api/tasks/${selectedTask.id}/assign`,
        {
          courierId: Number(courierId),
        }
      );

      setSelectedTask(null);

      await fetchTasks();
      await fetchCouriers();
    } catch (err) {
      console.error("Assignment failed:", err);

      alert(
        err.response?.data?.message ||
          err.response?.data ||
          "Unable to assign courier."
      );
    } finally {
      setAssigning(false);
    }
  };

  // =========================
  // STATUS CLASS
  // =========================
  const getStatusClass = (status) => {
    switch (status) {
      case "OPEN":
        return "status-open";

      case "PENDING":
        return "status-pending";

      case "PICKED_UP":
        return "status-picked";

      case "COMPLETED":
        return "status-completed";

      case "CANCELLED":
        return "status-cancelled";

      default:
        return "";
    }
  };

  // =========================
  // LOADING
  // =========================
  if (loading) {
    return (
      <section className="page-section">
        <div className="page-header">
          <p className="eyebrow">
            DELIVERY OPERATIONS
          </p>

          <h1>
            Logistics Optimization Queue
          </h1>

          <p className="page-description">
            Monitor and manage delivery tasks.
          </p>
        </div>

        <div className="loading-state">
          <div className="spinner"></div>

          <p>
            Loading delivery tasks...
          </p>
        </div>
      </section>
    );
  }

  // =========================
  // ERROR
  // =========================
  if (error) {
    return (
      <section className="page-section">
        <div className="page-header">
          <p className="eyebrow">
            DELIVERY OPERATIONS
          </p>

          <h1>
            Logistics Optimization Queue
          </h1>

          <p className="page-description">
            Monitor and manage delivery tasks.
          </p>
        </div>

        <div className="error-panel">
          {String(error)}
        </div>
      </section>
    );
  }

  // =========================
  // MAIN PAGE
  // =========================
  return (
    <section className="page-section">

      <div className="page-header">
        <div>
          <p className="eyebrow">
            DELIVERY OPERATIONS
          </p>

          <h1>
            Logistics Optimization Queue
          </h1>

          <p className="page-description">
            Monitor and manage delivery tasks.
          </p>
        </div>
      </div>

      {/* =========================
          TASK TABLE
      ========================= */}

      {tasks.length === 0 ? (
        <EmptyState
          message="No delivery tasks found."
        />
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
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>

                {tasks.map((task) => (

                  <tr key={task.id}>

                    <td>
                      #{task.id}
                    </td>

                    <td className="parcel-name">
                      {task.parcelName ||
                        task.name ||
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
                        "—"} kg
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

                    <td>

                      {/* ONLY DISPATCH MANAGER */}
                      {user?.role ===
                        "DISPATCH_MANAGER" && (

                        <>

                          {/* OPEN → ASSIGN */}
                          {task.status === "OPEN" && (
                            <button
                              type="button"
                              className="assign-button"
                              onClick={() =>
                                openAssignModal(task)
                              }
                            >
                              Assign
                            </button>
                          )}

                          {/* PENDING → REASSIGN */}
                          {task.status === "PENDING" && (
                            <button
                              type="button"
                              className="reassign-button"
                              onClick={() =>
                                openAssignModal(task)
                              }
                            >
                              Reassign
                            </button>
                          )}

                          {/* PICKED UP */}
                          {task.status === "PICKED_UP" && (
                            <span className="no-action">
                              —
                            </span>
                          )}

                          {/* COMPLETED */}
                          {task.status === "COMPLETED" && (
                            <span className="no-action">
                              —
                            </span>
                          )}

                          {/* CANCELLED */}
                          {task.status === "CANCELLED" && (
                            <span className="no-action">
                              —
                            </span>
                          )}

                        </>
                      )}

                    </td>

                  </tr>

                ))}

              </tbody>

            </table>

          </div>

        </div>
      )}

      {/* =========================
          ASSIGN / REASSIGN MODAL
      ========================= */}

      {selectedTask && (

        <div
          className="modal-overlay"
          onClick={closeAssignModal}
        >

          <div
            className="assign-modal"
            onClick={(e) =>
              e.stopPropagation()
            }
          >

            {/* MODAL HEADER */}

            <div className="modal-header">

              <div>

                <p className="eyebrow">
                  COURIER ASSIGNMENT
                </p>

                <h2>
                  {selectedTask.status ===
                  "PENDING"
                    ? "Reassign Courier"
                    : "Assign Courier"}
                </h2>

                <p>
                  Task #{selectedTask.id}
                </p>

              </div>

              <button
                type="button"
                className="modal-close"
                onClick={closeAssignModal}
                disabled={assigning}
              >
                ×
              </button>

            </div>

            {/* MODAL BODY */}

            <div className="modal-body">

              <p className="modal-description">
                Select a courier for this
                delivery task.
              </p>

              {couriers.length === 0 ? (

                <div className="empty-courier">
                  No available couriers found.
                </div>

              ) : (

                <div className="courier-list">

                  {couriers.map((courier) => (

                    <div
                      className="courier-option"
                      key={courier.id}
                    >

                      <div className="courier-info">

                        <div className="courier-avatar">
                          {(courier.username ||
                            "C")
                            .charAt(0)
                            .toUpperCase()}
                        </div>

                        <div>

                          <strong>
                            {courier.username}
                          </strong>

                          <span>
                            Field Courier
                          </span>

                        </div>

                      </div>

                      <button
                        type="button"
                        className="modal-assign-button"
                        disabled={assigning}
                        onClick={() =>
                          handleAssign(
                            courier.id
                          )
                        }
                      >
                        {assigning
                          ? "Assigning..."
                          : "Assign"}
                      </button>

                    </div>

                  ))}

                </div>

              )}

            </div>

            {/* MODAL FOOTER */}

            <div className="modal-footer">

              <button
                type="button"
                className="cancel-button"
                onClick={closeAssignModal}
                disabled={assigning}
              >
                Cancel
              </button>

            </div>

          </div>

        </div>

      )}

    </section>
  );
}

export default TaskList;