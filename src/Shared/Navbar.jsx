import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { NavLink, useNavigate } from "react-router-dom";

import logo from "../../src/assets/Logo/logo.png";

import BottomNav from "./BottomNav";
import MobileBottom from "./MobileBottom";

import useUser from "../Hooks/useUser";
import useWishlist from "../Hooks/useWishlist";
import { useLanguage } from "../context/LanguageContext";

const PRIMARY = "#498520";

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const [searchProducts, setSearchProducts] = useState([]);
    const [searchFocused, setSearchFocused] = useState(false);
    const navigate = useNavigate();

    // =====================================================
    // USER CONTEXT
    // =====================================================

    const {
        user,
        loading,
        logout,
    } = useUser();

    const { wishlistCount } = useWishlist();
    const { language } = useLanguage();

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

    useEffect(() => {
        axios
            .get("https://api.kolystore.com/products")
            .then((response) => {
                setSearchProducts(response.data?.products || []);
            })
            .catch((error) => {
                console.error("Search suggestions error:", error);
            });
    }, []);

    const suggestions = useMemo(() => {
        const keyword = searchTerm.trim().toLowerCase();
        if (keyword.length < 2) return [];

        return searchProducts
            .filter((product) =>
                [
                    product.productName,
                    product.category,
                    product.description,
                    product.productId,
                    product.sku,
                ]
                    .some((value) =>
                        String(value || "")
                            .toLowerCase()
                            .includes(keyword)
                    )
            )
            .slice(0, 6);
    }, [searchProducts, searchTerm]);

    // =====================================================
    // LOGOUT
    // =====================================================

    const handleLogout = async () => {
        const success = await logout();

        if (success) {
            window.location.href = "/login";
        }
    };

    const handleSearch = (event) => {
        event.preventDefault();
        const query = searchTerm.trim();

        if (query) {
            navigate(`/search?q=${encodeURIComponent(query)}`);
        }
    };

    const openProductFromSuggestion = (product) => {
        setSearchTerm("");
        setSearchFocused(false);
        navigate(`/product/${product._id}`);
    };

    return (
        <nav
            className={`
                sticky
                top-0
                z-[9999]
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

       <div className="mx-auto w-full max-w-7xl px-2 sm:px-0">
               <div
    className="
        flex
        min-h-[64px]
        w-full
        items-center
        gap-2
        pt-2
        pb-0

        sm:min-h-[70px]
        sm:gap-3
        sm:pt-2.5
        sm:pb-0

        md:min-h-[78px]
        md:gap-4
        md:pt-2.5
        md:pb-0

        lg:min-h-[90px]
        lg:gap-5
        lg:pt-3
        lg:pb-0

        xl:min-h-[96px]
        xl:gap-6
        xl:pt-3
        xl:pb-0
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
                                h-[40px]
                                w-auto
                                max-w-[82px]
                                object-contain

                                xs:h-[44px]

                                sm:h-[48px]
                                sm:max-w-[100px]

                                md:h-[54px]
                                md:max-w-[110px]

                                lg:h-[62px]
                                lg:max-w-[120px]

                                xl:h-[68px]
                                xl:max-w-[125px]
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
                        <div className="mx-auto w-full max-w-[650px]">
                            <form
                                onSubmit={handleSearch}
                                className="
                                    relative
                                    flex
                                    h-[38px]
                                    w-full

                                    sm:h-[40px]

                                    md:h-[42px]

                                    lg:h-[44px]

                                    xl:h-[46px]
                                "
                            >
                                {/* SEARCH INPUT */}

                                <input
                                    type="text"
                                    value={searchTerm}
                                    onChange={(event) =>
                                        setSearchTerm(event.target.value)
                                    }
                                    onFocus={() => setSearchFocused(true)}
                                    onBlur={() =>
                                        window.setTimeout(
                                            () => setSearchFocused(false),
                                            150
                                        )
                                    }
                                    placeholder="Search products..."
                                    className="
                                        h-full
                                        min-w-0
                                        flex-1
                                        rounded-l-[5px]
                                        border-2
                                        bg-white
                                        px-2.5
                                        text-[12px]
                                        text-gray-700
                                        outline-none
                                        transition
                                        placeholder:text-gray-400

                                        sm:px-3
                                        sm:text-[13px]

                                        md:px-4
                                        md:text-[14px]

                                        lg:text-[15px]
                                    "
                                    style={{
                                        borderColor: PRIMARY,
                                    }}
                                />

                                {/* SEARCH BUTTON */}

                                <button
                                    type="submit"
                                    className="
                                        flex
                                        h-full
                                        w-[40px]
                                        shrink-0
                                        items-center
                                        justify-center
                                        rounded-r-[5px]
                                        text-white
                                        transition
                                        hover:opacity-90

                                        sm:w-[44px]

                                        md:w-[46px]

                                        lg:w-[50px]

                                        xl:w-[52px]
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
                                            h-[18px]
                                            w-[18px]

                                            sm:h-5
                                            sm:w-5

                                            lg:h-[22px]
                                            lg:w-[22px]

                                            xl:h-6
                                            xl:w-6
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

                                {searchFocused && suggestions.length > 0 && (
                                    <div className="absolute left-0 right-0 top-[calc(100%+6px)] z-50 overflow-hidden rounded-lg border border-gray-200 bg-white py-1 shadow-xl">
                                        {suggestions.map((product) => (
                                            <button
                                                key={product._id}
                                                type="button"
                                                onMouseDown={(event) => event.preventDefault()}
                                                onClick={() => openProductFromSuggestion(product)}
                                                className="flex w-full items-center gap-3 px-3 py-2 text-left transition hover:bg-[#498520]/5"
                                            >
                                                <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-md bg-gray-50">
                                                    {product.images?.[0] ? <img src={product.images[0].startsWith("http") ? product.images[0] : `https://api.kolystore.com${product.images[0]}`} alt="" className="h-full w-full object-contain" /> : <span className="text-xs text-gray-400">No image</span>}
                                                </div>
                                                <span className="min-w-0"><span className="block truncate text-sm font-medium text-gray-800">{product.productName}</span><span className="block truncate text-xs text-gray-500">{product.category}</span></span>
                                            </button>
                                        ))}
                                        <button type="submit" className="w-full border-t border-gray-100 px-3 py-2 text-left text-xs font-semibold text-[#498520] hover:bg-[#498520]/5">View all results for “{searchTerm.trim()}”</button>
                                    </div>
                                )}
                            </form>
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
                            justify-end
                            gap-2

                            sm:gap-3

                            md:gap-4

                            lg:gap-5

                            xl:gap-7
                        "
                    >
                        {/* =================================================
                            CALL US
                        ================================================== */}

                        <a
                            href="tel:+4917621496590"
                            className="
                                hidden
                                lg:flex
                                flex-col
                                items-center
                                justify-center
                                leading-tight
                                transition

                                xl:min-w-[145px]
                            "
                            style={{
                                color: PRIMARY,
                            }}
                        >
                            {/* ICON + CALL US */}

                            <div
                                className="
                                    flex
                                    items-center
                                    justify-center
                                    gap-1.5

                                    xl:gap-2
                                "
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="
                                        h-4
                                        w-4

                                        lg:h-[18px]
                                        lg:w-[18px]

                                        xl:h-5
                                        xl:w-5
                                    "
                                >
                                    <path d="M6.6 2.5 9.2 2a1.7 1.7 0 0 1 2 1.1l1.2 3.2a1.7 1.7 0 0 1-.4 1.8L10.5 9.6a13.5 13.5 0 0 0 3.9 3.9l1.5-1.5a1.7 1.7 0 0 1 1.8-.4l3.2 1.2a1.7 1.7 0 0 1 1.1 2l-.5 2.6a1.8 1.8 0 0 1-1.8 1.5C10.5 18.9 5.1 13.5 4.1 4.3A1.8 1.8 0 0 1 5.6 2.5h1Z" />
                                </svg>

                                <span
                                    className="
                                        text-[10px]
                                        font-medium
                                        text-gray-500

                                        lg:text-[11px]

                                        xl:text-[12px]
                                    "
                                >
                                    Call Us
                                </span>
                            </div>

                            {/* PHONE NUMBER */}

                            <span
                                className="
                                    mt-1
                                    whitespace-nowrap
                                    text-[11px]
                                    font-semibold

                                    lg:text-[13px]

                                    xl:text-[15px]
                                "
                                style={{
                                    color: PRIMARY,
                                }}
                            >
                                +4917621496590
                            </span>
                        </a>

                        {/* =================================================
                            MOBILE WISHLIST
                        ================================================== */}

                        <NavLink
                            to="/wishlist"
                            className="
                                flex
                                shrink-0
                                flex-col
                                items-center
                                justify-center
                                md:hidden
                            "
                            style={{
                                color: PRIMARY,
                            }}
                        >
                            <span className="relative inline-flex">
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="
                                        h-[19px]
                                        w-[19px]

                                        sm:h-[21px]
                                        sm:w-[21px]
                                    "
                                >
                                    <path d="M12 21s-7-4.35-9.5-8.5C.5 8.5 2.5 4 6.5 4c2.1 0 3.5 1.2 4.5 2.6C12 5.2 13.4 4 15.5 4c4 0 6 4.5 4 8.5C19 16.65 12 21 12 21Z" />
                                </svg>

                                {wishlistCount > 0 && (
                                    <span
                                        className="
                                            absolute
                                            -right-2
                                            -top-1.5
                                            flex
                                            h-[15px]
                                            min-w-[15px]
                                            items-center
                                            justify-center
                                            rounded-full
                                            px-1
                                            text-[8px]
                                            font-semibold
                                            leading-none
                                            text-white

                                            sm:h-[16px]
                                            sm:min-w-[16px]
                                            sm:text-[9px]
                                        "
                                        style={{
                                            backgroundColor: "#e11d48",
                                        }}
                                    >
                                        {wishlistCount > 99
                                            ? "99+"
                                            : wishlistCount}
                                    </span>
                                )}
                            </span>

                            <span
                                className="
                                    mt-0.5
                                    text-[7px]
                                    leading-none

                                    sm:text-[8px]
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
                                    shrink-0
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
                                        h-[21px]
                                        w-[21px]

                                        sm:h-[23px]
                                        sm:w-[23px]

                                        md:h-6
                                        md:w-6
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
                                        text-[7px]
                                        font-medium
                                        leading-none

                                        sm:text-[8px]

                                        md:text-[9px]
                                    "
                                >
                                    Account
                                </span>
                            </div>
                        ) : user ? (
                            // =================================================
                            // USER EXISTS → PROFILE
                            // =================================================

                            <NavLink
                                to="/profile"
                                className="
                                    flex
                                    shrink-0
                                    cursor-pointer
                                    flex-col
                                    items-center
                                    justify-center
                                    gap-0
                                    transition
                                    hover:opacity-80
                                "
                                style={{
                                    color: PRIMARY,
                                }}
                                aria-label={language === "German" ? "Profil" : "Profile"}
                            >
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="
                                        h-[21px]
                                        w-[21px]

                                        sm:h-[23px]
                                        sm:w-[23px]

                                        md:h-6
                                        md:w-6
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
                                        text-[7px]
                                        font-medium
                                        leading-none

                                        sm:text-[8px]

                                        md:text-[9px]

                                        lg:text-[10px]
                                    "
                                >
                                    {language === "German" ? "Profil" : "Profile"}
                                </span>
                            </NavLink>
                        ) : (
                            // =================================================
                            // USER DOES NOT EXIST → ACCOUNT
                            // =================================================

                            <NavLink
                                to="/signup"
                                className="
                                    flex
                                    shrink-0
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
                                        h-[21px]
                                        w-[21px]

                                        sm:h-[23px]
                                        sm:w-[23px]

                                        md:h-6
                                        md:w-6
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
                                        text-[7px]
                                        font-medium
                                        leading-none

                                        sm:text-[8px]

                                        md:text-[9px]

                                        lg:text-[10px]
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
