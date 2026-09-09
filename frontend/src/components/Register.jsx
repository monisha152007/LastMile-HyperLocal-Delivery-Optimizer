import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import authService from "../services/authService";

import "./Register.css";

function Register() {
  const navigate = useNavigate();

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "MERCHANT_PARTNER",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!form.username.trim()) {
      setError("Username is required.");
      return;
    }

    if (!form.email.trim()) {
      setError("Email is required.");
      return;
    }

    if (
      form.password.length < 8 ||
      !/[A-Za-z]/.test(form.password) ||
      !/[0-9]/.test(form.password) ||
      !/[^A-Za-z0-9]/.test(form.password)
    ) {
      setError(
        "Password must contain at least 8 characters, one alphabet, one number, and one symbol."
      );
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    try {
      setLoading(true);

      await authService.register({
        username: form.username.trim(),
        password: form.password,
        email: form.email.trim(),
        role: form.role,
      });

      setSuccess(
        "Registration successful. You can now login."
      );

      setForm({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
        role: "MERCHANT_PARTNER",
      });
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          err.message ||
          "Unable to register user."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="register-page">
      <div className="register-card">
        <div className="register-logo">
          LASTMILE
        </div>

        <div className="register-heading">
          <p className="register-eyebrow">
            LASTMILE LOGISTICS
          </p>

          <h1>Create Account</h1>

          <p>
            Register to access the delivery management
            platform.
          </p>
        </div>

        {error && (
          <div className="register-error" role="alert">
            {String(error)}
          </div>
        )}

        {success && (
          <div className="register-success" role="alert">
            {success}
          </div>
        )}

        <form
          className="register-form"
          onSubmit={handleSubmit}
        >
          <div className="register-field">
            <label htmlFor="register-username">
              Username
            </label>

            <input
              id="register-username"
              name="username"
              type="text"
              placeholder="Enter username"
              value={form.username}
              onChange={handleChange}
              required
            />
          </div>

          <div className="register-field">
            <label htmlFor="register-email">
              Email
            </label>

            <input
              id="register-email"
              name="email"
              type="email"
              placeholder="Enter email address"
              value={form.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="register-field">
            <label htmlFor="register-password">
              Password
            </label>

            <input
              id="register-password"
              name="password"
              type="password"
              placeholder="Minimum 8 characters"
              value={form.password}
              onChange={handleChange}
              required
            />
          </div>

          <div className="register-field">
            <label htmlFor="register-confirm-password">
              Confirm Password
            </label>

            <input
              id="register-confirm-password"
              name="confirmPassword"
              type="password"
              placeholder="Re-enter password"
              value={form.confirmPassword}
              onChange={handleChange}
              required
            />
          </div>

          <div className="register-field">
            <label htmlFor="register-role">
              Role
            </label>

            <select
              id="register-role"
              name="role"
              value={form.role}
              onChange={handleChange}
            >
              <option value="MERCHANT_PARTNER">
                Merchant Partner
              </option>

              <option value="FIELD_COURIER">
                Field Courier
              </option>
              <option value="DISPATCH_MANAGER">
                Dispatch Manager
              </option>
            </select>
          </div>

          <button
            type="submit"
            className="register-button"
            disabled={loading}
          >
            {loading
              ? "Creating Account..."
              : "Register"}
          </button>
        </form>

        <div className="login-link">
          Already have an account?{" "}
          <Link to="/login">
            Login
          </Link>
        </div>
      </div>
    </main>
  );
}

export default Register;