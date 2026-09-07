import React, { useEffect, useState } from "react";
import merchantService from "../../services/merchantService";
import taskService from "../../services/taskService";

function CreateTask() {
  const [stores, setStores] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    parcelName: "",
    pickupLocation: "",
    deliveryLocation: "",
    packageWeightKg: "",
    storeId: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    loadStores();
  }, []);

  const loadStores = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await merchantService.getMyStores();

      const list = Array.isArray(data)
        ? data
        : data?.content || [];

      setStores(list);

      if (list.length > 0) {
        setForm((prev) => ({
          ...prev,
          storeId: prev.storeId || list[0].id,
          pickupLocation:
            prev.pickupLocation ||
            list[0].address ||
            "",
        }));
      }
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          err.message ||
          "Unable to load your stores."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (name === "storeId") {
      const selectedStore = stores.find(
        (store) => String(store.id) === String(value)
      );

      if (selectedStore) {
        setForm((prev) => ({
          ...prev,
          storeId: value,
          pickupLocation:
            selectedStore.address || "",
        }));
      }
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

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

    if (!form.packageWeightKg) {
      setError("Package weight is required.");
      return;
    }

    if (!form.storeId) {
      setError("Please select an origin outlet.");
      return;
    }

    try {
      await taskService.createTask({
        parcelName: form.parcelName.trim(),
        deliveryLocation:
          form.deliveryLocation.trim(),
        packageWeightKg:
          Number(form.packageWeightKg),
        storeId: Number(form.storeId),
        pickupLocation:
          form.pickupLocation,
      });

      setSuccess("Delivery created successfully.");

      setForm({
        parcelName: "",
        pickupLocation:
          stores.find(
            (store) =>
              String(store.id) ===
              String(form.storeId)
          )?.address || "",
        deliveryLocation: "",
        packageWeightKg: "",
        storeId: form.storeId,
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          err.message ||
          "Unable to create delivery."
      );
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
    <section className="page-section create-task-page">

      <div className="page-header">
        <div>
          <p className="eyebrow">
            MERCHANT OPERATIONS
          </p>

          <h1>
            New Delivery Deployment
          </h1>

          <p className="page-description">
            Configure and launch a new hyper-local
            shipment mission.
          </p>
        </div>
      </div>

      <form
        className="delivery-form"
        onSubmit={handleSubmit}
      >

        <div className="form-group">

          <label htmlFor="parcelName">
            Delivery Parcel Name
          </label>

          <input
            id="parcelName"
            name="parcelName"
            type="text"
            placeholder="e.g., Artisanal Bread Batch A"
            value={form.parcelName}
            onChange={handleChange}
            required
          />

        </div>

        <div className="form-group">

          <label htmlFor="storeId">
            Origin Outlet
          </label>

          <select
            id="storeId"
            name="storeId"
            value={form.storeId}
            onChange={handleChange}
            required
          >
            <option value="">
              Select Origin Outlet
            </option>

            {stores.map((store) => (
              <option
                key={store.id}
                value={store.id}
              >
                {store.name}
                {store.address
                  ? ` (${store.address})`
                  : ""}
              </option>
            ))}
          </select>

        </div>

        <div className="form-group">

          <label htmlFor="deliveryLocation">
            Destination Address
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
            placeholder="e.g. 2.5"
            min="0.1"
            step="0.1"
            value={form.packageWeightKg}
            onChange={handleChange}
            required
          />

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
          className="create-delivery-button"
        >
          Create New Delivery
        </button>

      </form>

    </section>
  );
}

export default CreateTask;