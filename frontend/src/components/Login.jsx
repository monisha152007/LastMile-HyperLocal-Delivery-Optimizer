import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import authService from "../services/authService";
import { loginSuccess, loginFailure } from "../store/slices/authSlice";

function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setLoading(true);

    try {
      const response = await authService.login({
        username,
        password,
      });

      const data = response?.data || response;

      dispatch(
        loginSuccess({
          token: data.token,
          username: data.username || username,
          role: data.role,
        })
      );

      navigate("/");
    } catch (err) {
      const status = err.response?.status;

      // T30 - exact revoked account message
      if (status === 403) {
        const message =
          "Your access has been revoked by the administrator.";

        setError(message);
        dispatch(loginFailure(message));
        return;
      }

      const message =
        err.response?.data?.message ||
        err.response?.data ||
        "Login is invalid. Please check your credentials.";

      setError(String(message));
      dispatch(loginFailure(String(message)));
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="login-page">
      <div className="login-card">

        <div className="login-header">
          <p className="eyebrow">
            LASTMILE LOGISTICS
          </p>

          <h1>Secure Login</h1>

          <p>
            Sign in to access the delivery management
            platform.
          </p>
        </div>

        <form onSubmit={handleSubmit}>

          <div className="form-group">
            <label htmlFor="username">
              Username
            </label>

            <input
              id="username"
              name="username"
              type="text"
              placeholder="e.g. dispatch_01"
              value={username}
              onChange={(event) =>
                setUsername(event.target.value)
              }
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">
              Password
            </label>

            <input
              id="password"
              name="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(event) =>
                setPassword(event.target.value)
              }
              required
            />
          </div>

          {error && (
            <div
              className="error-panel"
              role="alert"
            >
              {error}
            </div>
          )}

          <button
            type="submit"
            className="primary-button"
            disabled={loading}
          >
            {loading
              ? "Verifying Identity..."
              : "Login"}
          </button>
        </form>
      </div>
    </main>
  );
}

export default Login;