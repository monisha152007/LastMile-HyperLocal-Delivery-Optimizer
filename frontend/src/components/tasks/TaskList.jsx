import React, {
  useEffect,
  useState
} from "react";

import axios from "axios";

import { useSelector } from "react-redux";

import EmptyState from "../common/EmptyState";

function TaskList() {
  const user = useSelector(
    (state) => state.auth.user
  );

  const [tasks, setTasks] = useState([]);
  const [couriers, setCouriers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchTasks();

    if (
      user?.role ===
      "DISPATCH_MANAGER"
    ) {
      fetchCouriers();
    }
  }, [user?.role]);

  const fetchTasks = async () => {
    try {
      const response = await axios.get(
        "http://localhost:8081/api/tasks/all"
      );

      const data = response.data;

      if (Array.isArray(data)) {
        setTasks(data);
      } else if (
        Array.isArray(data?.content)
      ) {
        setTasks(data.content);
      } else {
        setTasks([]);
      }

    } catch (error) {
      setTasks([]);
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

      setCouriers(
        Array.isArray(data)
          ? data
          : data?.content || []
      );

    } catch (error) {
      setCouriers([]);
    }
  };

  const assignTask = async (
    taskId,
    courierId
  ) => {
    try {
      await axios.put(
        `http://localhost:8081/api/tasks/${taskId}/assign`,
        {
          courierId: Number(courierId)
        }
      );

      fetchTasks();

    } catch (error) {
      console.error(error);
    }
  };

  if (loading) {
    return (
      <section className="page-section">

        <h1>
          Logistics Optimization Queue
        </h1>

        <p>
          Loading delivery tasks...
        </p>

      </section>
    );
  }

  return (
    <section className="page-section">

      <div className="page-header">

        <div>

          <p className="eyebrow">
            DISPATCH CONTROL
          </p>

          <h1>
            Logistics Optimization Queue
          </h1>

        </div>

      </div>

      {tasks.length === 0 ? (

        <EmptyState
          message="No delivery tasks are currently available."
        />

      ) : (

        <div className="table-card">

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

                {user?.role ===
                  "DISPATCH_MANAGER" && (
                  <th>Action</th>
                )}

              </tr>

            </thead>

            <tbody>

              {tasks.map((task) => {

                const status =
                  String(
                    task.status || "OPEN"
                  ).toUpperCase();

                return (
                  <tr key={task.id}>

                    <td>
                      #{task.id}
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
                        "—"}
                    </td>

                    <td>
                      {task.priority ||
                        "—"}
                    </td>

                    <td>
                      <span className="status-badge">
                        {status}
                      </span>
                    </td>

                    <td>
                      {task.merchantName ||
                        "—"}
                    </td>

                    <td>
                      {task.courierName ||
                        "Unassigned"}
                    </td>

                    {user?.role ===
                      "DISPATCH_MANAGER" && (

                      <td>

                        {status === "OPEN" && (
                          <button
                            type="button"
                            className="small-button"
                            onClick={() =>
                              assignTask(
                                task.id,
                                task.courierId
                              )
                            }
                          >
                            Assign
                          </button>
                        )}

                        {status === "PENDING" && (
                          <button
                            type="button"
                            className="small-button"
                            onClick={() =>
                              assignTask(
                                task.id,
                                task.courierId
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
      )}

    </section>
  );
}

export default TaskList;