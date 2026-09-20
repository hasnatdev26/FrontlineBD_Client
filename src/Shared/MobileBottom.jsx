import { useEffect, useState } from "react";
import axios from "axios";
import { NavLink, useLocation } from "react-router-dom";
import useCart from "../Hooks/useCart";

const PRIMARY = "#498520";

const MobileBottom = () => {
    const location = useLocation();
    const isCategoryActive = location.pathname.startsWith("/category");

    const [categoryOpen, setCategoryOpen] = useState(false);
    const [categories, setCategories] = useState([]);
    const [categoryLoading, setCategoryLoading] = useState(true);

    // =========================
    // CART DATA
    // =========================
    const cartData = useCart();

    const cartItems = Array.isArray(cartData)
        ? cartData
        : cartData?.cart ||
          cartData?.items ||
          cartData?.cartItems ||
          cartData?.data ||
          [];

    // =========================
    // CART COUNTER
    // =========================
    const cartCount = (() => {
        if (
            typeof cartData?.cartCount === "number" &&
            cartData.cartCount >= 0
        ) {
            return cartData.cartCount;
        }

        if (!Array.isArray(cartItems)) return 0;

        return cartItems.reduce((total, item) => {
            const quantity = Number(
                item?.quantity ??
                    item?.qty ??
                    item?.count ??
                    1
            );

            return total + (quantity > 0 ? quantity : 0);
        }, 0);
    })();

    // =========================
    // GET CATEGORIES FROM API
    // =========================
    useEffect(() => {
        const getCategories = async () => {
            try {
                setCategoryLoading(true);

                const apiBase =
                    typeof window !== "undefined" &&
                    window.location.hostname === "localhost"
                        ? "https://api.kolystore.com"
                        : import.meta.env.VITE_API_URL ||
                          "https://api.kolystore.com";

                const response = await axios.get(
                    `${apiBase}/categories`
                );

                setCategories(response.data?.categories || []);
            } catch (error) {
                console.error("CATEGORY ERROR:", error);
                setCategories([]);
            } finally {
                setCategoryLoading(false);
            }
        };

        getCategories();
    }, []);

    // =========================
    // CATEGORY PATH
    // =========================
    const getCategoryPath = (category) => {
        if (!category) return "/all-products";

        const slug = String(category)
            .toLowerCase()
            .trim()
            .replace(/&/g, "and")
            .replace(/[^a-z0-9\s-]/g, "")
            .replace(/\s+/g, "-");

        return `/category/${slug}`;
    };

    return (
        <>
            {/* =====================================================
                MOBILE / TABLET BOTTOM NAV
            ====================================================== */}

            <nav
                className="
                    fixed
                    bottom-0
                    left-0
                    right-0
                    z-[9999]
                    block
                    h-[60px]
                    border-t
                    border-gray-200
                    bg-white
                    sm:h-[64px]
                    md:hidden
                "
            >
                <div
                    className="
                        relative
                        mx-auto
                        flex
                        h-full
                        w-full
                        max-w-[700px]
                        items-stretch
                        px-1
                        sm:px-2
                        md:px-4
                    "
                >
                    {/* =========================
                        HOME
                    ========================== */}
                    {/* =========================
                        HOME
                    ========================== */}
                    <NavLink
                        to="/"
                        end
                        className={({ isActive }) => `
                            flex
                            min-w-0
                            flex-1
                            flex-col
                            items-center
                            justify-center
                            gap-0.5
                            pt-1
                            transition-colors
                            ${
                                isActive
                                    ? "text-[#498520] font-semibold"
                                    : "text-gray-500 font-medium hover:text-[#498520]"
                            }
                        `}
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            className="
                                h-[21px]
                                w-[21px]
                                sm:h-[22px]
                                sm:w-[22px]
                                md:h-[24px]
                                md:w-[24px]
                            "
                        >
                            <path
                                d="M3.5 10.5 12 3l8.5 7.5"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />

                            <path
                                d="M5.5 9.5V20h13V9.5M9 20v-6h6v6"
                                strokeLinecap="round"
                                strokeLinejoin="round"
                            />
                        </svg>

                        <span
                            className="
                                text-[9px]
                                sm:text-[10px]
                                md:text-[11px]
                            "
                        >
                            Home
                        </span>
                    </NavLink>

                    {/* =========================
                        CATEGORY
                    ========================== */}
                    <button
                        type="button"
                        onClick={() => setCategoryOpen(true)}
                        className={`
                            flex
                            min-w-0
                            flex-1
                            flex-col
                            items-center
                            justify-center
                            gap-0.5
                            pt-1
                            transition-colors
                            ${
                                isCategoryActive
                                    ? "text-[#498520] font-semibold"
                                    : "text-gray-500 font-medium hover:text-[#498520]"
                            }
                        `}
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            className="
                                h-[21px]
                                w-[21px]
                                sm:h-[22px]
                                sm:w-[22px]
                                md:h-[24px]
                                md:w-[24px]
                            "
                        >
                            <rect
                                x="4"
                                y="4"
                                width="5"
                                height="5"
                                rx="1"
                            />

                            <rect
                                x="15"
                                y="4"
                                width="5"
                                height="5"
                                rx="1"
                            />

                            <rect
                                x="4"
                                y="15"
                                width="5"
                                height="5"
                                rx="1"
                            />

                            <rect
                                x="15"
                                y="15"
                                width="5"
                                height="5"
                                rx="1"
                            />
                        </svg>

                        <span
                            className="
                                text-[9px]
                                sm:text-[10px]
                                md:text-[11px]
                            "
                        >
                            Category
                        </span>
                    </button>

                    {/* =========================
                        SHOP
                    ========================== */}
                    <div
                        className="
                            relative
                            flex
                            min-w-0
                            flex-1
                            justify-center
                        "
                    >
                        <span
                            className="
                                absolute
                                -top-[17px]
                                left-1/2
                                -translate-x-1/2
                                whitespace-nowrap
                                text-[8px]
                                font-medium
                                sm:-top-[19px]
                                sm:text-[9px]
                                md:text-[10px]
                            "
                            style={{ color: PRIMARY }}
                        >
                            1 Item
                        </span>

                        <NavLink
                            to="/all-products"
                            className={({ isActive }) => `
                                absolute
                                -top-[9px]
                                flex
                                h-[48px]
                                w-[48px]
                                flex-col
                                items-center
                                justify-center
                                rounded-full
                                border
                                shadow-lg
                                transition-transform
                                sm:-top-[10px]
                                sm:h-[52px]
                                sm:w-[52px]
                                md:h-[56px]
                                md:w-[56px]
                                ${
                                    isActive
                                        ? "border-emerald-600 scale-110 ring-2 ring-[#498520] ring-offset-2"
                                        : "border-white animate-bounce"
                                }
                            `}
                            style={{
                                backgroundColor: PRIMARY,
                                color: "#ffffff",
                            }}
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                className="
                                    h-[20px]
                                    w-[20px]
                                    sm:h-[22px]
                                    sm:w-[22px]
                                    md:h-[24px]
                                    md:w-[24px]
                                "
                            >
                                <path
                                    d="M5 8h14l-1 12H6L5 8Z"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />

                                <path
                                    d="M8 8V6a4 4 0 0 1 8 0v2"
                                    strokeLinecap="round"
                                />
                            </svg>

                            <span
                                className="
                                    mt-0.5
                                    text-[9px]
                                    font-medium
                                    sm:text-[10px]
                                    md:text-[11px]
                                "
                            >
                                Shop
                            </span>
                        </NavLink>
                    </div>

                    {/* =========================
                        CART
                    ========================== */}
                    <NavLink
                        to="/cart"
                        className={({ isActive }) => `
                            relative
                            flex
                            min-w-0
                            flex-1
                            flex-col
                            items-center
                            justify-center
                            gap-0.5
                            pt-1
                            transition-colors
                            ${
                                isActive
                                    ? "text-[#498520] font-semibold"
                                    : "text-gray-500 font-medium hover:text-[#498520]"
                            }
                        `}
                    >
                        {/* CART ICON */}
                        <div className="relative">
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.8"
                                className="
                                    h-[21px]
                                    w-[21px]
                                    sm:h-[22px]
                                    sm:w-[22px]
                                    md:h-[24px]
                                    md:w-[24px]
                                "
                            >
                                <path
                                    d="M3.5 4h2l2.2 10.5a2 2 0 0 0 2 1.5h7.6a2 2 0 0 0 1.9-1.4L21 8H6"
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                />

                                <circle
                                    cx="10"
                                    cy="19.5"
                                    r="1.2"
                                />

                                <circle
                                    cx="18"
                                    cy="19.5"
                                    r="1.2"
                                />
                            </svg>

                            {/* =========================
                                RED CART COUNTER
                            ========================== */}
                            {cartCount > 0 && (
                                <span
                                    className="
                                        absolute
                                        -right-[9px]
                                        -top-[8px]
                                        flex
                                        min-h-[17px]
                                        min-w-[17px]
                                        items-center
                                        justify-center
                                        rounded-full
                                        px-1
                                        text-[9px]
                                        font-bold
                                        leading-none
                                        text-white
                                        shadow-sm
                                        sm:-right-[10px]
                                        sm:-top-[9px]
                                        sm:min-h-[18px]
                                        sm:min-w-[18px]
                                        sm:text-[9px]
                                        md:min-h-[20px]
                                        md:min-w-[20px]
                                        md:text-[10px]
                                    "
                                    style={{
                                        backgroundColor: "#ef4444",
                                    }}
                                >
                                    {cartCount > 99
                                        ? "99+"
                                        : cartCount}
                                </span>
                            )}
                        </div>

                        <span
                            className="
                                text-[9px]
                                sm:text-[10px]
                                md:text-[11px]
                            "
                        >
                            Cart
                        </span>
                    </NavLink>

                    {/* =========================
                        PURCHASE
                    ========================== */}
                    <NavLink
                        to="/purchase-history"
                        className={({ isActive }) => `
                            flex
                            min-w-0
                            flex-1
                            flex-col
                            items-center
                            justify-center
                            gap-0.5
                            pt-1
                            transition-colors
                            ${
                                isActive || location.pathname === "/purchase"
                                    ? "text-[#498520] font-semibold"
                                    : "text-gray-500 font-medium hover:text-[#498520]"
                            }
                        `}
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.8"
                            className="
                                h-[21px]
                                w-[21px]
                                sm:h-[22px]
                                sm:w-[22px]
                                md:h-[24px]
                                md:w-[24px]
                            "
                        >
                            <circle
                                cx="12"
                                cy="8"
                                r="3.5"
                            />

                            <path
                                d="M5 20c.8-3.3 3.2-5 7-5s6.2 1.7 7 5"
                                strokeLinecap="round"
                            />
                        </svg>

                        <span
                            className="
                                text-[9px]
                                sm:text-[10px]
                                md:text-[11px]
                            "
                        >
                            Purchase
                        </span>
                    </NavLink>
                </div>
            </nav>

            {/* =====================================================
                OVERLAY
            ====================================================== */}

            {categoryOpen && (
                <div
                    onClick={() => setCategoryOpen(false)}
                    className="
                        fixed
                        inset-0
                        z-[10000]
                        bg-black/40
                        md:hidden
                    "
                />
            )}

            {/* =====================================================
                RIGHT CATEGORY SIDEBAR
            ====================================================== */}

            <aside
                className={`
                    fixed
                    right-0
                    top-0
                    z-[10001]
                    h-full
                    w-[280px]
                    max-w-[85vw]
                    bg-white
                    shadow-2xl
                    transition-transform
                    duration-300
                    ease-in-out
                    sm:w-[320px]
                    md:w-[360px]
                    md:hidden

                    ${
                        categoryOpen
                            ? "translate-x-0"
                            : "translate-x-full"
                    }
                `}
            >
                {/* HEADER */}
                <div
                    className="
                        flex
                        h-[58px]
                        items-center
                        justify-between
                        border-b
                        border-gray-200
                        px-4
                        sm:h-[60px]
                        sm:px-5
                    "
                >
                    <h2
                        className="
                            text-[15px]
                            font-semibold
                            sm:text-base
                        "
                        style={{ color: PRIMARY }}
                    >
                        Categories
                    </h2>

                    <button
                        type="button"
                        onClick={() => setCategoryOpen(false)}
                        className="
                            flex
                            h-8
                            w-8
                            items-center
                            justify-center
                            rounded-full
                            bg-gray-100
                            sm:h-9
                            sm:w-9
                        "
                        style={{ color: PRIMARY }}
                        aria-label="Close categories"
                    >
                        <svg
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2.5"
                            className="
                                h-4
                                w-4
                                sm:h-5
                                sm:w-5
                            "
                        >
                            <path
                                d="M6 6l12 12M18 6 6 18"
                                strokeLinecap="round"
                            />
                        </svg>
                    </button>
                </div>

                {/* CATEGORY LIST */}
                <div
                    className="
                        h-[calc(100%-58px)]
                        overflow-y-auto
                        sm:h-[calc(100%-60px)]
                    "
                >
                    {categoryLoading ? (
                        <div className="flex justify-center py-8">
                            <span
                                className="text-sm"
                                style={{ color: PRIMARY }}
                            >
                                Loading categories...
                            </span>
                        </div>
                    ) : categories.length > 0 ? (
                        categories.map((category, index) => {
                            const categoryName = String(category);

                            return (
                                <NavLink
                                    key={`${categoryName}-${index}`}
                                    to={getCategoryPath(category)}
                                    onClick={() =>
                                        setCategoryOpen(false)
                                    }
                                    className="
                                        flex
                                        items-center
                                        justify-between
                                        border-b
                                        border-gray-100
                                        px-4
                                        py-3.5
                                        text-[13px]
                                        text-gray-700
                                        transition
                                        hover:bg-gray-50
                                        sm:px-5
                                        sm:py-4
                                        sm:text-sm
                                    "
                                >
                                    <span>
                                        {categoryName}
                                    </span>

                                    <svg
                                        viewBox="0 0 24 24"
                                        fill="none"
                                        stroke="currentColor"
                                        strokeWidth="2"
                                        className="h-4 w-4"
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
                            );
                        })
                    ) : (
                        <div className="px-5 py-8 text-center">
                            <p className="text-sm text-gray-500">
                                No categories found
                            </p>
                        </div>
                    )}
                </div>
            </aside>
        </>
    );
};

export default MobileBottom;