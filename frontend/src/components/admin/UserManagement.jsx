import React, {
    useEffect,
    useState
} from "react";

import adminService from "../../services/adminService";

function UserManagement() {

    const [users, setUsers] = useState([]);
    const [error, setError] = useState("");

    useEffect(() => {
        loadUsers();
    }, []);

    const loadUsers = async () => {

        try {

            const data =
                await adminService.getUsers();

            setUsers(data);

        } catch (err) {

            setError(
                "Unable to load users"
            );
        }
    };

    return (
        <div className="user-management">

            <h1>
                User Management
            </h1>

            {error && (
                <p className="error-message">
                    {error}
                </p>
            )}

            {users.map((user) => (

                <div
                    key={user.id}
                    className="user-card"
                >

                    <h3>
                        {user.username}
                    </h3>

                    <p>
                        Email: {user.email}
                    </p>

                    <p>
                        Role: {user.role}
                    </p>

                    <p>
                        Status:{" "}
                        {user.active
                            ? "Active"
                            : "Revoked"}
                    </p>

                </div>

            ))}

        </div>
    );
}

export default UserManagement;