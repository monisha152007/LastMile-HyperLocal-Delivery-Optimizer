import React from "react";

import {
    BrowserRouter,
    Routes,
    Route,
    Navigate
} from "react-router-dom";

import Login from "./components/Login";
import Navbar from "./components/layout/Navbar";

import TaskList from "./components/tasks/TaskList";

import CreateTask from "./components/merchant/CreateTask";
import MyOrders from "./components/merchant/MyOrders";

import UserManagement from "./components/admin/UserManagement";

function App() {

    return (
        <BrowserRouter>

            <Navbar />

            <Routes>

                <Route
                    path="/login"
                    element={<Login />}
                />

                <Route
                    path="/"
                    element={
                        <Navigate
                            to="/login"
                            replace
                        />
                    }
                />

                <Route
                    path="/tasks"
                    element={<TaskList />}
                />

                <Route
                    path="/tasks/pending"
                    element={<TaskList />}
                />

                <Route
                    path="/merchant"
                    element={<CreateTask />}
                />

                <Route
                    path="/merchant/orders"
                    element={<MyOrders />}
                />

                <Route
                    path="/admin"
                    element={
                        <UserManagement />
                    }
                />

                <Route
                    path="/admin/users"
                    element={
                        <UserManagement />
                    }
                />

                <Route
                    path="/courier"
                    element={<TaskList />}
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