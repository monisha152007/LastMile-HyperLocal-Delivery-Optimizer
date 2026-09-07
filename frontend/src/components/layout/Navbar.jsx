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

    localStorage.removeItem("token");
    localStorage.removeItem("user");

    navigate("/login");
  };

  return (
    <nav className="navbar" role="navigation">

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

        {/* ADMIN */}
        {user?.role === "PLATFORM_ADMIN" && (
          <>
            <Link to="/admin/users">
              User Management
            </Link>

            <Link to="/admin/audit">
              System Audit Log
            </Link>
          </>
        )}

        {/* DISPATCH MANAGER */}
        {user?.role === "DISPATCH_MANAGER" && (
          <Link to="/tasks">
            Delivery Task
          </Link>
        )}

        {/* MERCHANT */}
        {user?.role === "MERCHANT_PARTNER" && (
          <>
            <Link to="/merchant/orders">
              My Orders
            </Link>

            <Link to="/merchant/new-delivery">
              New Delivery
            </Link>
          </>
        )}

        {/* COURIER */}
        {user?.role === "FIELD_COURIER" && (
          <Link to="/courier/tasks">
            My Assignments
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
            className="logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>
        )}

      </div>

    </nav>
  );
}

export default Navbar;