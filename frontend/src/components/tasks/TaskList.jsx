import React, { useEffect, useState } from "react";
import axios from "axios";
import { useSelector } from "react-redux";

import EmptyState from "../common/EmptyState";

function TaskList() {
  const user = useSelector((state) => state.auth.user);

  const [tasks, setTasks] = useState([]);
  const [couriers, setCouriers] = useState([]);
  const [selectedCourier, setSelectedCourier] = useState({});

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  /*
   * Get JWT from localStorage.
   *
   * This also works if your existing login code stores
   * the authentication object instead of storing only "token".
   */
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

      // Direct JWT string
      if (value.startsWith("eyJ")) {
        return value;
      }

      // JSON object containing token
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
        // Ignore invalid JSON and continue checking
      }
    }

    return null;
  };


  /*
   * Axios configuration with JWT.
   */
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


  /*
   * Load all delivery tasks.
   */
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

    } catch (error) {
      console.error("Failed to load tasks:", error);

      setError(
        error.response?.data?.message ||
          error.response?.data ||
          error.message ||
          "Unable to load delivery tasks."
      );
    } finally {
      setLoading(false);
    }
  };


  /*
   * Load available couriers for dispatch managers.
   */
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

    } catch (error) {
      console.error(
        "Failed to load available couriers:",
        error
      );

      setCouriers([]);
    }
  };


  /*
   * Load tasks and couriers.
   */
  useEffect(() => {
    fetchTasks();

    if (user?.role === "DISPATCH_MANAGER") {
      fetchCouriers();
    }
  }, [user?.role]);


  /*
   * Assign / reassign a courier.
   */
  const handleAssign = async (taskId) => {
    const courierId = selectedCourier[taskId];

    if (!courierId) {
      window.alert("Please select a courier.");
      return;
    }

    try {
      await axios.put(
        `http://localhost:8081/api/tasks/${taskId}/assign`,
        {
          courierId: Number(courierId)
        },
        authConfig()
      );

      await fetchTasks();
      await fetchCouriers();

      setSelectedCourier((prev) => ({
        ...prev,
        [taskId]: ""
      }));

    } catch (error) {
      console.error(
        "Assignment failed:",
        error
      );

      window.alert(
        error.response?.data?.message ||
          error.response?.data ||
          "Unable to assign courier."
      );
    }
  };


  /*
   * Display loading state.
   */
  if (loading) {
    return (
      <section className="page-section">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading Delivery Tasks...</p>
        </div>
      </section>
    );
  }


  /*
   * Display error.
   */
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


      {/* EMPTY STATE */}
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

                {tasks.map((task) => (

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


                    {/* MANAGER ACTION */}
                    {user?.role ===
                      "DISPATCH_MANAGER" && (

                      <td>

                        {(task.status ===
                          "OPEN" ||
                          task.status ===
                            "PENDING") && (

                          <div className="assign-section">

                            <select
                              value={
                                selectedCourier[
                                  task.id
                                ] || ""
                              }
                              onChange={(e) =>
                                setSelectedCourier(
                                  (prev) => ({
                                    ...prev,
                                    [task.id]:
                                      e.target.value
                                  })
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
                              {task.status ===
                              "PENDING"
                                ? "Reassign"
                                : "Assign"}
                            </button>

                          </div>

                        )}

                      </td>

                    )}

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