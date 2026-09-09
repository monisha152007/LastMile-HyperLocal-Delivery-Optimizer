import React, { useEffect, useState } from "react";

import adminService from "../../services/adminService";
import authService from "../../services/authService";
import EmptyState from "../common/EmptyState";

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    username: "",
    email: "",
    password: "",
    confirmPassword: "",
    role: "FIELD_COURIER",
  });

  const [registering, setRegistering] = useState(false);
  const [registerError, setRegisterError] = useState("");
  const [registerSuccess, setRegisterSuccess] = useState("");

  useEffect(() => {
    loadUsers();
  }, []);

  const loadUsers = async () => {
    setLoading(true);
    setError("");

    try {
      const data = await adminService.getUsers();

      const list = Array.isArray(data)
        ? data
        : data?.content || [];

      const filteredUsers = list.filter(
        (user) => user.role !== "PLATFORM_ADMIN"
      );

      setUsers(filteredUsers);
    } catch (err) {
      setError(
        err.response?.data?.message ||
          err.response?.data ||
          err.message ||
          "Unable to load users."
      );
    } finally {
      setLoading(false);
    }
  };

  const handleToggleStatus = async (user) => {
    const active =
      user.active !== undefined
        ? user.active
        : user.isActive;

    const action = active ? "revoke" : "restore";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} access for ${user.username}?`
    );

    if (!confirmed) {
      return;
    }

    try {
      await adminService.toggleStatus(user.id);
      await loadUsers();
    } catch (err) {
      window.alert(
        err.response?.data?.message ||
          err.response?.data ||
          "Unable to update user status."
      );
    }
  };

  const handleFormChange = (event) => {
    const { name, value } = event.target;

    setForm((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleRegister = async (event) => {
    event.preventDefault();

    setRegisterError("");
    setRegisterSuccess("");

    if (!form.username.trim()) {
      setRegisterError("Username is required.");
      return;
    }

    if (!form.email.trim()) {
      setRegisterError("Email is required.");
      return;
    }

    if (!form.password) {
      setRegisterError("Password is required.");
      return;
    }

    if (form.password.length < 8) {
      setRegisterError(
        "Password must contain at least 8 characters."
      );
      return;
    }

    if (!/[A-Za-z]/.test(form.password)) {
      setRegisterError(
        "Password must contain at least one alphabet."
      );
      return;
    }

    if (!/[0-9]/.test(form.password)) {
      setRegisterError(
        "Password must contain at least one number."
      );
      return;
    }

    if (!/[^A-Za-z0-9]/.test(form.password)) {
      setRegisterError(
        "Password must contain at least one symbol."
      );
      return;
    }

    if (form.password !== form.confirmPassword) {
      setRegisterError("Passwords do not match.");
      return;
    }

    try {
      setRegistering(true);

      await authService.register({
        username: form.username.trim(),
        password: form.password,
        email: form.email.trim(),
        role: form.role,
      });

      setRegisterSuccess(
        `${form.role} registered successfully.`
      );

      setForm({
        username: "",
        email: "",
        password: "",
        confirmPassword: "",
        role: "FIELD_COURIER",
      });

      await loadUsers();
    } catch (err) {
      setRegisterError(
        err.response?.data?.message ||
          err.response?.data ||
          err.message ||
          "Unable to register user."
      );
    } finally {
      setRegistering(false);
    }
  };

  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <p className="eyebrow">ADMINISTRATION</p>

          <h1>User Management</h1>

          <p className="page-description">
            Manage platform personnel and access privileges.
          </p>
        </div>
      </div>

      <div className="form-card">
        <div className="form-card-header">
          <p className="eyebrow">PERSONNEL REGISTRATION</p>

          <h2>Create New User</h2>

          <p className="page-description">
            Register a new courier, dispatch manager, or merchant
            partner.
          </p>
        </div>

        {registerError && (
          <div className="error-panel">
            {String(registerError)}
          </div>
        )}

        {registerSuccess && (
          <div className="success-panel">
            {String(registerSuccess)}
          </div>
        )}

        <form onSubmit={handleRegister}>
          <div className="form-group">
            <label htmlFor="username">
              Username
            </label>

            <input
              id="username"
              name="username"
              type="text"
              placeholder="Enter username"
              value={form.username}
              onChange={handleFormChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">
              Email
            </label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter email address"
              value={form.email}
              onChange={handleFormChange}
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
              placeholder="Minimum 8 characters"
              value={form.password}
              onChange={handleFormChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="confirmPassword">
              Confirm Password
            </label>

            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              placeholder="Re-enter password"
              value={form.confirmPassword}
              onChange={handleFormChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="role">
              User Role
            </label>

            <select
              id="role"
              name="role"
              value={form.role}
              onChange={handleFormChange}
            >
              <option value="FIELD_COURIER">
                Field Courier
              </option>

              <option value="DISPATCH_MANAGER">
                Dispatch Manager
              </option>

              <option value="MERCHANT_PARTNER">
                Merchant Partner
              </option>
            </select>
          </div>

          <button
            type="submit"
            className="primary-button"
            disabled={registering}
          >
            {registering
              ? "Registering User..."
              : "Create New User"}
          </button>
        </form>
      </div>

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Syncing Personnel Database...</p>
        </div>
      ) : error ? (
        <div className="error-panel">
          {String(error)}
        </div>
      ) : users.length === 0 ? (
        <EmptyState message="No personnel records found." />
      ) : (
        <div className="table-card">
          <div className="table-wrapper">
            <table className="task-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Username</th>
                  <th>Email</th>
                  <th>Role</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {users.map((user) => {
                  const active =
                    user.active !== undefined
                      ? user.active
                      : user.isActive;

                  return (
                    <tr key={user.id}>
                      <td>#{user.id}</td>

                      <td className="task-id">
                        {user.username}
                      </td>

                      <td>
                        {user.email || "—"}
                      </td>

                      <td>
                        {user.role}
                      </td>

                      <td>
                        <span
                          className={`status-badge ${
                            active
                              ? "status-completed"
                              : "status-cancelled"
                          }`}
                        >
                          {active
                            ? "ACTIVE"
                            : "REVOKED"}
                        </span>
                      </td>

                      <td>
                        <button
                          type="button"
                          className={
                            active
                              ? "danger-button"
                              : "small-button"
                          }
                          onClick={() =>
                            handleToggleStatus(user)
                          }
                        >
                          {active
                            ? "Revoke"
                            : "Restore"}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </section>
  );
}

export default UserManagement;