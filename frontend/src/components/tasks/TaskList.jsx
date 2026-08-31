import React, {
    useEffect,
    useState
} from "react";

import { useSelector } from "react-redux";
import taskService from "../../services/taskService";

function TaskList() {

    const user = useSelector(
        (state) => state.auth.user
    );

    const [tasks, setTasks] = useState([]);
    const [couriers, setCouriers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        loadTasks();

        if (
            user?.role === "DISPATCH_MANAGER"
        ) {
            loadCouriers();
        }
    }, [user]);

    const loadTasks = async () => {

        try {
            setLoading(true);

            const data =
                await taskService.getAllTasks();

            setTasks(data);

        } catch (err) {
            setError(
                "Unable to load delivery tasks"
            );
        } finally {
            setLoading(false);
        }
    };

    const loadCouriers = async () => {

        try {

            const data =
                await taskService.getAvailableCouriers();

            setCouriers(data);

        } catch (err) {
            console.error(err);
        }
    };

    const assignCourier = async (
        taskId,
        courierId
    ) => {

        if (!courierId) {
            return;
        }

        try {

            await taskService.assignTask(
                taskId,
                courierId
            );

            await loadTasks();

        } catch (err) {

            setError(
                "Unable to assign courier"
            );
        }
    };

    const getStatusText = (status) => {

        switch (status) {

            case "OPEN":
                return "Open";

            case "PENDING":
                return "Pending";

            case "PICKED_UP":
                return "Picked Up";

            case "COMPLETED":
                return "Completed";

            case "CANCELLED":
                return "Cancelled";

            default:
                return status;
        }
    };

    if (loading) {
        return <p>Loading tasks...</p>;
    }

    return (
        <div className="task-list">

            <h1>
                Logistics Optimization Queue
            </h1>

            {error && (
                <p className="error-message">
                    {error}
                </p>
            )}

            {tasks.length === 0 ? (

                <p>
                    No delivery tasks found.
                </p>

            ) : (

                <div>

                    {tasks.map((task) => (

                        <div
                            className="task-card"
                            key={task.id}
                        >

                            <h3>
                                Task #{task.id}
                            </h3>

                            <p>
                                Parcel:{" "}
                                {task.parcelName}
                            </p>

                            <p>
                                Pickup:{" "}
                                {task.pickupLocation}
                            </p>

                            <p>
                                Delivery:{" "}
                                {task.deliveryLocation}
                            </p>

                            <p>
                                Weight:{" "}
                                {task.packageWeightKg} kg
                            </p>

                            <p>
                                Status:{" "}
                                <strong>
                                    {getStatusText(
                                        task.status
                                    )}
                                </strong>
                            </p>

                            {user?.role ===
                                "DISPATCH_MANAGER" && (

                                <div>

                                    {task.status ===
                                        "OPEN" && (

                                        <>
                                            <select
                                                defaultValue=""
                                                onChange={(e) =>
                                                    assignCourier(
                                                        task.id,
                                                        e.target.value
                                                    )
                                                }
                                            >

                                                <option
                                                    value=""
                                                    disabled
                                                >
                                                    Select Courier
                                                </option>

                                                {couriers.map(
                                                    (courier) => (

                                                        <option
                                                            key={
                                                                courier.id
                                                            }
                                                            value={
                                                                courier.id
                                                            }
                                                        >
                                                            {
                                                                courier.username
                                                            }
                                                        </option>

                                                    )
                                                )}

                                            </select>

                                            <button
                                                type="button"
                                                onClick={() => {}}
                                            >
                                                Assign
                                            </button>

                                        </>
                                    )}

                                    {task.status ===
                                        "PENDING" && (

                                        <button
                                            type="button"
                                            onClick={() => {}}
                                        >
                                            Reassign
                                        </button>

                                    )}

                                </div>
                            )}

                        </div>
                    ))}

                </div>
            )}

        </div>
    );
}

export default TaskList;