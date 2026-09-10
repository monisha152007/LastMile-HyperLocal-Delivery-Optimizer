import React from "react";
import {
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Navbar from "./components/layout/Navbar";

import Login from "./components/Login";
import Register from "./components/Register";

import TaskList from "./components/tasks/TaskList";

import AdminDashboard from "./components/admin/AdminDashboard";
import UserManagement from "./components/admin/UserManagement";
import SystemAuditLog from "./components/admin/SystemAuditLog";

import MerchantDashboard from "./components/merchant/MerchantDashboard";
import MyOrders from "./components/merchant/MyOrders";
import CreateTask from "./components/merchant/CreateTask";

import CourierHome from "./components/courier/CourierHome";
import CourierDashboard from "./components/courier/CourierDashboard";

import ManagerDashboard from "./components/manager/ManagerDashboard";


function App() {
  return (
    <>
      <Navbar />

      <Routes>

        {/* =========================
            AUTHENTICATION
           ========================= */}

        <Route
          path="/login"
          element={<Login />}
        />

        <Route
          path="/register"
          element={<Register />}
        />


        {/* =========================
            ROLE BASED HOME
           ========================= */}

        <Route
          path="/"
          element={<HomePage />}
        />


        {/* =========================
            ADMIN
           ========================= */}

        <Route
          path="/admin"
          element={<AdminDashboard />}
        />

        <Route
          path="/admin/users"
          element={<UserManagement />}
        />

        <Route
          path="/admin/audit"
          element={<SystemAuditLog />}
        />


        {/* =========================
            DISPATCH MANAGER
           ========================= */}

        <Route
          path="/tasks"
          element={<TaskList />}
        />


        {/* =========================
            MERCHANT
           ========================= */}

        <Route
          path="/merchant"
          element={<MerchantDashboard />}
        />

        <Route
          path="/merchant/orders"
          element={<MyOrders />}
        />

        <Route
          path="/merchant/new-delivery"
          element={<CreateTask />}
        />


        {/* =========================
            COURIER
           ========================= */}

        <Route
          path="/courier"
          element={<CourierHome />}
        />

        <Route
          path="/courier/tasks"
          element={<CourierDashboard />}
        />


        {/* =========================
            UNKNOWN ROUTE
           ========================= */}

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
    </>
  );
}


/* =========================================
   ROLE BASED HOME PAGE
   ========================================= */

function HomePage() {
  let user = null;

  try {
    user = JSON.parse(
      localStorage.getItem("user") || "null"
    );
  } catch (error) {
    localStorage.removeItem("user");
    localStorage.removeItem("token");
  }

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }


  if (user.role === "PLATFORM_ADMIN") {
    return <AdminDashboard />;
  }


  if (user.role === "DISPATCH_MANAGER") {
    return <ManagerDashboard />;
  }


  if (user.role === "MERCHANT_PARTNER") {
    return <MerchantDashboard />;
  }


  if (user.role === "FIELD_COURIER") {
    return <CourierHome />;
  }


  return (
    <Navigate
      to="/login"
      replace
    />
  );
}


export default App;