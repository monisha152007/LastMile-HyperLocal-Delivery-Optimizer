import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

import authService from "../services/authService";
import { login } from "../store/slices/authSlice";

function Login() {
    const dispatch = useDispatch();
    const navigate = useNavigate();

    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    const handleSubmit = async (event) => {
        event.preventDefault();

        setError("");

        // Prevent API call when fields are empty
        if (!username.trim() || !password.trim()) {
            setError("Username and password are required");
            return;
        }

        try {
            setLoading(true);

            const response = await authService.login(
                username,
                password
            );

            /*
             * Expected backend response:
             *
             * {
             *   token: "...",
             *   username: "ram",
             *   role: "DISPATCH_MANAGER"
             * }
             */

            dispatch(login(response));

            // Navigate according to role
            switch (response.role) {
                case "PLATFORM_ADMIN":
                    navigate("/admin");
                    break;

                case "DISPATCH_MANAGER":
                    navigate("/tasks");
                    break;

                case "MERCHANT_PARTNER":
                    navigate("/merchant");
                    break;

                case "FIELD_COURIER":
                    navigate("/courier");
                    break;

                default:
                    navigate("/");
            }

        } catch (err) {

            const message =
                err.response?.data?.message ||
                err.response?.data ||
                "Invalid username or password";

            if (
                message
                    .toString()
                    .toLowerCase()
                    .includes("revoked")
            ) {
                setError("Your account has been revoked");
            } else {
                setError(message.toString());
            }

        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="login-page">

            <div className="login-container">

                <h1>LastMile</h1>

                <h2>Login</h2>

                <form onSubmit={handleSubmit}>

                    <div>
                        <label htmlFor="username">
                            Username
                        </label>

                        <input
                            id="username"
                            type="text"
                            placeholder="Username"
                            value={username}
                            onChange={(event) =>
                                setUsername(event.target.value)
                            }
                        />
                    </div>

                    <div>
                        <label htmlFor="password">
                            Password
                        </label>

                        <input
                            id="password"
                            type="password"
                            placeholder="Password"
                            value={password}
                            onChange={(event) =>
                                setPassword(event.target.value)
                            }
                        />
                    </div>

                    {error && (
                        <p className="error-message">
                            {error}
                        </p>
                    )}

                    <button
                        type="submit"
                        disabled={loading}
                    >
                        {loading ? "Logging in..." : "Login"}
                    </button>

                </form>

            </div>

        </div>
    );
}

export default Login;