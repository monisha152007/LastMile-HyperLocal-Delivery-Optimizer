import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

import EmptyState from "../common/EmptyState";

function TaskList() {
  const user = useSelector((state) => state.auth.user);

  const [tasks, setTasks] = useState([]);
  const [couriers, setCouriers] = useState([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Modal state
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedTask, setSelectedTask] = useState(null);
  const [assigningCourier, setAssigningCourier] = useState(false);


  // --------------------------------------------------
  // Get JWT token
  // --------------------------------------------------

  const getToken = () => {
    const possibleKeys = [
      "token",
      "jwt",
      "accessToken",
      "auth",
      "user"
    ];

    for (const key of possibleKeys) {
      const value = localStorage.getItem(key);

      if (!value) {
        continue;
      }

      // JWT stored directly
      if (value.startsWith("eyJ")) {
        return value;
      }

      // JWT stored inside JSON
      try {
        const parsed = JSON.parse(value);

        if (parsed?.token) {
          return parsed.token;
        }

        if (parsed?.accessToken) {
          return parsed.accessToken;
        }

        if (parsed?.jwt) {
          return parsed.jwt;
        }
      } catch (e) {
        // Ignore invalid JSON
      }
    }

    return null;
  };


  // --------------------------------------------------
  // Axios authentication configuration
  // --------------------------------------------------

  const authConfig = () => {
    const token = getToken();

    if (!token) {
      return {};
    }

    return {
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json"
      }
    };
  };


  // --------------------------------------------------
  // Fetch all tasks
  // --------------------------------------------------

  const fetchTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await axios.get(
        "http://localhost:8081/api/tasks/all",
        authConfig()
      );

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


  // --------------------------------------------------
  // Fetch available couriers
  // --------------------------------------------------

  const fetchCouriers = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8081/api/tasks/available-couriers",
        authConfig()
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
  // Initial loading
  // --------------------------------------------------

  useEffect(() => {
    fetchTasks();

    if (user?.role === "DISPATCH_MANAGER") {
      fetchCouriers();
    }
  }, [user?.role]);


  // --------------------------------------------------
  // Open Assign Courier modal
  // --------------------------------------------------

  const openAssignModal = (task) => {
    setSelectedTask(task);
    setShowAssignModal(true);
  };


  // --------------------------------------------------
  // Close modal
  // --------------------------------------------------

  const closeAssignModal = () => {
    if (assigningCourier) {
      return;
    }

    setShowAssignModal(false);
    setSelectedTask(null);
  };


  // --------------------------------------------------
  // Assign selected courier
  // --------------------------------------------------

  const assignCourier = async (courier) => {
    if (!selectedTask || !courier) {
      return;
    }

    try {
      setAssigningCourier(true);

      await axios.put(
        `http://localhost:8081/api/tasks/${selectedTask.id}/assign`,
        {
          courierId: Number(courier.id)
        },
        authConfig()
      );

      // Refresh task list so the assigned courier/status
      // comes from the backend.
      await fetchTasks();

      // Refresh available couriers too.
      await fetchCouriers();

      // Close modal.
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
          "Unable to assign courier."
      );
    } finally {
      setAssigningCourier(false);
    }
  };


  // --------------------------------------------------
  // Loading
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
  // Error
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
  // Main page
  // --------------------------------------------------

  return (
    <section className="page-section">

      {/* PAGE HEADER */}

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


      {/* TASK LIST */}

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

                  /*
                   * A task is considered assigned when:
                   *
                   * 1. Backend returns courierName
                   * 2. Backend returns courier
                   * 3. Status is ASSIGNED
                   */

                  const hasCourier =
                    Boolean(
                      task.courierName ||
                        task.courier?.username ||
                        task.courier?.name ||
                        task.courierId
                    );

                  const isAssigned =
                    task.status === "ASSIGNED" ||
                    hasCourier;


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

                          {/* OPEN TASK */}

                          {task.status === "OPEN" && (

                            <button
                              type="button"
                              className={
                                isAssigned
                                  ? "assigned-button"
                                  : "small-button"
                              }
                              onClick={() =>
                                openAssignModal(
                                  task
                                )
                              }
                            >

                              {isAssigned
                                ? "Assigned"
                                : "Assign"}

                            </button>

                          )}


                          {/* PENDING TASK */}

                          {task.status === "PENDING" && (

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


                          {/* ASSIGNED TASK */}

                          {task.status ===
                            "ASSIGNED" && (

                            <button
                              type="button"
                              className="assigned-button"
                              onClick={() =>
                                openAssignModal(
                                  task
                                )
                              }
                            >
                              Assigned
                            </button>

                          )}


                          {/* OTHER STATUS */}

                          {task.status !== "OPEN" &&
                            task.status !==
                              "PENDING" &&
                            task.status !==
                              "ASSIGNED" &&
                            hasCourier && (

                              <button
                                type="button"
                                className="assigned-button"
                                onClick={() =>
                                  openAssignModal(
                                    task
                                  )
                                }
                              >
                                Assigned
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


      {/* =================================================
          ASSIGN COURIER MODAL
      ================================================= */}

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

              <h2>
                Assign Courier for Task{" "}
                {selectedTask.id}
              </h2>

              <button
                type="button"
                className="modal-close"
                onClick={closeAssignModal}
                disabled={assigningCourier}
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
                        assigningCourier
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