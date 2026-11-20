import {
    createBrowserRouter,
    Navigate,
} from "react-router-dom";

import MainLayout from "../Layout/MainLayout";

import Home from "../Pages/HomePage/Home";
import Login from "../Auth/Login";
import Signup from "../Auth/signup";

import Dashboard from "../Dashboard/Dashboard_page/Dashboard";
import AddProduct from "../Dashboard/Add Product/AddProduct";
import MangeUsers from "../Dashboard/MangeUsers/MangeUsers";
import ManageReviews from "../Dashboard/ManageReviews/ManageReviews";
import ManageBanners from "../Dashboard/ManageBanners/ManageBanners";

import AdminRoute from "./AdminRoute";
import PrivateRoute from "./PrivateRoute";
import PublicRoute from "./PublicRoute";

import ProductDetails from "../Components/ProductDetails";
import WishList from "../Pages/HomePage/WishList/WishList";
import Cart from "../Pages/HomePage/Cart/Cart";
import Checkout from "../Components/Checkout";
import CategoriesProducts from "../Components/CategoriesProducts";
import AllProducts from "../Pages/AllProducts/AllProducts";
import SearchResults from "../Pages/SearchResults/SearchResults";
import ManageOrder from "../Dashboard/ManageOrder/ManageOrder";
import Profile from "../Pages/Profile/Profile";
import PurchaseHistory from "../Pages/purchaseHistory/PurchaseHistory";
import ContactUs from "../Pages/ContactUs/ContactUs";
import About from "../Pages/About/About";
import DashboardPage from "../Dashboard/Dashboard/DashboardPage";
import Success from "../Components/Success";
import ServiceDetails from "../Pages/Services/ServiceDetails";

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
                element: (
                    <PublicRoute>
                        <Signup />
                    </PublicRoute>
                ),
            },
            {
                path: "login",
                element: (
                    <PublicRoute>
                        <Login />
                    </PublicRoute>
                ),
            },
            {
                path: "product/:id",
                element: <ProductDetails />,
            },
            {
                path: "services/:slug",
                element: <ServiceDetails />,
            },
            {
                path: "category/:categoryName",
                element: <CategoriesProducts />,
            },
            {
                path: "search",
                element: <SearchResults />,
            },
            {
                path: "wishlist",
                element: <WishList />,
            },
            {
                path: "cart",
                element: <Cart />,
            },
            {
                path: "checkout",
                element: <Checkout />,
            },
            {
                path: "success",
                element: <Success />,
            },
            {
                path: "all-products",
                element: <AllProducts />,
            },
            {
               path: "contact-us",
               element: <ContactUs />,
            },
            {
              path: "about",
              element: <About />,
            },
            {
                path: "profile",
                element: <PrivateRoute><Profile /></PrivateRoute>,
            },
            {
                path: "purchase-history",
                element: <PrivateRoute><PurchaseHistory /></PrivateRoute>,
            }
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
                index: true,
                element: <DashboardPage />,
            },
            {
                path: "add-product",
                element: <AddProduct />,
            },
            {
                path: "manage-users",
                element: <MangeUsers />,
            },
            {
                path: "manage-reviews",
                element: <ManageReviews />,
            },
            {
                path: "manage-banners",
                element: <ManageBanners />,
            },
            {
                path: "manage-order",
                element: <ManageOrder />,
            }
        ],
    },
    {
        path: "/admin",
        element: (
            <AdminRoute>
                <Navigate to="/Control_Panel/0398736" replace />
            </AdminRoute>
        ),
    },
    {
        path: "/admin/*",
        element: (
            <AdminRoute>
                <Navigate to="/Control_Panel/0398736" replace />
            </AdminRoute>
        ),
    },
    {
        path: "/dashboard",
        element: (
            <AdminRoute>
                <Navigate to="/Control_Panel/0398736" replace />
            </AdminRoute>
        ),
    },
    {
        path: "/dashboard/*",
        element: (
            <AdminRoute>
                <Navigate to="/Control_Panel/0398736" replace />
            </AdminRoute>
        ),
    },
    {
        path: "*",
        element: <Navigate to="/" replace />,
    }
]);