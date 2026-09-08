import { useEffect, useState } from "react";
import { NavLink } from "react-router-dom";

import logo from "../../src/assets/Logo/logo.png";

import BottomNav from "./BottomNav";
import MobileBottom from "./MobileBottom";

import useUser from "../Hooks/useUser";

const PRIMARY = "#498520";

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);

    // =====================================================
    // USER CONTEXT
    // =====================================================

    const {
        user,
        loading,
        logout,
    } = useUser();

    // =====================================================
    // SCROLL
    // =====================================================

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 8);
        };

        handleScroll();

        window.addEventListener("scroll", handleScroll, {
            passive: true,
        });

        return () => {
            window.removeEventListener("scroll", handleScroll);
        };
    }, []);

    // =====================================================
    // LOGOUT
    // =====================================================

    const handleLogout = async () => {
        const success = await logout();

        if (success) {
            window.location.href = "/login";
        }
    };

    return (
        <nav
            className={`
                relative
                z-50
                w-full
                bg-white
                transition-all
                duration-300
                ${
                    scrolled
                        ? "shadow-md"
                        : "border-b border-gray-100"
                }
            `}
        >

            {/* =====================================================
                TOP NAVBAR
            ====================================================== */}

            <div
                className="
                    mx-auto
                    w-full
                    max-w-[1880px]
                    px-4
                    sm:px-5
                    md:px-6
                    lg:px-8
                    xl:px-10
                "
            >
                <div
                    className="
                        flex
                        min-h-[76px]
                        w-full
                        items-center
                        gap-3
                        py-3

                        sm:min-h-[82px]
                        sm:gap-4

                        md:min-h-[90px]
                        md:gap-4
                        md:py-3

                        lg:min-h-[100px]
                        lg:gap-6
                    "
                >

                    {/* =================================================
                        LOGO
                    ================================================== */}

                    <NavLink
                        to="/"
                        className="
                            flex
                            shrink-0
                            items-center
                        "
                    >
                        <img
                            src={logo}
                            alt="KolyStore Logo"
                            className="
                                h-[48px]
                                w-auto
                                max-w-[100px]
                                object-contain

                                sm:h-[54px]
                                sm:max-w-[110px]

                                md:h-[58px]
                                md:max-w-[115px]

                                lg:h-[70px]
                                lg:max-w-[125px]
                            "
                        />
                    </NavLink>

                    {/* =================================================
                        SEARCH BAR
                    ================================================== */}

                    <div
                        className="
                            hidden
                            min-w-0
                            flex-1
                            md:block
                        "
                    >
                        <div
                            className="
                                mx-auto
                                w-full
                                max-w-[650px]
                            "
                        >
                            <div
                                className="
                                    relative
                                    flex
                                    h-[40px]
                                    w-full
                                    sm:h-[42px]
                                "
                            >

                                {/* SEARCH INPUT */}

                                <input
                                    type="text"
                                    placeholder="Search products..."
                                    className="
                                        h-full
                                        min-w-0
                                        flex-1
                                        rounded-l-[6px]
                                        border-2
                                        bg-white
                                        px-3
                                        text-[13px]
                                        text-gray-700
                                        outline-none
                                        transition
                                        placeholder:text-gray-400
                                        sm:px-4
                                        sm:text-[14px]
                                        lg:text-[15px]
                                    "
                                    style={{
                                        borderColor: PRIMARY,
                                    }}
                                />

                                {/* SEARCH BUTTON */}

                                <button
                                    type="button"
                                    className="
                                        flex
                                        h-full
                                        w-[44px]
                                        shrink-0
                                        items-center
                                        justify-center
                                        rounded-r-[6px]
                                        text-white
                                        transition
                                        hover:opacity-90
                                        sm:w-[48px]
                                        lg:w-[52px]
                                    "
                                    style={{
                                        backgroundColor: PRIMARY,
                                    }}
                                    aria-label="Search"
                                >
                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2.8"
                                        className="
                                            h-5
                                            w-5
                                            sm:h-[21px]
                                            sm:w-[21px]
                                            lg:h-6
                                            lg:w-6
                                        "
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

                    {/* =================================================
                        RIGHT SIDE
                    ================================================== */}

                    <div
                        className="
                            ml-auto
                            flex
                            shrink-0
                            items-center
                            gap-3
                            sm:gap-4
                            md:gap-5
                            lg:gap-8
                        "
                    >

                        {/* =================================================
                            CALL US
                        ================================================== */}

                        <a
                            href="tel:0123456789"
                            className="
                                hidden
                                items-center
                                gap-2
                                lg:flex
                                xl:gap-3
                            "
                            style={{
                                color: PRIMARY,
                            }}
                        >

                            {/* PHONE ICON */}

                            <svg
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="
                                    h-6
                                    w-6
                                    xl:h-7
                                    xl:w-7
                                "
                            >
                                <path d="M6.6 2.5 9.2 2a1.7 1.7 0 0 1 2 1.1l1.2 3.2a1.7 1.7 0 0 1-.4 1.8L10.5 9.6a13.5 13.5 0 0 0 3.9 3.9l1.5-1.5a1.7 1.7 0 0 1 1.8-.4l3.2 1.2a1.7 1.7 0 0 1 1.1 2l-.5 2.6a1.8 1.8 0 0 1-1.8 1.5C10.5 18.9 5.1 13.5 4.1 4.3A1.8 1.8 0 0 1 5.6 2.5h1Z" />
                            </svg>

                            <div className="flex flex-col leading-tight">

                                <span className="text-[12px] text-gray-500">
                                    Call Us
                                </span>

                                <span
                                    className="
                                        text-[14px]
                                        font-semibold
                                        xl:text-[16px]
                                    "
                                    style={{
                                        color: PRIMARY,
                                    }}
                                >
                                    0123456789
                                </span>

                            </div>
                        </a>

                        {/* =================================================
                            MOBILE WISHLIST
                        ================================================== */}

                        <NavLink
                            to="/wishlist"
                            className="
                                flex
                                flex-col
                                items-center
                                justify-center
                                md:hidden
                            "
                            style={{
                                color: PRIMARY,
                            }}
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="currentColor"
                                className="
                                    h-5
                                    w-5
                                    sm:h-[22px]
                                    sm:w-[22px]
                                "
                            >
                                <path d="M12 21s-7-4.35-9.5-8.5C.5 8.5 2.5 4 6.5 4c2.1 0 3.5 1.2 4.5 2.6C12 5.2 13.4 4 15.5 4c4 0 6 4.5 4 8.5C19 16.65 12 21 12 21Z" />
                            </svg>

                            <span
                                className="
                                    mt-0.5
                                    text-[8px]
                                    sm:text-[9px]
                                "
                            >
                                Wishlist
                            </span>
                        </NavLink>

                        {/* =================================================
                            ACCOUNT / LOGOUT
                        ================================================== */}

                        {loading ? (

                            // =================================================
                            // LOADING
                            // =================================================

                            <div
                                className="
                                    flex
                                    flex-col
                                    items-center
                                    justify-center
                                    gap-0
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
                                        sm:h-7
                                        sm:w-7
                                    "
                                >
                                    <circle
                                        cx="12"
                                        cy="7"
                                        r="4"
                                    />

                                    <path d="M4.5 21c.6-4.2 3.1-6.5 7.5-6.5s6.9 2.3 7.5 6.5H4.5Z" />
                                </svg>

                                <span
                                    className="
                                        text-[9px]
                                        font-medium
                                        leading-none
                                        sm:text-[10px]
                                        lg:text-[11px]
                                    "
                                >
                                    Account
                                </span>
                            </div>

                        ) : user ? (

                            // =================================================
                            // USER EXISTS → LOGOUT
                            // =================================================

                            <button
                                type="button"
                                onClick={handleLogout}
                                className="
                                    flex
                                    flex-col
                                    items-center
                                    justify-center
                                    gap-0
                                    cursor-pointer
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
                                        sm:h-7
                                        sm:w-7
                                    "
                                >
                                    <circle
                                        cx="12"
                                        cy="7"
                                        r="4"
                                    />

                                    <path d="M4.5 21c.6-4.2 3.1-6.5 7.5-6.5s6.9 2.3 7.5 6.5H4.5Z" />
                                </svg>

                                <span
                                    className="
                                        text-[9px]
                                        font-medium
                                        leading-none
                                        sm:text-[10px]
                                        lg:text-[11px]
                                    "
                                >
                                    Logout
                                </span>
                            </button>

                        ) : (

                            // =================================================
                            // USER DOES NOT EXIST → ACCOUNT
                            // =================================================

                            <NavLink
                                to="/signup"
                                className="
                                    flex
                                    flex-col
                                    items-center
                                    justify-center
                                    gap-0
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
                                        sm:h-7
                                        sm:w-7
                                    "
                                >
                                    <circle
                                        cx="12"
                                        cy="7"
                                        r="4"
                                    />

                                    <path d="M4.5 21c.6-4.2 3.1-6.5 7.5-6.5s6.9 2.3 7.5 6.5H4.5Z" />
                                </svg>

                                <span
                                    className="
                                        text-[9px]
                                        font-medium
                                        leading-none
                                        sm:text-[10px]
                                        lg:text-[11px]
                                    "
                                >
                                    Account
                                </span>
                            </NavLink>

                        )}

                    </div>
                </div>
            </div>

            {/* =====================================================
                DESKTOP + MOBILE SECOND NAV
            ====================================================== */}

            <BottomNav />

            {/* =====================================================
                MOBILE FIXED BOTTOM NAV
            ====================================================== */}

            <MobileBottom />

        </nav>
    );
};

export default Navbar;