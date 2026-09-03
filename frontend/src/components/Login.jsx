import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";

import authService from "../services/authService";
import {
  setLoginSuccess,
  setLoginFailure
} from "../store/slices/authSlice";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const auth = useSelector((state) => state.auth);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [localError, setLocalError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();

    setLocalError("");

    if (!username.trim() || !password.trim()) {
      setLocalError("Please enter username and password.");
      return;
    }

    setLoading(true);

    try {
      const response = await authService.login(
        username.trim(),
        password
      );

      const user = {
        username: response.username,
        role: response.role
      };

      dispatch(
        setLoginSuccess({
          token: response.token,
          user
        })
      );

      if (response.role === "PLATFORM_ADMIN") {
        navigate("/admin/users");
      } else if (response.role === "DISPATCH_MANAGER") {
        navigate("/tasks");
      } else if (response.role === "MERCHANT_PARTNER") {
        navigate("/merchant");
      } else if (response.role === "FIELD_COURIER") {
        navigate("/courier");
      } else {
        navigate("/");
      }
    } catch (error) {
      const message =
        error.response?.data?.message ||
        error.response?.data ||
        error.message ||
        "Login failed";

      dispatch(setLoginFailure(message));
      setLocalError(String(message));
    } finally {
      setLoading(false);
    }
  };

  const errorMessage = localError || auth.error || "";

  const isRevoked =
    errorMessage.toLowerCase().includes("revoked");

  const isInvalid =
    errorMessage.toLowerCase().includes("invalid") ||
    errorMessage.toLowerCase().includes("not found");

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
            <label htmlFor="username">Username</label>

            <input
              id="username"
              type="text"
              placeholder="e.g. dispatch_01"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              autoComplete="username"
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">Password</label>

            <input
              id="password"
              type="password"
              placeholder="••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              autoComplete="current-password"
            />
          </div>

          {isRevoked && (
            <p className="error-message">
              Your access has been revoked by the administrator.
            </p>
          )}

          {isInvalid && !isRevoked && (
            <p className="error-message">
              Login is invalid. Please check your credentials.
            </p>
          )}

          {!isRevoked && !isInvalid && localError && (
            <p className="error-message">{localError}</p>
          )}

          <button
            type="submit"
            className="primary-button login-button"
            disabled={loading}
          >
            {loading ? "Verifying Identity..." : "Login"}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Login;