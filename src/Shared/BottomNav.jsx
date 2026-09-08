import { useState } from "react";
import { NavLink } from "react-router-dom";
import useUser from "../Hooks/useUser";

import logo from "../../src/assets/Logo/logo.png";

const PRIMARY = "#498520";

const BottomNav = () => {
    const {
        user,
        loading,
        logout,
    } = useUser();

    const [categoryOpen, setCategoryOpen] = useState(false);
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const [sidebarTab, setSidebarTab] = useState("profile");

    const [mobileCategoriesOpen, setMobileCategoriesOpen] =
        useState(false);

    const [mobilePagesOpen, setMobilePagesOpen] =
        useState(false);

    /* ============================================================
        CATEGORIES
    ============================================================ */

    const categories = [
        {
            name: "Electronics",
            path: "/category/electronics",
        },
        {
            name: "Fashion",
            path: "/category/fashion",
        },
        {
            name: "Grocery",
            path: "/category/grocery",
        },
        {
            name: "Beauty",
            path: "/category/beauty",
        },
        {
            name: "Home & Living",
            path: "/category/home-living",
        },
    ];

    /* ============================================================
        PAGES
    ============================================================ */

    const centerLinks = [
        {
            name: "Home",
            path: "/",
        },
        {
            name: "All Products",
            path: "/all-products",
        },
        {
            name: "Contact Us",
            path: "/contact-us",
        },
        {
            name: "About",
            path: "/about",
        },
        {
            name: "Outlets",
            path: "/outlets",
        },
    ];

    /* ============================================================
        CLOSE MOBILE MENU
    ============================================================ */

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
        setSidebarTab("profile");
        setMobileCategoriesOpen(false);
        setMobilePagesOpen(false);
    };

    /* ============================================================
        LOGOUT
    ============================================================ */

    const handleLogout = async () => {
        try {
            const success = await logout();

            if (success) {
                closeMobileMenu();
                window.location.href = "/login";
            }
        } catch (error) {
            console.error("Logout Error:", error);
        }
    };

    return (
        <>
            {/* =====================================================
                DESKTOP NAV
                1024px+
            ====================================================== */}

            <div className="hidden bg-white lg:block">
                <div
                    className="
                        mx-auto
                        flex
                        h-[54px]
                        w-full
                        max-w-[1880px]
                        items-center
                        justify-between
                        gap-6
                        px-7
                        pb-2
                        lg:px-8
                        xl:px-10
                    "
                >
                    {/* =================================================
                        ALL CATEGORIES
                    ================================================== */}

                    <div className="relative shrink-0">
                        <button
                            type="button"
                            onClick={() =>
                                setCategoryOpen(!categoryOpen)
                            }
                            className="
                                flex
                                items-center
                                gap-2
                                whitespace-nowrap
                                text-[16px]
                                font-medium
                                transition
                                xl:gap-3
                                xl:text-[18px]
                            "
                            style={{
                                color: PRIMARY,
                            }}
                        >
                            {/* 4 SQUARE ICON */}

                            <svg
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="
                                    h-[21px]
                                    w-[21px]
                                    shrink-0
                                    xl:h-[23px]
                                    xl:w-[23px]
                                "
                            >
                                <rect
                                    x="3"
                                    y="3"
                                    width="8"
                                    height="8"
                                    rx="0.5"
                                />

                                <rect
                                    x="13"
                                    y="3"
                                    width="8"
                                    height="8"
                                    rx="0.5"
                                />

                                <rect
                                    x="3"
                                    y="13"
                                    width="8"
                                    height="8"
                                    rx="0.5"
                                />

                                <rect
                                    x="13"
                                    y="13"
                                    width="8"
                                    height="8"
                                    rx="0.5"
                                />
                            </svg>

                            <span>
                                All Categories
                            </span>

                            {/* ARROW */}

                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                                className={`
                                    h-4
                                    w-4
                                    shrink-0
                                    transition-transform
                                    ${
                                        categoryOpen
                                            ? "rotate-180"
                                            : ""
                                    }
                                `}
                            >
                                <path
                                    d="m7 10 5 5 5-5"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />
                            </svg>
                        </button>

                        {/* =================================================
                            CATEGORY DROPDOWN
                        ================================================== */}

                        {categoryOpen && (
                            <div
                                className="
                                    absolute
                                    left-0
                                    top-full
                                    z-[100]
                                    mt-2
                                    w-[230px]
                                    overflow-hidden
                                    rounded-md
                                    border
                                    border-gray-100
                                    bg-white
                                    shadow-xl
                                "
                            >
                                {categories.map(
                                    (category) => (
                                        <NavLink
                                            key={category.path}
                                            to={category.path}
                                            onClick={() =>
                                                setCategoryOpen(false)
                                            }
                                            className="
                                                block
                                                px-5
                                                py-3
                                                text-[15px]
                                                text-gray-700
                                                transition
                                                hover:bg-gray-50
                                            "
                                            onMouseEnter={(e) => {
                                                e.currentTarget.style.color =
                                                    PRIMARY;
                                            }}
                                            onMouseLeave={(e) => {
                                                e.currentTarget.style.color =
                                                    "";
                                            }}
                                        >
                                            {category.name}
                                        </NavLink>
                                    )
                                )}
                            </div>
                        )}
                    </div>

                    {/* =================================================
                        CENTER MENU
                    ================================================== */}

                    <div
                        className="
                            mx-4
                            flex
                            min-w-0
                            items-center
                            justify-center
                            gap-5
                            xl:gap-8
                            2xl:gap-9
                        "
                    >
                        {centerLinks.map(
                            (link) => (
                                <NavLink
                                    key={link.path}
                                    to={link.path}
                                    className="
                                        whitespace-nowrap
                                        text-[15px]
                                        font-medium
                                        transition
                                        xl:text-[18px]
                                    "
                                    style={({ isActive }) => ({
                                        color: PRIMARY,
                                        fontWeight: isActive
                                            ? 600
                                            : 500,
                                    })}
                                >
                                    {link.name}
                                </NavLink>
                            )
                        )}
                    </div>

                    {/* =================================================
                        RIGHT SIDE
                    ================================================== */}

                    <div
                        className="
                            flex
                            shrink-0
                            items-center
                            gap-4
                            xl:gap-7
                        "
                    >
                        {/* ================= WISHLIST ================= */}

                        <NavLink
                            to="/wishlist"
                            className="
                                flex
                                items-center
                                gap-2
                                whitespace-nowrap
                                text-[15px]
                                font-medium
                                transition
                                xl:gap-3
                                xl:text-[18px]
                            "
                            style={{
                                color: PRIMARY,
                            }}
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="
                                    h-6
                                    w-6
                                    shrink-0
                                    xl:h-[29px]
                                    xl:w-[29px]
                                "
                            >
                                <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z" />
                            </svg>

                            <span>
                                Wishlist
                            </span>
                        </NavLink>

                        {/* ================= CART ================= */}

                        <NavLink
                            to="/cart"
                            className="
                                flex
                                items-center
                                gap-2
                                whitespace-nowrap
                                text-[15px]
                                font-medium
                                transition
                                xl:gap-3
                                xl:text-[18px]
                            "
                            style={{
                                color: PRIMARY,
                            }}
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="
                                    h-6
                                    w-6
                                    shrink-0
                                    xl:h-[30px]
                                    xl:w-[30px]
                                "
                            >
                                <path d="M7 4H5L4 6h2l2.4 10.2a2 2 0 0 0 2 1.5h7.8a2 2 0 0 0 1.9-1.4L22 8H7.4L7 6h13V4H7Z" />

                                <circle
                                    cx="10"
                                    cy="21"
                                    r="1.5"
                                />

                                <circle
                                    cx="18"
                                    cy="21"
                                    r="1.5"
                                />
                            </svg>

                            <span>
                                Cart
                            </span>
                        </NavLink>
                    </div>
                </div>
            </div>

            {/* =====================================================
                MOBILE / TABLET NAV
                BELOW 1024px
            ====================================================== */}

            <div className="block border-t border-gray-100 bg-white lg:hidden">
                <div
                    className="
                        mx-auto
                        flex
                        h-[50px]
                        w-full
                        max-w-[768px]
                        items-center
                        gap-1
                        px-2
                        sm:h-[54px]
                        sm:gap-2
                        sm:px-4
                    "
                >
                    {/* MENU BUTTON */}

                    <button
                        type="button"
                        onClick={() =>
                            setMobileMenuOpen(true)
                        }
                        className="
                            flex
                            h-10
                            w-9
                            shrink-0
                            items-center
                            justify-center
                            sm:h-11
                            sm:w-11
                        "
                        style={{
                            color: PRIMARY,
                        }}
                        aria-label="Open menu"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="h-6 w-6"
                        >
                            <path
                                d="M4 6h16M4 12h16M4 18h16"
                                strokeLinecap="round"
                            />
                        </svg>
                    </button>

                    {/* SEARCH */}

                    <div className="relative flex-1">
                        <input
                            type="text"
                            placeholder="Search products..."
                            className="
                                h-[34px]
                                w-full
                                rounded-md
                                border
                                bg-white
                                px-3
                                pr-10
                                text-xs
                                text-gray-700
                                outline-none
                                placeholder:text-gray-400
                                sm:h-[38px]
                                sm:text-sm
                            "
                            style={{
                                borderColor: PRIMARY,
                            }}
                        />

                        <button
                            type="button"
                            className="
                                absolute
                                right-1
                                top-1/2
                                flex
                                h-7
                                w-7
                                -translate-y-1/2
                                items-center
                                justify-center
                                sm:right-1.5
                                sm:h-8
                                sm:w-8
                            "
                            style={{
                                color: PRIMARY,
                            }}
                            aria-label="Search"
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="2.5"
                                className="h-5 w-5"
                            >
                                <circle
                                    cx="11"
                                    cy="11"
                                    r="7"
                                />

                                <path
                                    d="m20 20-4-4"
                                    strokeLinecap="round"
                                />
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {/* =====================================================
                MOBILE SIDEBAR OVERLAY
            ====================================================== */}

            {mobileMenuOpen && (
                <div
                    onClick={closeMobileMenu}
                    className="
                        fixed
                        inset-0
                        z-[99998]
                        bg-black/40
                    "
                />
            )}

            {/* =====================================================
                MOBILE SIDEBAR
            ====================================================== */}

            <aside
                className={`
                    fixed
                    left-0
                    top-0
                    z-[99999]
                    h-dvh
                    w-[320px]
                    max-w-[88vw]
                    bg-white
                    shadow-2xl
                    transition-transform
                    duration-300
                    ease-in-out
                    ${
                        mobileMenuOpen
                            ? "translate-x-0"
                            : "-translate-x-full"
                    }
                `}
            >
                {/* =================================================
                    SIDEBAR HEADER
                ================================================== */}

                <div
                    className="
                        relative
                        flex
                        h-[58px]
                        items-center
                        justify-center
                        border-b
                        border-gray-200
                        px-4
                    "
                >
                    <NavLink
                        to="/"
                        onClick={closeMobileMenu}
                        className="flex items-center"
                    >
                        <img
                            src={logo}
                            alt="KolyStore Logo"
                            className="
                                h-10
                                w-auto
                                max-w-[180px]
                                object-contain
                            "
                        />
                    </NavLink>

                    {/* CLOSE BUTTON */}

                    <button
                        type="button"
                        onClick={closeMobileMenu}
                        className="
                            absolute
                            right-3
                            top-1/2
                            flex
                            h-9
                            w-9
                            -translate-y-1/2
                            items-center
                            justify-center
                            rounded-full
                            bg-gray-50
                        "
                        style={{
                            color: PRIMARY,
                        }}
                        aria-label="Close menu"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            className="h-5 w-5"
                        >
                            <path
                                d="M6 6l12 12M18 6 6 18"
                                strokeLinecap="round"
                            />
                        </svg>
                    </button>
                </div>

                {/* =================================================
                    TABS
                ================================================== */}

                <div className="flex h-[42px] border-b border-gray-200">

                    {/* PROFILE TAB */}

                    <button
                        type="button"
                        onClick={() =>
                            setSidebarTab("profile")
                        }
                        className={`
                            relative
                            flex-1
                            text-[12px]
                            font-semibold
                            ${
                                sidebarTab === "profile"
                                    ? "text-gray-900"
                                    : "text-gray-500"
                            }
                        `}
                    >
                        PROFILE

                        {sidebarTab === "profile" && (
                            <span
                                className="
                                    absolute
                                    bottom-0
                                    left-0
                                    h-[2px]
                                    w-full
                                "
                                style={{
                                    backgroundColor: PRIMARY,
                                }}
                            />
                        )}
                    </button>

                    {/* FILTER DATA TAB */}

                    <button
                        type="button"
                        onClick={() =>
                            setSidebarTab("filter")
                        }
                        className={`
                            relative
                            flex-1
                            text-[12px]
                            font-semibold
                            ${
                                sidebarTab === "filter"
                                    ? "text-gray-900"
                                    : "text-gray-500"
                            }
                        `}
                    >
                        FILTER DATA

                        {sidebarTab === "filter" && (
                            <span
                                className="
                                    absolute
                                    bottom-0
                                    left-0
                                    h-[2px]
                                    w-full
                                "
                                style={{
                                    backgroundColor: PRIMARY,
                                }}
                            />
                        )}
                    </button>
                </div>

                {/* =================================================
                    SIDEBAR BODY
                ================================================== */}

                <div className="h-[calc(100dvh-100px)] overflow-y-auto">

                    {/* =================================================
                        PROFILE
                    ================================================== */}

                    {sidebarTab === "profile" && (
                        <div className="px-4 pt-4">

                            {loading ? (
                                <div
                                    className="
                                        rounded-lg
                                        bg-gray-50
                                        p-4
                                        text-center
                                        text-sm
                                        text-gray-500
                                    "
                                >
                                    Loading profile...
                                </div>
                            ) : user ? (

                                /* =================================================
                                    LOGGED IN USER
                                ================================================== */

                                <div className="space-y-3">

                                    {/* USER CARD */}

                                    <div
                                        className="
                                            rounded-xl
                                            border
                                            bg-white
                                            p-4
                                            text-center
                                            shadow-sm
                                        "
                                        style={{
                                            borderColor: "#498520",
                                        }}
                                    >
                                        {/* PROFILE IMAGE */}

                                        <div className="mb-3 flex justify-center">
                                            <div
                                                className="
                                                    flex
                                                    h-[78px]
                                                    w-[78px]
                                                    items-center
                                                    justify-center
                                                    overflow-hidden
                                                    rounded-full
                                                    border-2
                                                    bg-white
                                                "
                                                style={{
                                                    borderColor:
                                                        PRIMARY,
                                                }}
                                            >
                                                <img
                                                    src={
                                                        user.photoURL ||
                                                        user.photo ||
                                                        user.image ||
                                                        logo
                                                    }
                                                    alt="Profile"
                                                    className="
                                                        h-full
                                                        w-full
                                                        object-cover
                                                    "
                                                />
                                            </div>
                                        </div>

                                        {/* NAME */}

                                        <p className="
                                            text-[14px]
                                            font-semibold
                                            text-gray-800
                                        ">
                                            {user.name ||
                                                "KolyStore User"}
                                        </p>

                                        {/* EMAIL */}

                                        <p className="
                                            mt-1
                                            break-all
                                            text-[11px]
                                            text-gray-500
                                        ">
                                            {user.email}
                                        </p>
                                    </div>

                                    {/* CHANGE PASSWORD */}

                                    <NavLink
                                        to="/change-password"
                                        onClick={closeMobileMenu}
                                        className="
                                            flex
                                            h-[34px]
                                            w-full
                                            items-center
                                            justify-center
                                            rounded-md
                                            border
                                            text-[12px]
                                            font-medium
                                            transition
                                            hover:bg-gray-50
                                        "
                                        style={{
                                            borderColor:
                                                PRIMARY,
                                            color: PRIMARY,
                                        }}
                                    >
                                        Change Password
                                    </NavLink>

                                    {/* LOGOUT */}

                                    <button
                                        type="button"
                                        onClick={handleLogout}
                                        className="
                                            flex
                                            h-[34px]
                                            w-full
                                            items-center
                                            justify-center
                                            rounded-md
                                            border
                                            border-red-300
                                            text-[12px]
                                            font-medium
                                            text-red-500
                                            transition
                                            hover:bg-red-50
                                        "
                                    >
                                        Logout
                                    </button>
                                </div>

                            ) : (

                                /* =================================================
                                    NOT LOGGED IN
                                ================================================== */

                                <div
                                    className="
                                        rounded-lg
                                        border
                                        border-gray-100
                                        bg-gray-50
                                        p-4
                                    "
                                >
                                    <p className="
                                        text-base
                                        font-semibold
                                        text-gray-900
                                    ">
                                        Welcome to KolyStore
                                    </p>

                                    <p className="
                                        mt-1
                                        text-sm
                                        text-gray-600
                                    ">
                                        Sign in to view your
                                        profile and orders.
                                    </p>

                                    {/* LOGIN */}

                                    <NavLink
                                        to="/login"
                                        onClick={closeMobileMenu}
                                        className="
                                            mt-4
                                            flex
                                            min-h-[42px]
                                            w-full
                                            items-center
                                            justify-center
                                            rounded-md
                                            border
                                            px-4
                                            text-sm
                                            font-medium
                                            transition
                                            hover:bg-white
                                        "
                                        style={{
                                            borderColor:
                                                PRIMARY,
                                            color: PRIMARY,
                                        }}
                                    >
                                        Login
                                    </NavLink>

                                    {/* CREATE ACCOUNT */}

                                    <NavLink
                                        to="/signup"
                                        onClick={closeMobileMenu}
                                        className="
                                            mt-3
                                            flex
                                            min-h-[42px]
                                            w-full
                                            items-center
                                            justify-center
                                            rounded-md
                                            px-4
                                            text-sm
                                            font-semibold
                                            text-white
                                            transition
                                            hover:opacity-90
                                        "
                                        style={{
                                            backgroundColor:
                                                PRIMARY,
                                        }}
                                    >
                                        Create Account
                                    </NavLink>
                                </div>
                            )}
                        </div>
                    )}

                    {/* =================================================
                        FILTER DATA
                    ================================================== */}

                    {sidebarTab === "filter" && (
                        <div>

                            {/* =================================================
                                CATEGORIES
                            ================================================== */}

                            <div className="border-b border-gray-100">

                                <button
                                    type="button"
                                    onClick={() =>
                                        setMobileCategoriesOpen(
                                            !mobileCategoriesOpen
                                        )
                                    }
                                    className="
                                        flex
                                        min-h-[52px]
                                        w-full
                                        items-center
                                        justify-between
                                        px-5
                                        text-left
                                        text-sm
                                        font-medium
                                        text-gray-800
                                    "
                                >
                                    <span>
                                        Categories
                                    </span>

                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        className={`
                                            h-4
                                            w-4
                                            transition-transform
                                            ${
                                                mobileCategoriesOpen
                                                    ? "rotate-180"
                                                    : ""
                                            }
                                        `}
                                    >
                                        <path
                                            d="m6 9 6 6 6-6"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </button>

                                {mobileCategoriesOpen && (
                                    <div className="pb-2">
                                        {categories.map(
                                            (category) => (
                                                <NavLink
                                                    key={
                                                        category.path
                                                    }
                                                    to={
                                                        category.path
                                                    }
                                                    onClick={
                                                        closeMobileMenu
                                                    }
                                                    className="
                                                        flex
                                                        min-h-[42px]
                                                        items-center
                                                        justify-between
                                                        px-8
                                                        text-sm
                                                        text-gray-600
                                                        transition
                                                        hover:bg-gray-50
                                                    "
                                                >
                                                    <span>
                                                        {
                                                            category.name
                                                        }
                                                    </span>

                                                    <svg
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        className="
                                                            h-4
                                                            w-4
                                                        "
                                                        style={{
                                                            color: PRIMARY,
                                                        }}
                                                    >
                                                        <path
                                                            d="m9 18 6-6-6-6"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        />
                                                    </svg>
                                                </NavLink>
                                            )
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* =================================================
                                PAGES
                            ================================================== */}

                            <div className="border-b border-gray-100">

                                <button
                                    type="button"
                                    onClick={() =>
                                        setMobilePagesOpen(
                                            !mobilePagesOpen
                                        )
                                    }
                                    className="
                                        flex
                                        min-h-[52px]
                                        w-full
                                        items-center
                                        justify-between
                                        px-5
                                        text-left
                                        text-sm
                                        font-medium
                                        text-gray-800
                                    "
                                >
                                    <span>
                                        Pages
                                    </span>

                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        className={`
                                            h-4
                                            w-4
                                            transition-transform
                                            ${
                                                mobilePagesOpen
                                                    ? "rotate-180"
                                                    : ""
                                            }
                                        `}
                                    >
                                        <path
                                            d="m6 9 6 6 6-6"
                                            strokeLinecap="round"
                                            strokeLinejoin="round"
                                        />
                                    </svg>
                                </button>

                                {mobilePagesOpen && (
                                    <div className="pb-2">
                                        {centerLinks.map(
                                            (link) => (
                                                <NavLink
                                                    key={
                                                        link.path
                                                    }
                                                    to={
                                                        link.path
                                                    }
                                                    onClick={
                                                        closeMobileMenu
                                                    }
                                                    className="
                                                        flex
                                                        min-h-[42px]
                                                        items-center
                                                        justify-between
                                                        px-8
                                                        text-sm
                                                        text-gray-600
                                                        transition
                                                        hover:bg-gray-50
                                                    "
                                                >
                                                    <span>
                                                        {
                                                            link.name
                                                        }
                                                    </span>

                                                    <svg
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2"
                                                        className="
                                                            h-4
                                                            w-4
                                                        "
                                                        style={{
                                                            color: PRIMARY,
                                                        }}
                                                    >
                                                        <path
                                                            d="m9 18 6-6-6-6"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        />
                                                    </svg>
                                                </NavLink>
                                            )
                                        )}
                                    </div>
                                )}
                            </div>
                        </div>
                    )}
                </div>
            </aside>
        </>
    );
};

export default BottomNav;