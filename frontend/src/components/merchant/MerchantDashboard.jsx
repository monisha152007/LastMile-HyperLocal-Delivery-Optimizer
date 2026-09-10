import React, { useEffect, useState } from "react";
import merchantService from "../../services/merchantService";
import "./MerchantDashboard.css";

function MerchantDashboard() {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  useEffect(() => {
    const loadStores = async () => {
      try {
        setLoading(true);
        setError("");

        const data =
          await merchantService.getMyStores();

        const list = Array.isArray(data)
          ? data
          : data?.content || [];

        setStores(list);
      } catch (err) {
        setError(
          err.response?.data?.message ||
            err.response?.data ||
            err.message ||
            "Unable to load registered outlets."
        );
      } finally {
        setLoading(false);
      }
    };

    loadStores();
  }, []);

  if (loading) {
    return (
      <main className="merchant-dashboard-page">
        <div className="merchant-loading">
          <div className="merchant-spinner"></div>
          <p>Loading Merchant Business Suite...</p>
        </div>
      </main>
    );
  }

  return (
    <main className="merchant-dashboard-page">

      {/* HEADER */}
      <section className="merchant-dashboard-header">

        <div className="merchant-header-accent"></div>

        <div>
          <p className="merchant-eyebrow">
            MERCHANT OPERATIONS
          </p>

          <h1>
            Merchant Business Suite
          </h1>

          <p className="merchant-description">
            Strategic control and oversight for{" "}
            <strong>
              {user?.username || "merchant"}
            </strong>
            's retail operations.
          </p>
        </div>

      </section>


      {/* WELCOME CARD */}
      <section className="merchant-welcome-card">

        <div className="merchant-welcome-icon">
          🏪
        </div>

        <div>
          <p className="merchant-card-label">
            BUSINESS OVERVIEW
          </p>

          <h2>
            Welcome to LastMile
          </h2>

          <p>
            Your hyper-local delivery hub is active.
            Use the navigation above to manage orders
            or initiate new shipments.
          </p>
        </div>

      </section>


      {/* QUICK STATS */}
      <section className="merchant-stat-grid">

        <div className="merchant-stat-card">
          <span className="merchant-stat-label">
            REGISTERED OUTLETS
          </span>

          <strong>
            {stores.length}
          </strong>

          <p>
            Active business locations
          </p>
        </div>


        <div className="merchant-stat-card">
          <span className="merchant-stat-label">
            DELIVERY OPERATIONS
          </span>

          <strong>
            ACTIVE
          </strong>

          <p>
            Hyper-local logistics hub
          </p>
        </div>


        <div className="merchant-stat-card">
          <span className="merchant-stat-label">
            ACCOUNT
          </span>

          <strong>
            {user?.username || "Merchant"}
          </strong>

          <p>
            Merchant Partner
          </p>
        </div>

      </section>


      {/* OUTLETS */}
      <section className="merchant-outlets-section">

        <div className="merchant-section-heading">

          <div>
            <p className="merchant-card-label">
              BUSINESS LOCATIONS
            </p>

            <h2>
              Your Registered Outlets
            </h2>

            <p>
              Select an outlet when creating a new
              delivery shipment.
            </p>
          </div>

        </div>


        {error ? (
          <div className="merchant-error">
            {String(error)}
          </div>
        ) : stores.length === 0 ? (

          <div className="merchant-empty-card">

            <div className="merchant-empty-icon">
              🏪
            </div>

            <h3>
              No Registered Outlets
            </h3>

            <p>
              No business outlets are currently
              registered to your account.
            </p>

          </div>

        ) : (

          <div className="merchant-outlet-grid">

            {stores.map((store) => (

              <div
                className="merchant-outlet-card"
                key={store.id}
              >

                <div className="merchant-outlet-top">

                  <div className="merchant-outlet-icon">
                    📍
                  </div>

                  <span className="merchant-active-badge">
                    ACTIVE
                  </span>

                </div>

                <h3>
                  {store.name ||
                    store.storeName ||
                    `Store ${store.id}`}
                </h3>

                <p>
                  {store.address ||
                    store.location ||
                    "Address not available"}
                </p>

                <div className="merchant-outlet-footer">
                  <span>
                    OUTLET ID
                  </span>

                  <strong>
                    #{store.id}
                  </strong>
                </div>

              </div>

            ))}

          </div>

        )}

      </section>


      {/* BOTTOM ACTION */}
      <section className="merchant-action-card">

        <div>
          <p className="merchant-card-label">
            DELIVERY OPERATIONS
          </p>

          <h2>
            Ready to send a shipment?
          </h2>

          <p>
            Create a new delivery request from one
            of your registered outlets.
          </p>
        </div>

        <a
          href="/merchant/new-delivery"
          className="merchant-create-button"
        >
          Create New Delivery →
        </a>

      </section>

    </main>
  );
}

export default MerchantDashboard;