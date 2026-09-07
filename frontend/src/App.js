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

import CreateTask from "./components/merchant/CreateTask";
import MyOrders from "./components/merchant/MyOrders";

import CourierHome from "./components/courier/CourierHome";
import CourierDashboard from "./components/courier/CourierDashboard";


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

        {/* HOME */}
        <Route
          path="/"
          element={<HomePage />}
        />

        {/* =========================
            DISPATCH MANAGER
        ========================= */}

        <Route
          path="/tasks"
          element={<TaskList />}
        />

        {/* =========================
            ADMIN
        ========================= */}

        <Route
          path="/admin/users"
          element={<UserManagement />}
        />

        <Route
          path="/admin/audit"
          element={<AuditPage />}
        />

        {/* =========================
            MERCHANT PARTNER
        ========================= */}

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

        {/* UNKNOWN PAGE */}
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


/* =====================================
   HOME ROUTING BASED ON USER ROLE
===================================== */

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


/* =====================================
   MERCHANT HOME
===================================== */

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


/* =====================================
   ADMIN AUDIT
===================================== */

function AuditPage() {
  return (
    <section className="page-section">

      <div className="page-header">

        <p className="eyebrow">
          ADMINISTRATION
        </p>

        <h1>
          System Audit Log
        </h1>

        <p className="page-description">
          Review system activity and delivery
          task audit records.
        </p>

      </div>

      <div className="empty-state">

        <p>
          System audit information will appear here.
        </p>

      </div>

    </section>
  );
}


export default App;