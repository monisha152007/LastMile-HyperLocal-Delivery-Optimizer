import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

function MerchantDashboard() {
  const user = useSelector(
    (state) => state.auth.user
  );

  return (
    <section className="page-section merchant-dashboard">
      <div className="page-header">
        <div>
          <p className="eyebrow">
            MERCHANT OPERATIONS
          </p>

          <h1>
            Merchant Command Center
          </h1>

          <p className="page-description">
            Manage your delivery requests, stores,
            and order activity.
          </p>
        </div>
      </div>

      <div className="merchant-welcome-card">
        <div>
          <p className="module-label">
            MERCHANT ACCOUNT
          </p>

          <h2>
            Welcome, {user?.username || "Merchant"}
          </h2>

          <p>
            Create new delivery missions and monitor
            your existing orders from one place.
          </p>
        </div>

        <div className="merchant-status">
          <span className="status-dot"></span>

          <span>
            ACTIVE
          </span>
        </div>
      </div>

      <div className="merchant-dashboard-grid">
        <Link
          to="/merchant"
          className="merchant-module-card"
        >
          <div className="module-icon">
            +
          </div>

          <div>
            <p className="module-label">
              DELIVERY
            </p>

            <h3>
              Create Delivery
            </h3>

            <p>
              Create a new delivery task for your
              store.
            </p>
          </div>
        </Link>

        <Link
          to="/merchant/orders"
          className="merchant-module-card"
        >
          <div className="module-icon">
            ≡
          </div>

          <div>
            <p className="module-label">
              ORDERS
            </p>

            <h3>
              My Orders
            </h3>

            <p>
              View and monitor your existing delivery
              orders.
            </p>
          </div>
        </Link>
      </div>
    </section>
  );
}

export default MerchantDashboard;