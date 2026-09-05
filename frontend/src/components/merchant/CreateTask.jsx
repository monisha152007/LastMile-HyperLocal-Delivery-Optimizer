import React, { useEffect, useState } from "react";
import merchantService from "../../services/merchantService";
import taskService from "../../services/taskService";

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
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    // Required validation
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
          <p className="eyebrow">MERCHANT OPERATIONS</p>

          <h1>Create Delivery Task</h1>

          <p className="page-description">
            Create a new delivery request for your store.
          </p>
        </div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit}>

          {/* T22 - parcel name MUST be required */}
          <div className="form-group">
            <label htmlFor="parcelName">
              Parcel Name
            </label>

            <input
              id="parcelName"
              name="parcelName"
              type="text"
              placeholder="e.g. Artisanal Bread Batch A"
              value={form.parcelName}
              onChange={handleChange}
              required
            />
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
              value={form.pickupLocation}
              onChange={handleChange}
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
              value={form.deliveryLocation}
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
              min="0"
              step="0.01"
              placeholder="e.g. 2.5"
              value={form.packageWeightKg}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="storeId">
              Store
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

          {error && (
            <div className="error-panel">
              {String(error)}
            </div>
          )}

          {success && (
            <div className="success-panel">
              {success}
            </div>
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