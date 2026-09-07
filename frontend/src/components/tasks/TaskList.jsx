import React, { useEffect, useState } from "react";
import { useSelector } from "react-redux";

import api from "../../services/api";
import EmptyState from "../common/EmptyState";

function TaskList() {
  const user = useSelector(
    (state) => state.auth.user
  );

  const [tasks, setTasks] = useState([]);
  const [couriers, setCouriers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [showAssignModal, setShowAssignModal] =
    useState(false);

  const [selectedTask, setSelectedTask] =
    useState(null);

  const [assigningCourier, setAssigningCourier] =
    useState(false);

  const [reassigningTask, setReassigningTask] =
    useState(false);

  // --------------------------------------------------
  // FETCH ALL TASKS
  // --------------------------------------------------

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(
        "/api/tasks/all"
      );

      const data = response.data;

      const list = Array.isArray(data)
        ? data
        : data?.content || [];

      setTasks(list);
    } catch (err) {
      console.error(
        "Failed to load tasks:",
        err
      );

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

  // --------------------------------------------------
  // FETCH AVAILABLE COURIERS
  // --------------------------------------------------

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

  // --------------------------------------------------
  // INITIAL LOAD
  // --------------------------------------------------

  useEffect(() => {
    fetchTasks();

    if (
      user?.role ===
      "DISPATCH_MANAGER"
    ) {
      fetchCouriers();
    }
  }, [user?.role]);

  // --------------------------------------------------
  // OPEN ASSIGN / REASSIGN MODAL
  // --------------------------------------------------

  const openAssignModal = async (task) => {
    setSelectedTask(task);
    setShowAssignModal(true);

    await fetchCouriers();
  };

  // --------------------------------------------------
  // CLOSE MODAL
  // --------------------------------------------------

  const closeAssignModal = () => {
    if (
      assigningCourier ||
      reassigningTask
    ) {
      return;
    }

    setShowAssignModal(false);
    setSelectedTask(null);
  };

  // --------------------------------------------------
  // ASSIGN / REASSIGN COURIER
  // --------------------------------------------------

  const assignCourier = async (courier) => {
    if (
      !selectedTask ||
      !courier
    ) {
      return;
    }

    try {
      setAssigningCourier(true);

      /*
       * If the task is COMPLETED,
       * first move it back to PENDING.
       *
       * Your backend TaskStatus supports:
       * OPEN
       * PENDING
       * PICKED_UP
       * COMPLETED
       * CANCELLED
       */
      if (
        selectedTask.status ===
        "COMPLETED"
      ) {
        setReassigningTask(true);

        await api.put(
          `/api/tasks/${selectedTask.id}/status?status=PENDING`
        );
      }

      // Assign the new courier
      await api.put(
        `/api/tasks/${selectedTask.id}/assign`,
        {
          courierId: Number(
            courier.id
          )
        }
      );

      // Refresh tasks
      await fetchTasks();

      // Refresh courier list
      await fetchCouriers();

      // Close modal
      setShowAssignModal(false);
      setSelectedTask(null);

    } catch (err) {
      console.error(
        "Courier assignment failed:",
        err
      );

      window.alert(
        err.response?.data?.message ||
          err.response?.data ||
          err.message ||
          "Unable to assign courier."
      );
    } finally {
      setAssigningCourier(false);
      setReassigningTask(false);
    }
  };

  // --------------------------------------------------
  // LOADING
  // --------------------------------------------------

  if (loading) {
    return (
      <section className="page-section">

        <div className="loading-state">

          <div className="spinner"></div>

          <p>
            Loading Delivery Tasks...
          </p>

        </div>

      </section>
    );
  }

  // --------------------------------------------------
  // ERROR
  // --------------------------------------------------

  if (error) {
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

        <div className="error-panel">
          {String(error)}
        </div>

      </section>
    );
  }

  // --------------------------------------------------
  // MAIN PAGE
  // --------------------------------------------------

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

                  {user?.role ===
                    "DISPATCH_MANAGER" && (
                    <th>Action</th>
                  )}

                </tr>

              </thead>

              <tbody>

                {tasks.map((task) => {

                  const hasCourier =
                    Boolean(
                      task.courierName ||
                        task.courier?.username ||
                        task.courier?.name ||
                        task.courierId
                    );

                  return (

                    <tr key={task.id}>

                      {/* ID */}
                      <td>
                        #{task.id}
                      </td>

                      {/* PARCEL */}
                      <td className="task-id">
                        {task.parcelName ||
                          task.name ||
                          `Task ${task.id}`}
                      </td>

                      {/* PICKUP */}
                      <td>
                        {task.pickupLocation ||
                          "—"}
                      </td>

                      {/* DELIVERY */}
                      <td>
                        {task.deliveryLocation ||
                          "—"}
                      </td>

                      {/* WEIGHT */}
                      <td>
                        {task.packageWeightKg ??
                          "—"}{" "}
                        kg
                      </td>

                      {/* STATUS */}
                      <td>

                        <span
                          className={`status-badge status-${String(
                            task.status || ""
                          ).toLowerCase()}`}
                        >
                          {task.status ||
                            "UNKNOWN"}
                        </span>

                      </td>

                      {/* ACTION */}
                      {user?.role ===
                        "DISPATCH_MANAGER" && (

                        <td>

                          {/* OPEN */}
                          {task.status ===
                            "OPEN" && (

                            <button
                              type="button"
                              className={
                                hasCourier
                                  ? "assigned-button"
                                  : "small-button"
                              }
                              onClick={() =>
                                openAssignModal(
                                  task
                                )
                              }
                            >
                              {hasCourier
                                ? "Assigned"
                                : "Assign"}
                            </button>

                          )}

                          {/* PENDING */}
                          {task.status ===
                            "PENDING" && (

                            <button
                              type="button"
                              className="small-button"
                              onClick={() =>
                                openAssignModal(
                                  task
                                )
                              }
                            >
                              Reassign
                            </button>

                          )}

                          {/* PICKED UP */}
                          {task.status ===
                            "PICKED_UP" && (

                            <button
                              type="button"
                              className="assigned-button"
                              onClick={() =>
                                openAssignModal(
                                  task
                                )
                              }
                            >
                              Reassign
                            </button>

                          )}

                          {/* COMPLETED */}
                          {task.status ===
                            "COMPLETED" && (

                            <button
                              type="button"
                              className="small-button"
                              onClick={() =>
                                openAssignModal(
                                  task
                                )
                              }
                            >
                              Reassign
                            </button>

                          )}

                          {/* CANCELLED */}
                          {task.status ===
                            "CANCELLED" && (

                            <button
                              type="button"
                              className="small-button"
                              onClick={() =>
                                openAssignModal(
                                  task
                                )
                              }
                            >
                              Reassign
                            </button>

                          )}

                        </td>

                      )}

                    </tr>

                  );

                })}

              </tbody>

            </table>

          </div>

        </div>

      )}

      {/* ==================================================
          ASSIGN / REASSIGN COURIER MODAL
          ================================================== */}

      {showAssignModal &&
        selectedTask && (

        <div
          className="modal-overlay"
          onClick={closeAssignModal}
        >

          <div
            className="assign-modal"
            onClick={(event) =>
              event.stopPropagation()
            }
          >

            {/* MODAL HEADER */}
            <div className="assign-modal-header">

              <div>

                <h2>
                  {selectedTask.status ===
                    "COMPLETED"
                    ? "Reassign Courier for Task "
                    : "Assign Courier for Task "}
                  {selectedTask.id}
                </h2>

                {selectedTask.status ===
                  "COMPLETED" && (

                  <p className="modal-description">
                    This completed task will be
                    reopened as pending when you
                    assign a new courier.
                  </p>

                )}

              </div>

              <button
                type="button"
                className="modal-close"
                onClick={closeAssignModal}
                disabled={
                  assigningCourier ||
                  reassigningTask
                }
                aria-label="Close"
              >
                ×
              </button>

            </div>

            {/* COURIER LIST */}
            <div className="courier-list">

              {couriers.length === 0 ? (

                <div className="empty-courier-message">
                  No available couriers found.
                </div>

              ) : (

                couriers.map((courier) => (

                  <div
                    className="courier-row"
                    key={courier.id}
                  >

                    <span className="courier-name">

                      {courier.username ||
                        courier.name ||
                        `Courier ${courier.id}`}

                    </span>

                    <button
                      type="button"
                      className="modal-assign-button"
                      onClick={() =>
                        assignCourier(
                          courier
                        )
                      }
                      disabled={
                        assigningCourier ||
                        reassigningTask
                      }
                    >

                      {assigningCourier
                        ? "Assigning..."
                        : "Assign"}

                    </button>

                  </div>

                ))

              )}

            </div>

          </div>

        </div>

      )}

    </section>
  );
}

export default TaskList;