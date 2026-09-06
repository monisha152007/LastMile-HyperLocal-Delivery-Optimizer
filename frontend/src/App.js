import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";

import Login from "./Login";

import Navbar from "./components/layout/Navbar";

import TaskList from "./components/tasks/TaskList";

import CreateTask from "./components/merchant/CreateTask";
import MyOrders from "./components/merchant/MyOrders";

import UserManagement from "./components/admin/UserManagement";
import SystemAuditLog from "./components/admin/SystemAuditLog";

import CourierHome from "./components/courier/CourierHome";
import CourierDashboard from "./components/courier/CourierDashboard";


/* =========================================================
   PROTECTED ROUTE
========================================================= */

function ProtectedRoute({
  children,
  allowedRoles
}) {
  const user = useSelector(
    (state) => state.auth.user
  );

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (
    allowedRoles &&
    !allowedRoles.includes(user.role)
  ) {
    return <Navigate to="/" replace />;
  }

  return children;
}


/* =========================================================
   HOME
========================================================= */

function Home() {
  const user = useSelector(
    (state) => state.auth.user
  );

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (user.role === "PLATFORM_ADMIN") {
    return <Navigate to="/admin" replace />;
  }

  if (user.role === "DISPATCH_MANAGER") {
    return <Navigate to="/manager" replace />;
  }

  if (user.role === "MERCHANT_PARTNER") {
    return <Navigate to="/merchant" replace />;
  }

  if (user.role === "FIELD_COURIER") {
    return <Navigate to="/courier" replace />;
  }

  return <Navigate to="/login" replace />;
}


/* =========================================================
   APP
========================================================= */

function App() {
  return (
    <>
      <Navbar />

      <Routes>

        {/* =================================================
            LOGIN
        ================================================= */}

        <Route
          path="/login"
          element={<Login />}
        />


        {/* =================================================
            HOME
        ================================================= */}

        <Route
          path="/"
          element={<Home />}
        />


        {/* =================================================
            DISPATCH MANAGER
        ================================================= */}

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

        {/* Keep manager route available */}
        <Route
          path="/manager"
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


        {/* =================================================
            MERCHANT
        ================================================= */}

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


        {/* =================================================
            ADMIN
        ================================================= */}

        <Route
          path="/admin"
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


        {/* =================================================
            COURIER HOME
        ================================================= */}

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


        {/* =================================================
            COURIER DELIVERY TASKS
        ================================================= */}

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