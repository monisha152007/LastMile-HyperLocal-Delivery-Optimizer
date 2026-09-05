import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";

import Login from "./Login";
import Navbar from "./components/layout/Navbar";

import TaskList from "./components/tasks/TaskList";

import CreateTask from "./components/merchant/CreateTask";
import MyOrders from "./components/merchant/MyOrders";
import MerchantDashboard from "./components/merchant/MerchantDashboard";

import UserManagement from "./components/admin/UserManagement";
import AdminDashboard from "./components/admin/AdminDashboard";
import SystemAuditLog from "./components/admin/SystemAuditLog";

import ManagerDashboard from "./components/manager/ManagerDashboard";

import CourierHome from "./components/courier/CourierHome";
import CourierDashboard from "./components/courier/CourierDashboard";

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
    return <Navigate to="/manager" />;
  }

  if (user.role === "MERCHANT_PARTNER") {
    return <Navigate to="/merchant/home" />;
  }

  if (user.role === "FIELD_COURIER") {
    return <Navigate to="/courier" />;
  }

  return <Navigate to="/login" />;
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

        {/* Role-based Home */}
        <Route
          path="/"
          element={<Home />}
        />

        {/* ========================= */}
        {/* DISPATCH MANAGER */}
        {/* ========================= */}

        <Route
          path="/manager"
          element={
            <ProtectedRoute
              allowedRoles={[
                "DISPATCH_MANAGER"
              ]}
            >
              <ManagerDashboard />
            </ProtectedRoute>
          }
        />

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

        {/* ========================= */}
        {/* MERCHANT */}
        {/* ========================= */}

        <Route
          path="/merchant/home"
          element={
            <ProtectedRoute
              allowedRoles={[
                "MERCHANT_PARTNER"
              ]}
            >
              <MerchantDashboard />
            </ProtectedRoute>
          }
        />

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

        {/* ========================= */}
        {/* PLATFORM ADMIN */}
        {/* ========================= */}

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

        <Route
          path="/admin/audit"
          element={
            <ProtectedRoute
              allowedRoles={[
                "PLATFORM_ADMIN"
              ]}
            >
              <SystemAuditLog />
            </ProtectedRoute>
          }
        />

        {/* ========================= */}
        {/* COURIER */}
        {/* ========================= */}

        <Route
          path="/courier"
          element={
            <ProtectedRoute
              allowedRoles={[
                "FIELD_COURIER"
              ]}
            >
              <CourierHome />
            </ProtectedRoute>
          }
        />

        <Route
          path="/courier/tasks"
          element={
            <ProtectedRoute
              allowedRoles={[
                "FIELD_COURIER"
              ]}
            >
              <CourierDashboard />
            </ProtectedRoute>
          }
        />

      </Routes>
    </>
  );
}

export default App;