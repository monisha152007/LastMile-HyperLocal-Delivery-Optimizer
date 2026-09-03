import React from "react";
import { Navigate, Route, Routes } from "react-router-dom";
import { useSelector } from "react-redux";

import Login from "./components/Login";
import Navbar from "./components/layout/Navbar";
import TaskList from "./components/tasks/TaskList";
import CreateTask from "./components/merchant/CreateTask";
import MyOrders from "./components/merchant/MyOrders";
import UserManagement from "./components/admin/UserManagement";

function ProtectedRoute({ children, allowedRoles }) {
  const user = useSelector((state) => state.auth.user);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return children;
}

function HomeRedirect() {
  const user = useSelector((state) => state.auth.user);

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  switch (user.role) {
    case "PLATFORM_ADMIN":
      return <Navigate to="/admin/users" replace />;

    case "DISPATCH_MANAGER":
      return <Navigate to="/tasks" replace />;

    case "MERCHANT_PARTNER":
      return <Navigate to="/merchant" replace />;

    case "FIELD_COURIER":
      return <Navigate to="/courier" replace />;

    default:
      return <Navigate to="/login" replace />;
  }
}

function App() {
  return (
    <div className="app">
      <Navbar />

      <main className="main-content">
        <Routes>
          <Route path="/login" element={<Login />} />

          <Route path="/" element={<HomeRedirect />} />

          <Route
            path="/tasks"
            element={
              <ProtectedRoute allowedRoles={["DISPATCH_MANAGER"]}>
                <TaskList />
              </ProtectedRoute>
            }
          />

          <Route
            path="/merchant"
            element={
              <ProtectedRoute allowedRoles={["MERCHANT_PARTNER"]}>
                <CreateTask />
              </ProtectedRoute>
            }
          />

          <Route
            path="/merchant/orders"
            element={
              <ProtectedRoute allowedRoles={["MERCHANT_PARTNER"]}>
                <MyOrders />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin/users"
            element={
              <ProtectedRoute allowedRoles={["PLATFORM_ADMIN"]}>
                <UserManagement />
              </ProtectedRoute>
            }
          />

          <Route
            path="/admin"
            element={
              <ProtectedRoute allowedRoles={["PLATFORM_ADMIN"]}>
                <UserManagement />
              </ProtectedRoute>
            }
          />

          <Route
            path="/courier"
            element={
              <ProtectedRoute allowedRoles={["FIELD_COURIER"]}>
                <TaskList />
              </ProtectedRoute>
            }
          />

          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </div>
  );
}

export default App;