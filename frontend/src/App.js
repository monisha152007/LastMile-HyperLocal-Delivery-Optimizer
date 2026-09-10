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
import AdminDashboard from "./components/admin/AdminDashboard";
import CreateTask from "./components/merchant/CreateTask";
import MyOrders from "./components/merchant/MyOrders";
import ManagerDashboard from "./components/manager/ManagerDashboard";
import CourierHome from "./components/courier/CourierHome";
import CourierDashboard from "./components/courier/CourierDashboard";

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
          element={<RegisterPage />}
        />


        {/* =========================
            HOME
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
   HOME PAGE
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


  /* No logged-in user */

  if (!user) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }


  /* PLATFORM ADMIN
     Home should open Admin Dashboard */

  if (user.role === "PLATFORM_ADMIN") {
    return <AdminDashboard />;
  }


  /* DISPATCH MANAGER */

 if (user.role === "DISPATCH_MANAGER") {
  return <ManagerDashboard />;
}


  /* MERCHANT PARTNER */

  if (user.role === "MERCHANT_PARTNER") {
    return (
      <Navigate
        to="/merchant"
        replace
      />
    );
  }


  /* FIELD COURIER */

  if (user.role === "FIELD_COURIER") {
    return (
      <Navigate
        to="/courier"
        replace
      />
    );
  }


  /* Unknown role */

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
   REGISTER PLACEHOLDER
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