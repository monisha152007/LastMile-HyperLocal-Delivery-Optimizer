import React from "react";
import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Login from "./components/Login";
import Navbar from "./components/layout/Navbar";

function App() {
    return (
        <BrowserRouter>

            <Navbar />

            <Routes>

                {/* Login Page */}
                <Route
                    path="/login"
                    element={<Login />}
                />

                {/* Default Page */}
                <Route
                    path="/"
                    element={
                        <Navigate
                            to="/login"
                            replace
                        />
                    }
                />

                {/* Temporary pages */}
                <Route
                    path="/admin"
                    element={
                        <h2>Admin Dashboard</h2>
                    }
                />

                <Route
                    path="/tasks"
                    element={
                        <h2>Task Management</h2>
                    }
                />

                <Route
                    path="/merchant"
                    element={
                        <h2>Merchant Dashboard</h2>
                    }
                />

                <Route
                    path="/courier"
                    element={
                        <h2>Courier Dashboard</h2>
                    }
                />

                <Route
                    path="*"
                    element={
                        <Navigate
                            to="/login"
                            replace
                        />
                    }
                />

            </Routes>

        </BrowserRouter>
    );
}

export default App;