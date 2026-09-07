import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import authService from "../services/authService";
import { loginSuccess } from "../store/slices/authSlice";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    setError("");

    if (!username.trim() || !password.trim()) {
      setError("Login is invalid. Please check your credentials.");
      return;
    }

    setLoading(true);

    try {
      const data = await authService.login(
        username.trim(),
        password
      );

      console.log("LOGIN RESPONSE:", data);

      /*
        Backend should return:

        {
          "token": "eyJhbGci...",
          "username": "ram",
          "role": "DISPATCH_MANAGER"
        }
      */

      if (!data || !data.token) {
        throw new Error("Invalid login response.");
      }

      let token = data.token;

      /*
        Protect against token accidentally being returned
        as an object.
      */
      if (typeof token === "object") {
        token =
          token.token ||
          token.value ||
          token.accessToken ||
          token.jwt;
      }

      if (!token || typeof token !== "string") {
        throw new Error("Invalid token received from server.");
      }

      const user = {
        username: data.username || username.trim(),
        role: data.role || "",
      };

      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      dispatch(
        loginSuccess({
          token: token,
          username: user.username,
          role: user.role,
        })
      );

      /*
        Send each role to its correct home page.
      */

      if (user.role === "PLATFORM_ADMIN") {
        navigate("/admin");
      } else if (user.role === "DISPATCH_MANAGER") {
        navigate("/");
      } else if (user.role === "MERCHANT_PARTNER") {
        navigate("/merchant");
      } else if (user.role === "FIELD_COURIER") {
        navigate("/courier");
      } else {
        navigate("/");
      }

    } catch (err) {
      console.error("LOGIN ERROR:", err);

      const status = err.response?.status;

      if (status === 403) {
        setError(
          "Your access has been revoked by the administrator."
        );
      } else {
        setError(
          "Login is invalid. Please check your credentials."
        );
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">

      <div className="login-card">

        <p className="eyebrow">
          LASTMILE LOGISTICS
        </p>

        <h1>Secure Login</h1>

        <p className="login-description">
          Sign in to access the delivery management platform.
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
              onChange={(e) => setUsername(e.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">
              Password
            </label>

            <input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
            />
          </div>

          {error && (
            <div className="error-panel">
              {error}
            </div>
          )}

          <button
            type="submit"
            className="login-button"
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