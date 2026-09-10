import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import authService from "../services/authService";
import {
  loginSuccess,
  loginFailure
} from "../store/slices/authSlice";

import "./Login.css";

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
      setError(
        "Please enter your username and password."
      );
      return;
    }

    setLoading(true);

    try {
      const data = await authService.login({
        username: username.trim(),
        password: password,
      });

      console.log("LOGIN RESPONSE:", data);

      if (!data || !data.token) {
        throw new Error(
          "No token received from server."
        );
      }

      const user = {
        username:
          data.username || username.trim(),
        role: data.role,
      };

      localStorage.setItem(
        "token",
        data.token
      );

      localStorage.setItem(
        "user",
        JSON.stringify(user)
      );

      dispatch(
        loginSuccess({
          token: data.token,
          user: user,
        })
      );

      if (user.role === "PLATFORM_ADMIN") {
        navigate("/");
      } else if (
        user.role === "DISPATCH_MANAGER"
      ) {
        navigate("/");
      } else if (
        user.role === "MERCHANT_PARTNER"
      ) {
        navigate("/merchant");
      } else if (
        user.role === "FIELD_COURIER"
      ) {
        navigate("/courier");
      } else {
        navigate("/");
      }

    } catch (err) {
      console.error(
        "LOGIN ERROR:",
        err
      );

      const status =
        err?.response?.status;

      /*
       * Handle all authentication/
       * authorization failures with
       * one clean message.
       *
       * Do NOT display the backend
       * response body.
       */
      if (
        status >= 400 &&
        status < 500
      ) {
        const message =
          "Invalid username or password.";

        setError(message);

        dispatch(
          loginFailure(message)
        );

      } else {

        /*
         * Only use the server message for
         * non-authentication errors.
         */

        const message =
          "Unable to connect to the login server.";

        setError(message);

        dispatch(
          loginFailure(message)
        );
      }

    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">

      <div className="login-card">

        <div className="login-logo">
          LASTMILE
        </div>

        <div className="login-heading">

          <p className="login-eyebrow">
            LASTMILE LOGISTICS
          </p>

          <h1>
            Secure Login
          </h1>

          <p className="login-description">
            Sign in to access the delivery
            management platform.
          </p>

        </div>

        {error && (
          <div
            className="login-error"
            role="alert"
          >
            {error}
          </div>
        )}

        <form
          className="login-form"
          onSubmit={handleSubmit}
        >

          <div className="login-field">

            <label htmlFor="username">
              Username
            </label>

            <input
              id="username"
              name="username"
              type="text"
              placeholder="e.g. dispatch_01"
              value={username}
              onChange={(e) =>
                setUsername(e.target.value)
              }
              autoComplete="username"
            />

          </div>


          <div className="login-field">

            <label htmlFor="password">
              Password
            </label>

            <input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) =>
                setPassword(e.target.value)
              }
              autoComplete="current-password"
            />

          </div>


          <button
            type="submit"
            className="login-button"
            disabled={loading}
          >
            {loading
              ? "Verifying Identity..."
              : "Login"}
          </button>

        </form>


        <div className="register-link">

          <span>
            Don't have an account?
          </span>{" "}

          <Link to="/register">
            Register
          </Link>

        </div>

      </div>

    </main>
  );
}

export default Login;