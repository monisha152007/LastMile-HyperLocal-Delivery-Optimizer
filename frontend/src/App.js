import React from "react";
import {
  Navigate,
  Route,
  Routes
} from "react-router-dom";

import { useSelector } from "react-redux";

import Login from "./Login";

import Navbar from "./components/layout/Navbar";

import ManagerDashboard from "./components/manager/ManagerDashboard";

import TaskList from "./components/tasks/TaskList";

import MerchantDashboard from "./components/merchant/MerchantDashboard";

import CreateTask from "./components/merchant/CreateTask";

import MyOrders from "./components/merchant/MyOrders";

import UserManagement from "./components/admin/UserManagement";

import SystemAuditLog from "./components/admin/SystemAuditLog";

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
    return <Navigate to="/admin/users" />;
  }

  if (user.role === "DISPATCH_MANAGER") {
    return <Navigate to="/manager" />;
  }

  if (user.role === "MERCHANT_PARTNER") {
    return <Navigate to="/merchant" />;
  }

  if (user.role === "FIELD_COURIER") {
    return <Navigate to="/courier/tasks" />;
  }

  return <Navigate to="/login" />;
}


function App() {
  return (
    <>
      <Navbar />

      <Routes>

        {/* LOGIN */}

        <Route
          path="/login"
          element={<Login />}
        />


        {/* ROLE HOME */}

        <Route
          path="/"
          element={<Home />}
        />


        {/* =========================
            DISPATCH MANAGER HOME
           ========================= */}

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


        {/* DISPATCH TASKS */}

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


        {/* =========================
            MERCHANT HOME
           ========================= */}

        <Route
          path="/merchant"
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


        {/* MERCHANT ORDERS */}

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


        {/* NEW DELIVERY */}

        <Route
          path="/merchant/new-delivery"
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


        {/* Keep old /merchant/create route working */}

        <Route
          path="/merchant/create"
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


        {/* =========================
            ADMIN
           ========================= */}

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


        {/* =========================
            COURIER
           ========================= */}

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


        {/* FALLBACK */}

        <Route
          path="*"
          element={<Navigate to="/" />}
        />

      </Routes>
    </>
  );
}

export default App;