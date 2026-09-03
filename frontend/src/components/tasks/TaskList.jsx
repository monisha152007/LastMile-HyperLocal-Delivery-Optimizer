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
  const [selectedCourier, setSelectedCourier] = useState({});
  const [actionLoading, setActionLoading] = useState(false);

  const API_URL =
    process.env.REACT_APP_API_URL || "http://localhost:8081";

  useEffect(() => {
    loadTasks();

    if (user?.role === "DISPATCH_MANAGER") {
      loadCouriers();
    }
  }, [user?.role]);

  const getHeaders = () => {
    const token = localStorage.getItem("token");

    return token
      ? {
          Authorization: `Bearer ${token}`
        }
      : {};
  };

  const loadTasks = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get(
        `${API_URL}/api/tasks/all`,
        {
          headers: getHeaders()
        }
      );

      const data = response.data;

      if (Array.isArray(data)) {
        setTasks(data);
      } else if (Array.isArray(data?.content)) {
        setTasks(data.content);
      } else {
        setTasks([]);
      }
    } catch (err) {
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

  const loadCouriers = async () => {
    try {
      const response = await axios.get(
        `${API_URL}/api/tasks/available-couriers`,
        {
          headers: getHeaders()
        }
      );

      const data = response.data;

      setCouriers(Array.isArray(data) ? data : data?.content || []);
    } catch (err) {
      setCouriers([]);
    }
  };

  const assignTask = async (taskId) => {
    const courierId = selectedCourier[taskId];

    if (!courierId) {
      window.alert("Please select a courier.");
      return;
    }

    setActionLoading(true);

    try {
      await axios.put(
        `${API_URL}/api/tasks/${taskId}/assign`,
        {
          courierId: Number(courierId)
        },
        {
          headers: {
            ...getHeaders(),
            "Content-Type": "application/json"
          }
        }
      );

      await loadTasks();
    } catch (err) {
      window.alert(
        err.response?.data?.message ||
          err.response?.data ||
          "Unable to assign task."
      );
    } finally {
      setActionLoading(false);
    }
  };

  const handleCourierChange = (taskId, courierId) => {
    setSelectedCourier((previous) => ({
      ...previous,
      [taskId]: courierId
    }));
  };

  if (loading) {
    return (
      <section className="page-section">
        <div className="page-header">
          <p className="eyebrow">DISPATCH CONTROL</p>
          <h1>Logistics Optimization Queue</h1>
        </div>

        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading delivery tasks...</p>
        </div>
      </section>
    );
  }

  if (error) {
    return (
      <section className="page-section">
        <div className="page-header">
          <p className="eyebrow">DISPATCH CONTROL</p>
          <h1>Logistics Optimization Queue</h1>
        </div>

        <div className="error-panel">
          {String(error)}
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <p className="eyebrow">DISPATCH CONTROL</p>

          <h1>Logistics Optimization Queue</h1>

          <p className="page-description">
            Monitor, assign and optimize hyper-local delivery operations.
          </p>
        </div>

        <div className="queue-count">
          {tasks.length} TASKS
        </div>
      </div>

      {tasks.length === 0 ? (
        <EmptyState message="No delivery tasks are currently available." />
      ) : (
        <div className="table-card">
          <div className="table-wrapper">
            <table className="task-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Pickup</th>
                  <th>Delivery</th>
                  <th>Weight</th>
                  <th>Priority</th>
                  <th>Status</th>
                  <th>Merchant</th>
                  <th>Courier</th>

                  {user?.role === "DISPATCH_MANAGER" && (
                    <th>Action</th>
                  )}
                </tr>
              </thead>

              <tbody>
                {tasks.map((task) => {
                  const status = String(
                    task.status || "OPEN"
                  ).toUpperCase();

                  const needsAssignment =
                    user?.role === "DISPATCH_MANAGER" &&
                    (status === "OPEN" || status === "PENDING");

                  return (
                    <tr key={task.id}>
                      <td className="task-id">
                        #{task.id}
                      </td>

                      <td>
                        {task.pickupLocation || "—"}
                      </td>

                      <td>
                        {task.deliveryLocation || "—"}
                      </td>

                      <td>
                        {task.packageWeightKg ?? "—"} kg
                      </td>

                      <td>
                        {task.priority ?? "—"}
                      </td>

                      <td>
                        <span
                          className={`status-badge status-${status.toLowerCase()}`}
                        >
                          {status}
                        </span>
                      </td>

                      <td>
                        {task.merchantName || "—"}
                      </td>

                      <td>
                        {task.courierName || "Unassigned"}
                      </td>

                      {user?.role === "DISPATCH_MANAGER" && (
                        <td>
                          {needsAssignment ? (
                            <div className="assignment-controls">
                              <select
                                aria-label={`Courier for task ${task.id}`}
                                value={
                                  selectedCourier[task.id] || ""
                                }
                                onChange={(e) =>
                                  handleCourierChange(
                                    task.id,
                                    e.target.value
                                  )
                                }
                              >
                                <option value="">
                                  Select courier
                                </option>

                                {couriers.map((courier) => (
                                  <option
                                    key={courier.id}
                                    value={courier.id}
                                  >
                                    {courier.username ||
                                      courier.name ||
                                      `Courier ${courier.id}`}
                                  </option>
                                ))}
                              </select>

                              <button
                                type="button"
                                className="small-button"
                                onClick={() =>
                                  assignTask(task.id)
                                }
                                disabled={actionLoading}
                              >
                                {status === "PENDING"
                                  ? "Reassign"
                                  : "Assign"}
                              </button>
                            </div>
                          ) : (
                            <span className="muted-text">
                              —
                            </span>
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
    </section>
  );
}

export default TaskList;