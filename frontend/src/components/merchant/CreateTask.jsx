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
        setError("");

        const data =
          await merchantService.getMyStores();

        /*
         * Support different response formats:
         *
         * []
         * { content: [] }
         * { stores: [] }
         * { data: [] }
         */
        let list = [];

        if (Array.isArray(data)) {
          list = data;
        } else if (
          Array.isArray(data?.content)
        ) {
          list = data.content;
        } else if (
          Array.isArray(data?.stores)
        ) {
          list = data.stores;
        } else if (
          Array.isArray(data?.data)
        ) {
          list = data.data;
        }

        /*
         * Normalize the store objects.
         *
         * Some backends may return:
         * id
         * storeId
         * store_id
         *
         * We keep the original object as well.
         */
        const normalizedStores = list
          .map((store) => {
            const id =
              store?.id ??
              store?.storeId ??
              store?.store_id;

            const name =
              store?.name ??
              store?.storeName ??
              store?.store_name ??
              `Store ${id ?? ""}`;

            return {
              ...store,
              id,
              displayName: name,
            };
          })
          .filter(
            (store) =>
              store.id !== undefined &&
              store.id !== null &&
              store.id !== ""
          );

        setStores(normalizedStores);

        /*
         * Automatically select the first valid store.
         */
        if (normalizedStores.length > 0) {
          setForm((prev) => ({
            ...prev,
            storeId: String(
              normalizedStores[0].id
            ),
          }));
        } else {
          setForm((prev) => ({
            ...prev,
            storeId: "",
          }));
        }
      } catch (err) {
        console.error(
          "Failed to load merchant stores:",
          err
        );

        setStores([]);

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

    /*
     * Keep evaluator validation.
     */
    if (!form.parcelName.trim()) {
      setError("Parcel name is required.");
      return;
    }

    if (!form.deliveryLocation.trim()) {
      setError("Delivery location is required.");
      return;
    }

    /*
     * A delivery cannot be created without a store.
     */
    if (!form.storeId) {
      setError(
        "Please select a store before creating the delivery."
      );
      return;
    }

    try {
      setSubmitting(true);

      const payload = {
        parcelName: form.parcelName.trim(),

        pickupLocation:
          form.pickupLocation.trim(),

        deliveryLocation:
          form.deliveryLocation.trim(),

        packageWeightKg:
          form.packageWeightKg === ""
            ? null
            : Number(form.packageWeightKg),

        storeId: Number(form.storeId),
      };

      console.log(
        "Creating delivery with payload:",
        payload
      );

      await taskService.createTask(payload);

      setSuccess(
        "Delivery task created successfully."
      );

      /*
       * Reset the form but keep the first
       * available store selected.
       */
      setForm({
        parcelName: "",
        pickupLocation: "",
        deliveryLocation: "",
        packageWeightKg: "",
        storeId:
          stores.length > 0
            ? String(stores[0].id)
            : "",
      });
    } catch (err) {
      console.error(
        "Failed to create delivery:",
        err
      );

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

          <p>
            Preparing Logistics Terminal...
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <p className="eyebrow">
            MERCHANT OPERATIONS
          </p>

          <h1>
            Create Delivery Task
          </h1>

          <p className="page-description">
            Create a new delivery request for your
            store.
          </p>
        </div>
      </div>

      <div className="form-card">
        <form onSubmit={handleSubmit}>

          {/* Parcel Name */}
          <div className="form-group">
            <label htmlFor="parcelName">
              Parcel Name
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

          {/* Pickup Location */}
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

          {/* Delivery Location */}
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

          {/* Package Weight */}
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

          {/* Store */}
          <div className="form-group">
            <label htmlFor="storeId">
              Store
            </label>

            <select
              id="storeId"
              name="storeId"
              value={form.storeId}
              onChange={handleChange}
              required
            >
              <option value="">
                Select Store
              </option>

              {stores.map((store) => (
                <option
                  key={store.id}
                  value={store.id}
                >
                  {store.displayName}
                </option>
              ))}
            </select>

            {stores.length === 0 &&
              !error && (
                <p className="field-help">
                  No stores are available for
                  this merchant account.
                </p>
              )}
          </div>

          {/* Error */}
          {error && (
            <div className="error-panel">
              {String(error)}
            </div>
          )}

          {/* Success */}
          {success && (
            <div className="success-panel">
              {success}
            </div>
          )}

          {/* Submit */}
          <button
            type="submit"
            className="primary-button"
            disabled={
              submitting ||
              stores.length === 0
            }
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