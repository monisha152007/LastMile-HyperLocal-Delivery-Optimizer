import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate } from "react-router-dom";
import axios from "axios";

import {
  loginSuccess,
  loginFailure
} from "../store/slices/authSlice";

function Login() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const auth = useSelector((state) => state.auth);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");

    // Frontend validation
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
          password: password
        }
      );

      const data = response.data;

      const user = {
        username: data.username,
        role: data.role
      };

      // Store authentication details
      localStorage.setItem("token", data.token);
      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      // Update Redux global state
      dispatch(
        loginSuccess({
          token: data.token,
          user: user
        })
      );

      // Go to dashboard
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

  const finalError =
    error || auth?.error || "";

  const isRevoked =
    String(finalError)
      .toLowerCase()
      .includes("revoked");

  const isInvalid =
    String(finalError)
      .toLowerCase()
      .includes("invalid") ||
    String(finalError)
      .toLowerCase()
      .includes("not found");

  return (
    <div className="login-page">

      <div className="login-card">

        <div className="brand-mark">
          LAST<span>MILE</span>
        </div>

        <h1>
          Logistics Command Center
        </h1>

        <p className="login-subtitle">
          Secure delivery management terminal
        </p>

        <form onSubmit={handleSubmit}>

          {/* Username */}

          <div className="form-group">

            <label htmlFor="username">
              Username
            </label>

            <input
              id="username"
              type="text"
              placeholder="e.g. dispatch_01"
              value={username}
              onChange={(event) =>
                setUsername(event.target.value)
              }
              autoComplete="username"
            />

          </div>

          {/* Password */}

          <div className="form-group">

            <label htmlFor="password">
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="••••••"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              autoComplete="current-password"
            />

          </div>

          {/* Revoked account message */}

          {isRevoked && (
            <p className="error-message">
              Your access has been revoked by the administrator.
            </p>
          )}

          {/* Invalid login message */}

          {isInvalid && !isRevoked && (
            <p className="error-message">
              Login is invalid. Please check your credentials.
            </p>
          )}

          {/* Other errors */}

          {!isRevoked &&
            !isInvalid &&
            finalError && (
              <p className="error-message">
                {finalError}
              </p>
            )}

          {/* Login button */}

          <button
            type="submit"
            className="primary-button login-button"
            disabled={loading}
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