import React, { useEffect, useState } from "react";

import merchantService from "../../services/merchantService";
import taskService from "../../services/taskService";

function CreateTask() {
  const [stores, setStores] = useState([]);
  const [loadingStores, setLoadingStores] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    parcelName: "",
    pickupLocation: "",
    deliveryLocation: "",
    packageWeightKg: "",
    storeId: ""
  });

  useEffect(() => {
    loadStores();
  }, []);

  const loadStores = async () => {
    setLoadingStores(true);

    try {
      const data = await merchantService.getMyStores();

      const storeList = Array.isArray(data)
        ? data
        : data?.content || [];

      setStores(storeList);

      if (storeList.length === 1) {
        setFormData((previous) => ({
          ...previous,
          storeId: storeList[0].id
        }));
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          err.message ||
          "Unable to load stores."
      );
    } finally {
      setLoadingStores(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value
    }));

    setMessage("");
    setError("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setMessage("");
    setError("");

    if (!formData.parcelName.trim()) {
      setError("Parcel name is required.");
      return;
    }

    if (!formData.deliveryLocation.trim()) {
      setError("Delivery location is required.");
      return;
    }

    if (!formData.pickupLocation.trim()) {
      setError("Pickup location is required.");
      return;
    }

    if (!formData.packageWeightKg) {
      setError("Package weight is required.");
      return;
    }

    if (!formData.storeId) {
      setError("Please select a store.");
      return;
    }

    setSubmitting(true);

    try {
      await taskService.createTask({
        parcelName: formData.parcelName.trim(),
        deliveryLocation: formData.deliveryLocation.trim(),
        packageWeightKg: Number(formData.packageWeightKg),
        storeId: Number(formData.storeId),
        pickupLocation: formData.pickupLocation.trim()
      });

      setMessage("Delivery task created successfully.");

      setFormData({
        parcelName: "",
        pickupLocation: "",
        deliveryLocation: "",
        packageWeightKg: "",
        storeId: ""
      });

      await loadStores();
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          err.message ||
          "Unable to create delivery task."
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (loadingStores) {
    return (
      <section className="page-section">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Preparing Logistics Terminal...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <p className="eyebrow">MERCHANT PORTAL</p>

          <h1>Create Delivery Task</h1>

          <p className="page-description">
            Submit a new parcel for hyper-local delivery optimization.
          </p>
        </div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit}>
          <div className="form-grid">
            <div className="form-group">
              <label htmlFor="parcelName">
                Parcel Name
              </label>

              <input
                id="parcelName"
                name="parcelName"
                type="text"
                placeholder="e.g. Artisanal Bread Batch A"
                value={formData.parcelName}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="storeId">
                Merchant Store
              </label>

              <select
                id="storeId"
                name="storeId"
                value={formData.storeId}
                onChange={handleChange}
                required
              >
                <option value="">
                  Select store
                </option>

                {stores.map((store) => (
                  <option
                    key={store.id}
                    value={store.id}
                  >
                    {store.name}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="pickupLocation">
                Pickup Location
              </label>

              <input
                id="pickupLocation"
                name="pickupLocation"
                type="text"
                placeholder="Full pickup coordinates"
                value={formData.pickupLocation}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="deliveryLocation">
                Delivery Location
              </label>

              <input
                id="deliveryLocation"
                name="deliveryLocation"
                type="text"
                placeholder="Full drop-off coordinates"
                value={formData.deliveryLocation}
                onChange={handleChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="packageWeightKg">
                Package Weight (kg)
              </label>

              <input
                id="packageWeightKg"
                name="packageWeightKg"
                type="number"
                min="0.1"
                step="0.1"
                value={formData.packageWeightKg}
                onChange={handleChange}
                required
              />
            </div>
          </div>

          {error && (
            <p className="error-message">
              {String(error)}
            </p>
          )}

          {message && (
            <p className="success-message">
              {message}
            </p>
          )}

          <button
            type="submit"
            className="primary-button"
            disabled={submitting}
          >
            {submitting
              ? "Creating Delivery..."
              : "Create New Delivery"}
          </button>
        </form>
      </div>
    </section>
  );
}

export default CreateTask;