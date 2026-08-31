import React, {
    useState
} from "react";

import taskService from "../../services/taskService";

function CreateTask() {

    const [form, setForm] = useState({
        parcelName: "",
        pickupLocation: "",
        deliveryLocation: "",
        packageWeightKg: "",
        storeId: ""
    });

    const [message, setMessage] = useState("");
    const [error, setError] = useState("");

    const handleChange = (event) => {

        const {
            name,
            value
        } = event.target;

        setForm({
            ...form,
            [name]: value
        });
    };

    const handleSubmit = async (event) => {

        event.preventDefault();

        setMessage("");
        setError("");

        if (
            !form.parcelName.trim() ||
            !form.pickupLocation.trim() ||
            !form.deliveryLocation.trim() ||
            !form.packageWeightKg ||
            !form.storeId
        ) {
            setError(
                "Please fill all required fields"
            );

            return;
        }

        try {

            const taskData = {
                parcelName:
                    form.parcelName,

                pickupLocation:
                    form.pickupLocation,

                deliveryLocation:
                    form.deliveryLocation,

                packageWeightKg:
                    Number(form.packageWeightKg),

                storeId:
                    Number(form.storeId)
            };

            await taskService.createTask(
                taskData
            );

            setMessage(
                "Task created successfully"
            );

            setForm({
                parcelName: "",
                pickupLocation: "",
                deliveryLocation: "",
                packageWeightKg: "",
                storeId: ""
            });

        } catch (err) {

            setError(
                err.response?.data?.message ||
                err.response?.data ||
                "Failed to create task"
            );
        }
    };

    return (
        <div className="create-task">

            <h1>
                Create New Delivery
            </h1>

            <form onSubmit={handleSubmit}>

                <input
                    type="text"
                    name="parcelName"
                    placeholder="Parcel Name"
                    value={form.parcelName}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="pickupLocation"
                    placeholder="Pickup Location"
                    value={form.pickupLocation}
                    onChange={handleChange}
                    required
                />

                <input
                    type="text"
                    name="deliveryLocation"
                    placeholder="Delivery Location"
                    value={form.deliveryLocation}
                    onChange={handleChange}
                    required
                />

                <input
                    type="number"
                    name="packageWeightKg"
                    placeholder="Package Weight (kg)"
                    value={form.packageWeightKg}
                    onChange={handleChange}
                    min="0"
                    step="0.1"
                    required
                />

                <input
                    type="number"
                    name="storeId"
                    placeholder="Store ID"
                    value={form.storeId}
                    onChange={handleChange}
                    required
                />

                {error && (
                    <p className="error-message">
                        {error}
                    </p>
                )}

                {message && (
                    <p className="success-message">
                        {message}
                    </p>
                )}

                <button type="submit">
                    Create New Delivery
                </button>

            </form>

        </div>
    );
}

export default CreateTask;