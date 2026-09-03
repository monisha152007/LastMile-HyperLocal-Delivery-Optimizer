import React from "react";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";

import { setLogout } from "../../store/slices/authSlice";

function Navbar() {
  const user = useSelector((state) => state.auth.user);

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = () => {
    dispatch(setLogout());
    navigate("/login");
  };

  if (!user) {
    return <nav aria-label="navigation"></nav>;
  }

  return (
    <nav className="navbar" aria-label="navigation">
      <div className="navbar-brand">
        <Link to="/">LASTMILE</Link>
      </div>

      <div className="navbar-links">
        {user.role === "PLATFORM_ADMIN" && (
          <Link to="/admin/users">User Management</Link>
        )}

        {user.role === "DISPATCH_MANAGER" && (
          <Link to="/tasks">Delivery Task</Link>
        )}

        {user.role === "MERCHANT_PARTNER" && (
          <>
            <Link to="/merchant">Create Delivery</Link>
            <Link to="/merchant/orders">My Orders</Link>
          </>
        )}

        {user.role === "FIELD_COURIER" && (
          <Link to="/courier">My Deliveries</Link>
        )}
      </div>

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
    </nav>
  );
}

export default Navbar;