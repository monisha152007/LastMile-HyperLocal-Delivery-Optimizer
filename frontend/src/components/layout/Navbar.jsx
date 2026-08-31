import React from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useNavigate } from "react-router-dom";

import { logout } from "../../store/slices/authSlice";

function Navbar() {

    const dispatch = useDispatch();
    const navigate = useNavigate();

    const user = useSelector(
        (state) => state.auth.user
    );

    const handleLogout = () => {
        dispatch(logout());
        navigate("/login");
    };

    // Don't display navbar when user is not logged in
    if (!user) {
        return null;
    }

    return (
        <nav className="navbar">

            {/* Application name + Welcome message */}
            <div className="navbar-brand">

                <h2>LastMile</h2>

                <span>
                    Welcome, {user.username}
                </span>

            </div>

            {/* Role-based navigation */}
            <div className="navbar-links">

                {/* PLATFORM ADMIN */}
                {user.role === "PLATFORM_ADMIN" && (
                    <>
                        <Link to="/admin">
                            Admin Dashboard
                        </Link>

                        <Link to="/admin/users">
                            User Management
                        </Link>
                    </>
                )}

                {/* DISPATCH MANAGER */}
                {user.role === "DISPATCH_MANAGER" && (
                    <>
                        <Link to="/tasks">
                            Task Management
                        </Link>

                        <Link to="/tasks/pending">
                            Pending Tasks
                        </Link>
                    </>
                )}

                {/* MERCHANT PARTNER */}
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
                        My Tasks
                    </Link>
                )}

                {/* Logout */}
                <button
                    type="button"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>

        </nav>
    );
}

export default Navbar;