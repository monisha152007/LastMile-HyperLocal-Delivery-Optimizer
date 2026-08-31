import React, { useEffect, useState } from "react";
import merchantService from "../../services/merchantService";

function MyOrders() {

    const [tasks, setTasks] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        loadOrders();
    }, []);

    const loadOrders = async () => {
        try {
            const data = await merchantService.getMyTasks();
            setTasks(data);
        } catch (err) {
            setError("Unable to load orders");
        }
    };

    return (
        <div className="my-orders">

            <h1>Merchant Order Management</h1>

            {error && (
                <p className="error-message">
                    {error}
                </p>
            )}

            {tasks.length === 0 ? (
                <p>No orders found.</p>
            ) : (
                tasks.map((task) => (
                    <div
                        key={task.id}
                        className="order-card"
                    >
                        <h3>
                            Order #{task.id}
                        </h3>

                        <p>
                            Parcel: {task.parcelName}
                        </p>

                        <p>
                            Status: {task.status}
                        </p>

                        <p>
                            Pickup: {task.pickupLocation}
                        </p>

                        <p>
                            Delivery: {task.deliveryLocation}
                        </p>
                    </div>
                ))
            )}

        </div>
    );
}

export default MyOrders;
