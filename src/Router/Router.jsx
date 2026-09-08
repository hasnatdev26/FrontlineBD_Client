import {
    createBrowserRouter,
} from "react-router-dom";

import MainLayout from "../Layout/MainLayout";

import Home from "../Pages/HomePage/Home";
import Login from "../Auth/Login";
import Signup from "../Auth/signup";

import Dashboard from "../Dashboard/Dashboard_page/Dashboard";
import AddProduct from "../Dashboard/Add Product/AddProduct";
import AdminRoute from "./AdminRoute";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <MainLayout />,
        children: [
            {
                index: true,
                element: <Home />,
            },
            {
                path: "signup",
                element: <Signup />,
            },
            {
                path: "login",
                element: <Login />,
            },
        ],
    },

    {
        path: "/Control_Panel/0398736",
        element: (
            <AdminRoute>
                <Dashboard />
            </AdminRoute>
        ),
        children: [
            {
                path: "add-product",
                element: <AddProduct />,
            },
        ],
    },
]);
