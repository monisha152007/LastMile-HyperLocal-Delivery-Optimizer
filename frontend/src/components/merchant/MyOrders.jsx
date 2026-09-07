import React, { useEffect, useState } from "react";
import merchantService from "../../services/merchantService";
import EmptyState from "../common/EmptyState";

function MyOrders() {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadOrders = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await merchantService.getMyTasks();

      const list = Array.isArray(data)
        ? data
        : data?.content || [];

      setTasks(list);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          err.message ||
          "Unable to load orders."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOrders();
  }, []);

  return (
    <section className="merchant-page">

      <div className="merchant-page-header">
        <div className="merchant-title-line"></div>

        <div>
          <h1>Merchant Order Management</h1>

          <p>
            Comprehensive tracking of all hyper-local logistics
            operations (including completed missions).
          </p>
        </div>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Syncing Order Books...</p>
        </div>
      ) : error ? (
        <div className="error-panel">
          {String(error)}
        </div>
      ) : tasks.length === 0 ? (
        <EmptyState message="No orders found." />
      ) : (
        <div className="merchant-orders-card">

          <div className="merchant-table-wrapper">

            <table className="merchant-orders-table">

              <thead>
                <tr>
                  <th>TASK ID</th>
                  <th>PARCEL NAME</th>
                  <th>MERCHANT/GUEST</th>
                  <th>PICKUP ADDRESS</th>
                  <th>DESTINATION ADDRESS</th>
                  <th>WEIGHT</th>
                  <th>STATUS</th>
                  <th>COURIER INFO</th>
                </tr>
              </thead>

              <tbody>

                {tasks.map((task) => (

                  <tr key={task.id}>

                    <td>
                      {task.id}
                    </td>

                    <td className="parcel-name">
                      {task.parcelName ||
                        task.name ||
                        task.taskName ||
                        "—"}
                    </td>

                    <td>
                      {task.merchantName ||
                        task.merchant ||
                        "—"}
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
                        "—"}{" "}
                      kg
                    </td>

                    <td>
                      <span
                        className={`merchant-status status-${String(
                          task.status || ""
                        ).toLowerCase()}`}
                      >
                        {task.status || "UNKNOWN"}
                      </span>
                    </td>

                    <td>
                      {task.courierName ||
                        task.courierUsername ||
                        task.courier?.username ||
                        "—"}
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

export default MyOrders;