import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Login from "./components/Login";

import TaskList from "./components/tasks/TaskList";

import UserManagement from "./components/admin/UserManagement";

import CreateTask from "./components/merchant/CreateTask";
import MyOrders from "./components/merchant/MyOrders";

import CourierHome from "./components/courier/CourierHome";
import CourierDashboard from "./components/courier/CourierDashboard";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>

        {/* LOGIN */}
        <Route
          path="/login"
          element={<Login />}
        />

        {/* HOME */}
        <Route
          path="/"
          element={<HomeRedirect />}
        />

        {/* DISPATCH MANAGER */}
        <Route
          path="/tasks"
          element={<TaskList />}
        />

        {/* ADMIN */}
        <Route
          path="/admin/users"
          element={<UserManagement />}
        />

        <Route
          path="/admin/audit"
          element={
            <div className="page-section">
              <h1>System Audit Log</h1>
              <p>
                System activity and task audit records.
              </p>
            </div>
          }
        />

        {/* MERCHANT */}
        <Route
          path="/merchant"
          element={<MerchantHomeRedirect />}
        />

        <Route
          path="/merchant/orders"
          element={<MyOrders />}
        />

        <Route
          path="/merchant/new-delivery"
          element={<CreateTask />}
        />

        {/* COURIER HOME */}
        <Route
          path="/courier"
          element={<CourierHome />}
        />

        {/* COURIER MY ASSIGNMENTS */}
        <Route
          path="/courier/tasks"
          element={<CourierDashboard />}
        />

        {/* UNKNOWN URL */}
        <Route
          path="*"
          element={
            <Navigate
              to="/"
              replace
            />
          }
        />

      </Routes>
    </BrowserRouter>
  );
}


/* =========================
   HOME REDIRECT
========================= */

function HomeRedirect() {
  const user = JSON.parse(
    localStorage.getItem("user") || "null"
  );

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  if (user.role === "FIELD_COURIER") {
    return (
      <Navigate
        to="/courier"
        replace
      />
    );
  }

  if (user.role === "DISPATCH_MANAGER") {
    return (
      <Navigate
        to="/manager"
        replace
      />
    );
  }

  if (user.role === "MERCHANT_PARTNER") {
    return (
      <Navigate
        to="/merchant"
        replace
      />
    );
  }

  if (user.role === "PLATFORM_ADMIN") {
    return (
      <Navigate
        to="/admin/users"
        replace
      />
    );
  }

  return (
    <Navigate
      to="/login"
      replace
    />
  );
}


/* =========================
   MERCHANT HOME
========================= */

function MerchantHomeRedirect() {
  return (
    <Navigate
      to="/merchant/orders"
      replace
    />
  );
}

export default App;