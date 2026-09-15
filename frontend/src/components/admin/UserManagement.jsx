import React, { useEffect, useState } from "react";

import adminService from "../../services/adminService";
import EmptyState from "../common/EmptyState";
import "./UserManagement.css";

function UserManagement() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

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

  const handleDeleteUser = async (user) => {
    const confirmed = window.confirm(
      `Are you sure you want to permanently delete ${user.username}? This action cannot be undone.`
    );

    if (!confirmed) {
      return;
    }

    try {
      await adminService.deleteUser(user.id);
      await loadUsers();
    } catch (err) {
      window.alert(
        err.response?.data?.message ||
          err.response?.data ||
          "Unable to delete user."
      );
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

      {loading ? (
        <div className="loading-state">
          <div className="spinner"></div>

          <p>
            Syncing Personnel Database...
          </p>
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
                      <td>
                        #{user.id}
                      </td>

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
                        <div className="user-action-buttons">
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

                          <button
                            type="button"
                            className="delete-button"
                            onClick={() =>
                              handleDeleteUser(user)
                            }
                          >
                            Delete
                          </button>
                        </div>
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