import {
    createBrowserRouter,
    Navigate,
} from "react-router-dom";

import MainLayout from "../Layout/MainLayout";

import Home from "../Pages/HomePage/Home";

import Dashboard from "../Dashboard/Dashboard_page/Dashboard";
import AddProduct from "../Dashboard/Add Product/AddProduct";
import ManageReviews from "../Dashboard/ManageReviews/ManageReviews";
import ManageBanners from "../Dashboard/ManageBanners/ManageBanners";
import ManageGallery from "../Dashboard/ManageGallery/ManageGallery";

import AdminRoute from "./AdminRoute";
import PrivateRoute from "./PrivateRoute";

import ProductDetails from "../Components/ProductDetails";
import WishList from "../Pages/HomePage/WishList/WishList";
import Cart from "../Pages/HomePage/Cart/Cart";
import CategoriesProducts from "../Components/CategoriesProducts";
import AllProducts from "../Pages/AllProducts/AllProducts";
import SearchResults from "../Pages/SearchResults/SearchResults";
import Profile from "../Pages/Profile/Profile";
import PurchaseHistory from "../Pages/purchaseHistory/PurchaseHistory";
import ContactUs from "../Pages/ContactUs/ContactUs";
import About from "../Pages/About/About";
import Success from "../Components/Success";
import Gallery from "../Pages/Gallery/Gallery";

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
                element: <Navigate to="/" replace />,
            },
            {
                path: "login",
                element: <Navigate to="/" replace />,
            },
            {
                path: "product/:id",
                element: <ProductDetails />,
            },
            {
                path: "services/:slug",
                element: <Navigate to="/all-products" replace />,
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
                element: <Navigate to="/cart" replace />,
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
                path: "gallery",
                element: <Gallery />,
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
                element: <Navigate to="/Control_Panel/0398736/add-product" replace />,
            },
            {
                path: "add-product",
                element: <AddProduct />,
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
                path: "manage-gallery",
                element: <ManageGallery />,
            },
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