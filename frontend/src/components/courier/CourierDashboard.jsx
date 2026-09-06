import React, { useEffect, useState } from "react";
import api from "../../services/api";
import EmptyState from "../common/EmptyState";
import CapacityBar from "../common/CapacityBar";

function CourierDashboard() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingTask, setUpdatingTask] = useState(null);

  // --------------------------------------------------
  // Load courier's assigned tasks
  // --------------------------------------------------

  const loadMyTasks = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await api.get(
        "/api/couriers/my-tasks"
      );

      const data = response.data;

      const list = Array.isArray(data)
        ? data
        : data?.content || [];

      setTasks(list);
    } catch (err) {
      console.error(
        "Failed to load courier tasks:",
        err
      );

      setError(
        err.response?.data?.message ||
          err.response?.data ||
          err.message ||
          "Unable to load your delivery tasks."
      );
    } finally {
      setLoading(false);
    }
  };

  // --------------------------------------------------
  // Load tasks when page opens
  // --------------------------------------------------

  useEffect(() => {
    loadMyTasks();
  }, []);

  // --------------------------------------------------
  // Update delivery status
  // --------------------------------------------------

  const updateStatus = async (taskId, status) => {
    try {
      setUpdatingTask(taskId);

      setError("");

      await api.put(
        `/api/tasks/${taskId}/status?status=${status}`
      );

      // Reload tasks after status update
      await loadMyTasks();

    } catch (err) {
      console.error(
        "Status update failed:",
        err
      );

      window.alert(
        err.response?.data?.message ||
          err.response?.data ||
          "Unable to update delivery status."
      );
    } finally {
      setUpdatingTask(null);
    }
  };

  // --------------------------------------------------
  // Statistics
  // --------------------------------------------------

  const completedTasks = tasks.filter(
    (task) =>
      String(task.status).toUpperCase() ===
      "COMPLETED"
  ).length;

  const totalTasks = tasks.length;

  const remainingTasks =
    totalTasks - completedTasks;

  // --------------------------------------------------
  // Loading screen
  // --------------------------------------------------

  if (loading) {
    return (
      <section className="page-section">

        <div className="loading-state">

          <div className="spinner"></div>

          <p>
            Loading Assigned Deliveries...
          </p>

        </div>

      </section>
    );
  }

  // --------------------------------------------------
  // Error screen
  // --------------------------------------------------

  if (error) {
    return (
      <section className="page-section">

        <div className="page-header">

          <div>

            <p className="eyebrow">
              FIELD OPERATIONS
            </p>

            <h1>
              Courier Dashboard
            </h1>

            <p className="page-description">
              Manage your assigned deliveries and
              update delivery status.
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
  // Main dashboard
  // --------------------------------------------------

  return (
    <section className="page-section">

      {/* --------------------------------------------
          HEADER
      -------------------------------------------- */}

      <div className="page-header">

        <div>

          <p className="eyebrow">
            FIELD OPERATIONS
          </p>

          <h1>
            Courier Dashboard
          </h1>

          <p className="page-description">
            Manage your assigned deliveries and
            update delivery status.
          </p>

        </div>

      </div>


      {/* --------------------------------------------
          STATISTICS
      -------------------------------------------- */}

      <div className="stats-grid">

        <div className="stat-card">

          <span className="stat-label">
            ASSIGNED TASKS
          </span>

          <strong>
            {totalTasks}
          </strong>

        </div>


        <div className="stat-card">

          <span className="stat-label">
            COMPLETED
          </span>

          <strong>
            {completedTasks}
          </strong>

        </div>


        <div className="stat-card">

          <span className="stat-label">
            REMAINING
          </span>

          <strong>
            {remainingTasks}
          </strong>

        </div>


        <div className="stat-card">

          <span className="stat-label">
            CAPACITY
          </span>

          <CapacityBar
            value={remainingTasks}
            max={10}
          />

        </div>

      </div>


      {/* --------------------------------------------
          EMPTY STATE
      -------------------------------------------- */}

      {tasks.length === 0 ? (

        <EmptyState
          message="No deliveries are currently assigned to you."
        />

      ) : (

        /* ------------------------------------------
           TASK TABLE
        ------------------------------------------ */

        <div className="table-card">

          <div className="table-wrapper">

            <table className="task-table">

              <thead>

                <tr>

                  <th>
                    ID
                  </th>

                  <th>
                    Pickup
                  </th>

                  <th>
                    Delivery
                  </th>

                  <th>
                    Weight
                  </th>

                  <th>
                    Status
                  </th>

                  <th>
                    Action
                  </th>

                </tr>

              </thead>


              <tbody>

                {tasks.map((task) => {

                  const status =
                    String(
                      task.status || ""
                    ).toUpperCase();

                  const isUpdating =
                    updatingTask === task.id;


                  return (

                    <tr key={task.id}>

                      {/* ID */}

                      <td>
                        #{task.id}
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
                          className={`status-badge status-${status.toLowerCase()}`}
                        >
                          {status ||
                            "UNKNOWN"}
                        </span>

                      </td>


                      {/* ACTION */}

                      <td>

                        {/* --------------------------------
                            PENDING
                            
                            Backend is returning PENDING
                            for courier assigned tasks.
                            
                            Therefore show Pick Up.
                        -------------------------------- */}

                        {status === "PENDING" && (

                          <button
                            type="button"
                            className="small-button"
                            disabled={isUpdating}
                            onClick={() =>
                              updateStatus(
                                task.id,
                                "PICKED_UP"
                              )
                            }
                          >

                            {isUpdating
                              ? "Updating..."
                              : "Pick Up"}

                          </button>

                        )}


                        {/* --------------------------------
                            ASSIGNED

                            Also support ASSIGNED in case
                            backend returns that status.
                        -------------------------------- */}

                        {status === "ASSIGNED" && (

                          <button
                            type="button"
                            className="small-button"
                            disabled={isUpdating}
                            onClick={() =>
                              updateStatus(
                                task.id,
                                "PICKED_UP"
                              )
                            }
                          >

                            {isUpdating
                              ? "Updating..."
                              : "Pick Up"}

                          </button>

                        )}


                        {/* --------------------------------
                            PICKED UP
                        -------------------------------- */}

                        {status === "PICKED_UP" && (

                          <button
                            type="button"
                            className="small-button"
                            disabled={isUpdating}
                            onClick={() =>
                              updateStatus(
                                task.id,
                                "IN_TRANSIT"
                              )
                            }
                          >

                            {isUpdating
                              ? "Updating..."
                              : "Start Delivery"}

                          </button>

                        )}


                        {/* --------------------------------
                            IN TRANSIT
                        -------------------------------- */}

                        {status === "IN_TRANSIT" && (

                          <button
                            type="button"
                            className="small-button"
                            disabled={isUpdating}
                            onClick={() =>
                              updateStatus(
                                task.id,
                                "COMPLETED"
                              )
                            }
                          >

                            {isUpdating
                              ? "Updating..."
                              : "Complete"}

                          </button>

                        )}


                        {/* --------------------------------
                            COMPLETED
                        -------------------------------- */}

                        {status === "COMPLETED" && (

                          <span className="completed-text">
                            Delivered
                          </span>

                        )}


                        {/* --------------------------------
                            OPEN

                            If somehow an OPEN task appears
                            for the courier, don't allow it
                            to be changed.
                        -------------------------------- */}

                        {status === "OPEN" && (

                          <span className="pending-text">
                            Waiting for Assignment
                          </span>

                        )}

                      </td>

                    </tr>

                  );

                })}

              </tbody>

            </table>

          </div>

        </div>

      )}

    </section>
  );
}

export default CourierDashboard;