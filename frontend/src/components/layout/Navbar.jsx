import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import { logout } from "../../store/slices/authSlice";

function Navbar() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const user = useSelector(
    (state) => state.auth.user
  );

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav
      className="navbar"
      role="navigation"
    >
      <div className="navbar-brand">
        <Link to="/">
          LASTMILE
        </Link>
      </div>

      <div className="navbar-links">

        {user && (
          <Link to="/">
            Home
          </Link>
        )}

        {user?.role ===
          "PLATFORM_ADMIN" && (
          <>
            <Link to="/admin/users">
              User Management
            </Link>

            <Link to="/admin/audit">
              System Audit Log
            </Link>
          </>
        )}

        {user?.role ===
          "DISPATCH_MANAGER" && (
          <Link to="/tasks">
            Delivery Task
          </Link>
        )}

        {user?.role ===
          "MERCHANT_PARTNER" && (
          <>
            <Link to="/merchant">
              Create Delivery
            </Link>

            <Link to="/merchant/orders">
              My Orders
            </Link>
          </>
        )}

        {user?.role ===
          "FIELD_COURIER" && (
          <Link to="/courier">
            Courier Dashboard
          </Link>
        )}

      </div>

      <div className="navbar-user">

        {user && (
          <span>
            Welcome, {user.username}
          </span>
        )}

        {user && (
          <button
            type="button"
            onClick={handleLogout}
            className="logout-button"
          >
            Logout
          </button>
        )}

      </div>
    </nav>
  );
}

export default Navbar;