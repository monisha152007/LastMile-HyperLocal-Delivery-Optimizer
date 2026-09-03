import React, { useEffect, useState } from "react";

import merchantService from "../../services/merchantService";
import EmptyState from "../common/EmptyState";

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await merchantService.getMyTasks();

      const list = Array.isArray(data)
        ? data
        : data?.content || [];

      setOrders(list);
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

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <p className="eyebrow">MERCHANT PORTAL</p>

          <h1>Merchant Order Management</h1>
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
      ) : orders.length === 0 ? (
        <EmptyState message="No orders have been created yet." />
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
                  <th>Courier</th>
                </tr>
              </thead>

              <tbody>
                {orders.map((order) => (
                  <tr key={order.id}>
                    <td>#{order.id}</td>

                    <td>
                      {order.pickupLocation || "—"}
                    </td>

                    <td>
                      {order.deliveryLocation || "—"}
                    </td>

                    <td>
                      {order.packageWeightKg ?? "—"} kg
                    </td>

                    <td>
                      {order.priority ?? "—"}
                    </td>

                    <td>
                      <span className="status-badge">
                        {String(
                          order.status || "OPEN"
                        ).toUpperCase()}
                      </span>
                    </td>

                    <td>
                      {order.courierName ||
                        "Unassigned"}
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