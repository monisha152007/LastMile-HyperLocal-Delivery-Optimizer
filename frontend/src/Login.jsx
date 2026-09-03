import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import { loginSuccess, loginFailure } from "./store/slices/authSlice";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const auth = useSelector((state) => state.auth);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Please enter username and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post(
        "http://localhost:8081/api/auth/login",
        {
          username: username.trim(),
          password
        }
      );

      const data = response.data;

      const user = {
        username: data.username,
        role: data.role
      };

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(user));

      dispatch(
        loginSuccess({
          token: data.token,
          user
        })
      );

      navigate("/");
    } catch (err) {
      const serverMessage =
        err.response?.data?.message ||
        err.response?.data?.error ||
        err.response?.data ||
        err.message ||
        "Login failed";

      const message = String(serverMessage);

      setError(message);

      dispatch(loginFailure(message));
    } finally {
      setLoading(false);
    }
  };

  const finalError = error || auth?.error || "";

  const revoked =
    String(finalError).toLowerCase().includes("revoked");

  const invalid =
    String(finalError).toLowerCase().includes("invalid") ||
    String(finalError).toLowerCase().includes("not found");

  return (
    <div className="login-page">
      <div className="login-card">

        <div className="brand-mark">
          LAST<span>MILE</span>
        </div>

        <h1>Logistics Command Center</h1>

        <p className="login-subtitle">
          Secure delivery management terminal
        </p>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label htmlFor="username">
              Username
            </label>

            <input
              id="username"
              type="text"
              placeholder="e.g. dispatch_01"
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="••••••"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
            />
          </div>

          {revoked && (
            <p className="error-message">
              Your access has been revoked by the administrator.
            </p>
          )}

          {invalid && !revoked && (
            <p className="error-message">
              Login is invalid. Please check your credentials.
            </p>
          )}

          {!revoked && !invalid && finalError && (
            <p className="error-message">
              {finalError}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="primary-button login-button"
          >
            {loading
              ? "Verifying Identity..."
              : "Login"}
          </button>

        </form>
      </div>
    </div>
  );
}

export default Login;