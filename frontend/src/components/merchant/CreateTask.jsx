import React, { useEffect, useState } from "react";
import merchantService from "../../services/merchantService";
import taskService from "../../services/taskService";
import "./CreateTask.css";

function CreateTask() {
  const [stores, setStores] = useState([]);

  const [form, setForm] = useState({
    parcelName: "",
    pickupLocation: "",
    deliveryLocation: "",
    packageWeightKg: "",
    storeId: "",
  });

  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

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

        if (list.length > 0) {
          setForm((prev) => ({
            ...prev,
            storeId: list[0].id,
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
        setLoading(false);
      }
    };

    loadStores();
  }, []);

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!form.parcelName.trim()) {
      setError("Parcel name is required.");
      return;
    }

    if (!form.deliveryLocation.trim()) {
      setError("Delivery location is required.");
      return;
    }

    try {
      setSubmitting(true);

      await taskService.createTask({
        parcelName: form.parcelName,
        pickupLocation: form.pickupLocation,
        deliveryLocation: form.deliveryLocation,
        packageWeightKg:
          form.packageWeightKg === ""
            ? null
            : Number(form.packageWeightKg),
        storeId:
          form.storeId === ""
            ? null
            : Number(form.storeId),
      });

      setSuccess("Delivery task created successfully.");

      setForm({
        parcelName: "",
        pickupLocation: "",
        deliveryLocation: "",
        packageWeightKg: "",
        storeId: stores.length > 0 ? stores[0].id : "",
      });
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

  if (loading) {
    return (
      <section className="create-task-page">
        <div className="create-task-loading">
          <div className="create-task-spinner"></div>
          <p>Preparing Logistics Terminal...</p>
        </div>
      </section>
    );
  }

  return (
    <section className="create-task-page">
      <div className="create-task-container">

        {/* Page Header */}
        <div className="create-task-header">
          <div>
            <p className="create-task-eyebrow">
              MERCHANT OPERATIONS
            </p>

            <h1>New Delivery Deployment</h1>

            <p className="create-task-subtitle">
              Create and dispatch a new delivery request from your store.
            </p>
          </div>

          <div className="deployment-badge">
            <span className="status-dot"></span>
            LOGISTICS READY
          </div>
        </div>

        {/* Main Card */}
        <div className="create-task-card">

          <div className="create-task-card-header">
            <div className="card-icon">
              +
            </div>

            <div>
              <h2>Delivery Details</h2>
              <p>
                Enter the shipment information below to create a new mission.
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit}>

            <div className="form-grid">

              {/* Parcel Name */}
              <div className="task-field full-width">
                <label htmlFor="parcelName">
                  Parcel Name
                  <span>*</span>
                </label>

                <input
                  id="parcelName"
                  name="parcelName"
                  type="text"
                  placeholder="e.g., Artisanal Bread"
                  value={form.parcelName}
                  onChange={handleChange}
                  required
                />

                <small>
                  Give the shipment a recognizable name.
                </small>
              </div>

              {/* Pickup Location */}
              <div className="task-field">
                <label htmlFor="pickupLocation">
                  Pickup Location
                </label>

                <input
                  id="pickupLocation"
                  name="pickupLocation"
                  type="text"
                  placeholder="Full pickup coordinates"
                  value={form.pickupLocation}
                  onChange={handleChange}
                />
              </div>

              {/* Delivery Location */}
              <div className="task-field">
                <label htmlFor="deliveryLocation">
                  Delivery Location
                  <span>*</span>
                </label>

                <input
                  id="deliveryLocation"
                  name="deliveryLocation"
                  type="text"
                  placeholder="Full drop-off coordinates"
                  value={form.deliveryLocation}
                  onChange={handleChange}
                  required
                />
              </div>

              {/* Package Weight */}
              <div className="task-field">
                <label htmlFor="packageWeightKg">
                  Package Weight
                </label>

                <div className="input-with-unit">
                  <input
                    id="packageWeightKg"
                    name="packageWeightKg"
                    type="number"
                    min="0"
                    step="0.01"
                    placeholder="e.g. 2.5"
                    value={form.packageWeightKg}
                    onChange={handleChange}
                  />

                  <span>KG</span>
                </div>
              </div>

              {/* Store */}
              <div className="task-field">
                <label htmlFor="storeId">
                  Origin Outlet
                </label>

                <select
                  id="storeId"
                  name="storeId"
                  value={form.storeId}
                  onChange={handleChange}
                >
                  <option value="">
                    Select Store
                  </option>

                  {stores.map((store) => (
                    <option
                      key={store.id}
                      value={store.id}
                    >
                      {store.name ||
                        store.storeName ||
                        `Store ${store.id}`}
                    </option>
                  ))}
                </select>
              </div>

            </div>

            {/* Error */}
            {error && (
              <div className="task-message error-message">
                <strong>!</strong>
                <span>{String(error)}</span>
              </div>
            )}

            {/* Success */}
            {success && (
              <div className="task-message success-message">
                <strong>✓</strong>
                <span>{success}</span>
              </div>
            )}

            {/* Footer */}
            <div className="create-task-footer">

              <div className="required-note">
                <span>*</span>
                Required information
              </div>

              <button
                type="submit"
                className="create-delivery-button"
                disabled={submitting}
              >
                {submitting ? (
                  <>
                    <span className="button-spinner"></span>
                    Creating Delivery...
                  </>
                ) : (
                  <>
                    Create New Delivery
                    <span className="button-arrow">→</span>
                  </>
                )}
              </button>

            </div>

          </form>
        </div>

        {/* Bottom information */}
        <div className="deployment-info">
          <div className="info-item">
            <span className="info-number">01</span>
            <div>
              <strong>Enter Details</strong>
              <p>Provide accurate shipment information.</p>
            </div>
          </div>

          <div className="info-line"></div>

          <div className="info-item">
            <span className="info-number">02</span>
            <div>
              <strong>Create Mission</strong>
              <p>Your delivery enters the dispatch queue.</p>
            </div>
          </div>

          <div className="info-line"></div>

          <div className="info-item">
            <span className="info-number">03</span>
            <div>
              <strong>Track Delivery</strong>
              <p>Monitor progress from your orders.</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}

export default CreateTask;