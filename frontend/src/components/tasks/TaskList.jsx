import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";
import EmptyState from "../common/EmptyState";

function TaskList() {
  const [tasks, setTasks] = useState([]);
  const [couriers, setCouriers] = useState([]);
  const [selectedCourier, setSelectedCourier] = useState({});
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const auth = useSelector((state) => state.auth);

  const user = auth?.user;

  const role =
    user?.role ||
    auth?.role ||
    localStorage.getItem("role");

  const fetchTasks = async () => {
    setLoading(true);
    setError("");

    try {
      const response = await axios.get(
        "http://localhost:8081/api/tasks/all"
      );

      const data = response.data;

      const list = Array.isArray(data)
        ? data
        : data?.content || [];

      setTasks(list);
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

  const fetchCouriers = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8081/api/tasks/available-couriers"
      );

      const data = response.data;

      const list = Array.isArray(data)
        ? data
        : data?.content || [];

      setCouriers(list);
    } catch (err) {
      console.error(
        "Failed to load couriers:",
        err
      );

      setCouriers([]);
    }
  };

  useEffect(() => {
    fetchTasks();

    if (role === "DISPATCH_MANAGER") {
      fetchCouriers();
    }
  }, [role]);

  const handleAssign = async (taskId) => {
    const courierId = selectedCourier[taskId];

    if (!courierId) {
      alert("Please select a courier.");
      return;
    }

    try {
      await axios.put(
        `http://localhost:8081/api/tasks/${taskId}/assign`,
        {
          courierId: Number(courierId),
        }
      );

      await fetchTasks();

      setSelectedCourier((prev) => ({
        ...prev,
        [taskId]: "",
      }));
    } catch (err) {
      console.error(
        "Assignment failed:",
        err
      );

      alert(
        err.response?.data?.message ||
          "Unable to assign courier."
      );
    }
  };

  const handleCourierChange = (
    taskId,
    courierId
  ) => {
    setSelectedCourier((prev) => ({
      ...prev,
      [taskId]: courierId,
    }));
  };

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

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>

          <p>
            Loading Delivery Tasks...
          </p>
        </div>
      ) : error ? (
        <div className="error-panel">
          {String(error)}
        </div>
      ) : tasks.length === 0 ? (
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
                  <th>Priority</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {tasks.map((task) => (
                  <tr key={task.id}>
                    <td>
                      #{task.id}
                    </td>

                    <td className="task-id">
                      {task.parcelName ||
                        task.name ||
                        `Task ${task.id}`}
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
                        className={`status-badge status-${String(
                          task.status || ""
                        ).toLowerCase()}`}
                      >
                        {task.status ||
                          "UNKNOWN"}
                      </span>
                    </td>

                    <td>
                      {task.priority || "—"}
                    </td>

                    <td>
                      {role ===
                        "DISPATCH_MANAGER" &&
                        task.status ===
                          "OPEN" && (
                          <div className="assign-section">
                            <select
                              aria-label={`Courier for task ${task.id}`}
                              value={
                                selectedCourier[
                                  task.id
                                ] || ""
                              }
                              onChange={(event) =>
                                handleCourierChange(
                                  task.id,
                                  event.target
                                    .value
                                )
                              }
                            >
                              <option value="">
                                Select Courier
                              </option>

                              {couriers.map(
                                (courier) => (
                                  <option
                                    key={
                                      courier.id
                                    }
                                    value={
                                      courier.id
                                    }
                                  >
                                    {courier.username ||
                                      courier.name ||
                                      `Courier ${courier.id}`}
                                  </option>
                                )
                              )}
                            </select>

                            <button
                              type="button"
                              className="small-button"
                              onClick={() =>
                                handleAssign(
                                  task.id
                                )
                              }
                            >
                              Assign
                            </button>
                          </div>
                        )}

                      {role ===
                        "DISPATCH_MANAGER" &&
                        task.status ===
                          "PENDING" && (
                          <div className="assign-section">
                            <select
                              aria-label={`Courier for task ${task.id}`}
                              value={
                                selectedCourier[
                                  task.id
                                ] || ""
                              }
                              onChange={(event) =>
                                handleCourierChange(
                                  task.id,
                                  event.target
                                    .value
                                )
                              }
                            >
                              <option value="">
                                Select Courier
                              </option>

                              {couriers.map(
                                (courier) => (
                                  <option
                                    key={
                                      courier.id
                                    }
                                    value={
                                      courier.id
                                    }
                                  >
                                    {courier.username ||
                                      courier.name ||
                                      `Courier ${courier.id}`}
                                  </option>
                                )
                              )}
                            </select>

                            <button
                              type="button"
                              className="small-button"
                              onClick={() =>
                                handleAssign(
                                  task.id
                                )
                              }
                            >
                              Reassign
                            </button>
                          </div>
                        )}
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

export default TaskList;