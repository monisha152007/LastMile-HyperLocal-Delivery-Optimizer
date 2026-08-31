import React from "react";
import {
    useDispatch,
    useSelector
} from "react-redux";

import {
    Link,
    useNavigate
} from "react-router-dom";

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

    if (!user) {
        return null;
    }

    return (
        <nav className="navbar">

            <div className="navbar-brand">

                <h2>LastMile</h2>

                <span>
                    Welcome, {user.username}
                </span>

                <span>
                    Role: {user.role}
                </span>

            </div>

            <div className="navbar-links">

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

                {user.role === "FIELD_COURIER" && (
                    <Link to="/courier">
                        My Tasks
                    </Link>
                )}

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