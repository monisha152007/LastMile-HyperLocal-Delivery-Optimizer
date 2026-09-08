import React, { useEffect, useState } from "react";
import merchantService from "../../services/merchantService";
import "./MerchantDashboard.css";

function MerchantDashboard() {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const user = JSON.parse(localStorage.getItem("user") || "null");

  useEffect(() => {
    const loadStores = async () => {
      try {
        setLoading(true);
        setError("");

        const data = await merchantService.getMyStores();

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
      <section className="merchant-page">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Loading Merchant Business Suite...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="merchant-page">

      <div className="merchant-page-header">
        <div className="merchant-title-line"></div>

        <div>
          <h1>Merchant Business Suite</h1>

          <p>
            Strategic control and oversight for{" "}
            {user?.username || "merchant"}'s retail operations.
          </p>
        </div>
      </div>

      <div className="merchant-welcome">
        <h2>Welcome to LastMile</h2>

        <p>
          Your hyper-local delivery hub is active. Use the
          navigation to manage orders or initiate new shipments.
        </p>
      </div>

      <div className="merchant-outlets">

        <h2>Your Registered Outlets</h2>

        {error ? (
          <div className="error-panel">
            {String(error)}
          </div>
        ) : stores.length === 0 ? (
          <p className="merchant-empty">
            No registered outlets found.
          </p>
        ) : (
          <div className="outlet-list">

            {stores.map((store) => (
              <div
                className="outlet-item"
                key={store.id}
              >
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
              </div>
            ))}

          </div>
        )}

      </div>

    </section>
  );
}

export default MerchantDashboard;