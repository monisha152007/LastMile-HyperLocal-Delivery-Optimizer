import React from "react";
import {
  Routes,
  Route,
  Navigate
} from "react-router-dom";

import Navbar from "./components/layout/Navbar";
import Login from "./components/Login";

import TaskList from "./components/tasks/TaskList";

import UserManagement from "./components/admin/UserManagement";
import SystemAuditLog from "./components/admin/SystemAuditLog";

import CreateTask from "./components/merchant/CreateTask";
import MyOrders from "./components/merchant/MyOrders";

import CourierHome from "./components/courier/CourierHome";
import CourierDashboard from "./components/courier/CourierDashboard";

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

        {/* Register */}
        <Route
          path="/register"
          element={<RegisterPage />}
        />

        {/* Home */}
        <Route
          path="/"
          element={<HomePage />}
        />

        {/* Dispatch Manager */}
        <Route
          path="/tasks"
          element={<TaskList />}
        />

        {/* Admin */}
        <Route
          path="/admin/users"
          element={<UserManagement />}
        />

        <Route
          path="/admin/audit"
          element={<SystemAuditLog />}
        />

        {/* Merchant */}
        <Route
          path="/merchant"
          element={<MerchantHome />}
        />

        <Route
          path="/merchant/orders"
          element={<MyOrders />}
        />

        <Route
          path="/merchant/new-delivery"
          element={<CreateTask />}
        />

        {/* Courier */}
        <Route
          path="/courier"
          element={<CourierHome />}
        />

        <Route
          path="/courier/tasks"
          element={<CourierDashboard />}
        />

        {/* Unknown route */}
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
   HOME PAGE / ROLE REDIRECT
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
    return (
      <Navigate
        to="/admin/users"
        replace
      />
    );
  }

  if (user.role === "DISPATCH_MANAGER") {
    return (
      <Navigate
        to="/tasks"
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

  if (user.role === "FIELD_COURIER") {
    return (
      <Navigate
        to="/courier"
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


/* =========================================
   MERCHANT HOME
   ========================================= */

function MerchantHome() {
  return (
    <section className="page-section">

      <div className="page-header">

        <div>

          <p className="eyebrow">
            MERCHANT OPERATIONS
          </p>

          <h1>
            Merchant Business Suite
          </h1>

          <p className="page-description">
            Strategic control and oversight for your
            retail operations.
          </p>

        </div>

      </div>

      <div className="merchant-welcome">

        <h2>
          Welcome to LastMile
        </h2>

        <p>
          Your hyper-local delivery hub is active.
          Use the navigation to manage orders or
          initiate new shipments.
        </p>

      </div>

      <div className="merchant-outlets">

        <h2>
          Your Registered Outlets
        </h2>

        <p>
          Use <strong>New Delivery</strong> to create
          a shipment from one of your registered outlets.
        </p>

      </div>

    </section>
  );
}


/* =========================================
   REGISTER PAGE
   ========================================= */

function RegisterPage() {
  return (
    <section className="page-section">

      <div className="page-header">

        <div>

          <p className="eyebrow">
            LASTMILE LOGISTICS
          </p>

          <h1>
            Register
          </h1>

          <p className="page-description">
            Create a new LastMile account.
          </p>

        </div>

      </div>

    </section>
  );
}


export default App;