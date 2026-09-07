import React, { useEffect, useState } from "react";
import merchantService from "../../services/merchantService";
import taskService from "../../services/taskService";

function CreateTask() {
  const [stores, setStores] = useState([]);

  const [form, setForm] = useState({
    parcelName: "",
    storeId: "",
    deliveryLocation: "",
    packageWeightKg: "",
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

    if (!form.storeId) {
      setError("Please select an origin outlet.");
      return;
    }

    try {
      setSubmitting(true);

      const selectedStore = stores.find(
        (store) => String(store.id) === String(form.storeId)
      );

      const pickupLocation =
        selectedStore?.address ||
        selectedStore?.location ||
        selectedStore?.name ||
        "";

      await taskService.createTask({
        parcelName: form.parcelName.trim(),

        pickupLocation: pickupLocation,

        deliveryLocation:
          form.deliveryLocation.trim(),

        packageWeightKg:
          form.packageWeightKg === ""
            ? null
            : Number(form.packageWeightKg),

        storeId: Number(form.storeId),
      });

      setSuccess(
        "Delivery task created successfully."
      );

      setForm({
        parcelName: "",
        storeId:
          stores.length > 0
            ? stores[0].id
            : "",
        deliveryLocation: "",
        packageWeightKg: "",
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
      <section className="merchant-page">

        <div className="loading-state">
          <div className="spinner"></div>

          <p>
            Preparing Logistics Terminal...
          </p>
        </div>

      </section>
    );
  }

  return (
    <section className="merchant-page">

      <div className="merchant-page-header">
        <div className="merchant-title-line"></div>

        <div>
          <h1>
            New Delivery Deployment
          </h1>

          <p>
            Configure and launch a new hyper-local shipment mission.
          </p>
        </div>
      </div>

      <div className="new-delivery-card">

        <form onSubmit={handleSubmit}>

          {/* PARCEL */}

          <div className="new-delivery-field">

            <label htmlFor="parcelName">
              Delivery Parcel Name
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


          {/* OUTLET */}

          <div className="new-delivery-field">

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
                  {store.name ||
                    store.storeName ||
                    `Store ${store.id}`}
                  {store.address
                    ? ` (${store.address})`
                    : ""}
                </option>

              ))}

            </select>

          </div>


          {/* DESTINATION */}

          <div className="new-delivery-field">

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


          {/* WEIGHT */}

          <div className="new-delivery-field">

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


          {/* ERROR */}

          {error && (
            <div className="error-panel">
              {String(error)}
            </div>
          )}


          {/* SUCCESS */}

          {success && (
            <div className="success-panel">
              {success}
            </div>
          )}


          {/* BUTTON */}

          <button
            type="submit"
            className="new-delivery-button"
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