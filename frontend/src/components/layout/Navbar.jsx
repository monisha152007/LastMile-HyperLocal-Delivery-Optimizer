import React from "react";
import {
  Link,
  useNavigate
} from "react-router-dom";
import {
  useDispatch,
  useSelector
} from "react-redux";

import { logout } from "../../store/slices/authSlice";

function Navbar() {
  const user = useSelector(
    (state) => state.auth.user
  );

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <nav
      className="navbar"
      aria-label="navigation"
    >
      {/* Logo */}
      <div className="navbar-brand">
        <Link to="/">
          LASTMILE
        </Link>
      </div>

      {/* Navigation links */}
      {user && (
        <div className="navbar-links">

          {/* PLATFORM ADMIN */}
          {user.role === "PLATFORM_ADMIN" && (
            <Link to="/admin/users">
              User Management
            </Link>
          )}

          {/* DISPATCH MANAGER */}
          {user.role === "DISPATCH_MANAGER" && (
            <Link to="/tasks">
              Delivery Task
            </Link>
          )}

          {/* MERCHANT */}
          {user.role === "MERCHANT_PARTNER" && (
            <>
              <Link to="/merchant">
                Create Delivery
              </Link>

              <Link to="/merchant/orders">
                My Orders
              </Link>
            </>
          )}

          {/* FIELD COURIER */}
          {user.role === "FIELD_COURIER" && (
            <Link to="/courier">
              My Deliveries
            </Link>
          )}

        </div>
      )}

      {/* User section */}
      {user && (
        <div className="navbar-user">

          <span>
            Welcome, {user.username}
          </span>

          <button
            type="button"
            className="logout-button"
            onClick={handleLogout}
          >
            Logout
          </button>

        </div>
      )}
    </nav>
  );
}

export default Navbar;