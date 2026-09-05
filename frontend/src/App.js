import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";

import Login from "./Login";
import Navbar from "./components/layout/Navbar";
import TaskList from "./components/tasks/TaskList";
import CreateTask from "./components/merchant/CreateTask";
import MyOrders from "./components/merchant/MyOrders";
import UserManagement from "./components/admin/UserManagement";
import AdminDashboard from "./components/admin/AdminDashboard";

function ProtectedRoute({
  children,
  allowedRoles
}) {
  const user = useSelector(
    (state) => state.auth.user
  );

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (
    allowedRoles &&
    !allowedRoles.includes(user.role)
  ) {
    return <Navigate to="/" />;
  }

  return children;
}

function Home() {
  const user = useSelector(
    (state) => state.auth.user
  );

  if (!user) {
    return <Navigate to="/login" />;
  }

  if (user.role === "PLATFORM_ADMIN") {
    return <Navigate to="/admin" />;
  }

  if (user.role === "DISPATCH_MANAGER") {
    return <Navigate to="/tasks" />;
  }

  if (user.role === "MERCHANT_PARTNER") {
    return <Navigate to="/merchant" />;
  }

  if (user.role === "FIELD_COURIER") {
    return <Navigate to="/courier" />;
  }

  return <Navigate to="/login" />;
}

function AdminAuditLog() {
  return (
    <section className="page-section">
      <div className="page-header">
        <div>
          <p className="eyebrow">
            ADMINISTRATION
          </p>

          <h1>System Audit Log</h1>

          <p className="page-description">
            Review logistics activity and delivery task
            audit records.
          </p>
        </div>
      </div>

      <div className="empty-state">
        <div className="empty-icon">◷</div>

        <p>
          Audit activity will appear here.
        </p>
      </div>
    </section>
  );
}

function App() {
  return (
    <>
      <Navbar />

      <Routes>

        {/* Login */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* Home / role-based redirect */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* Dispatch Manager */}
        <Route
          path="/tasks"
          element={
            <ProtectedRoute
              allowedRoles={[
                "DISPATCH_MANAGER"
              ]}
            >
              <TaskList />
            </ProtectedRoute>
          }
        />

        {/* Merchant */}
        <Route
          path="/merchant"
          element={
            <ProtectedRoute
              allowedRoles={[
                "MERCHANT_PARTNER"
              ]}
            >
              <CreateTask />
            </ProtectedRoute>
          }
        />

        {/* Merchant Orders */}
        <Route
          path="/merchant/orders"
          element={
            <ProtectedRoute
              allowedRoles={[
                "MERCHANT_PARTNER"
              ]}
            >
              <MyOrders />
            </ProtectedRoute>
          }
        />

        {/* Admin Control Center */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute
              allowedRoles={[
                "PLATFORM_ADMIN"
              ]}
            >
              <AdminDashboard />
            </ProtectedRoute>
          }
        />

        {/* Admin User Management */}
        <Route
          path="/admin/users"
          element={
            <ProtectedRoute
              allowedRoles={[
                "PLATFORM_ADMIN"
              ]}
            >
              <UserManagement />
            </ProtectedRoute>
          }
        />

        {/* Admin Audit Log */}
        <Route
          path="/admin/audit"
          element={
            <ProtectedRoute
              allowedRoles={[
                "PLATFORM_ADMIN"
              ]}
            >
              <AdminAuditLog />
            </ProtectedRoute>
          }
        />

        {/* Courier */}
        <Route
          path="/courier"
          element={
            <ProtectedRoute
              allowedRoles={[
                "FIELD_COURIER"
              ]}
            >
              <TaskList />
            </ProtectedRoute>
          }
        />

      </Routes>
    </>
  );
}

export default App;