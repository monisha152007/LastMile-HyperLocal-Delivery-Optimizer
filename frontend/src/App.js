import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";

import Login from "./Login";
import Navbar from "./components/layout/Navbar";
import TaskList from "./components/tasks/TaskList";
import CreateTask from "./components/merchant/CreateTask";
import MyOrders from "./components/merchant/MyOrders";
import UserManagement from "./components/admin/UserManagement";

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

function App() {
  return (
    <>
      <Navbar />

      <Routes>

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/"
          element={<Home />}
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