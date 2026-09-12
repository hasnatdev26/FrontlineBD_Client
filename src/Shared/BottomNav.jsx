
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { NavLink, useNavigate } from "react-router-dom";

import useUser from "../Hooks/useUser";
import useWishlist from "../Hooks/useWishlist";
import useCart from "../Hooks/useCart";

import logo from "../assets/Logo/logo.png";

const PRIMARY = "#498520";

const BottomNav = () => {
    const navigate = useNavigate();

    const [searchTerm, setSearchTerm] = useState("");
    const [searchProducts, setSearchProducts] = useState([]);
    const [searchFocused, setSearchFocused] = useState(false);

    const { user, loading, logout } = useUser();
    const { wishlistCount } = useWishlist();
    const { cartCount } = useCart();

    /* =========================================================
       CATEGORY
    ========================================================= */

    const [categories, setCategories] = useState([]);
    const [categoryLoading, setCategoryLoading] = useState(true);
    const [categoryOpen, setCategoryOpen] = useState(false);

    /* =========================================================
       MOBILE MENU
    ========================================================= */

    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
    const [sidebarTab, setSidebarTab] = useState("profile");

    const [mobileCategoriesOpen, setMobileCategoriesOpen] =
        useState(false);

    const [mobilePagesOpen, setMobilePagesOpen] =
        useState(false);

    /* =========================================================
       LANGUAGE
    ========================================================= */

    // English is the default language.
    const [language, setLanguage] = useState("English");
    const [languageOpen, setLanguageOpen] = useState(false);

    /* =========================================================
       PROFILE PHOTO
    ========================================================= */

    const [profilePreview, setProfilePreview] = useState("");
    const [profileUploading, setProfileUploading] = useState(false);

    /* =========================================================
       USER PHONE
    ========================================================= */

    const userPhone =
        user?.phone ||
        user?.phoneNumber ||
        user?.mobile ||
        user?.mobileNumber ||
        "";

    /* =========================================================
       GET CATEGORIES
    ========================================================= */

    useEffect(() => {
        const getCategories = async () => {
            try {
                setCategoryLoading(true);

                const response = await axios.get(
                    "http://localhost:5000/categories"
                );

                setCategories(
                    response.data?.categories || []
                );
            } catch (error) {
                console.error("CATEGORY ERROR:", error);
                setCategories([]);
            } finally {
                setCategoryLoading(false);
            }
        };

        getCategories();
    }, []);

    /* =========================================================
       GET PRODUCTS FOR SEARCH
    ========================================================= */

    useEffect(() => {
        axios
            .get("http://localhost:5000/products")
            .then((response) =>
                setSearchProducts(
                    response.data?.products || []
                )
            )
            .catch((error) =>
                console.error(
                    "Search suggestions error:",
                    error
                )
            );
    }, []);

    /* =========================================================
       PROFILE IMAGE INITIAL VALUE
    ========================================================= */

    useEffect(() => {
        if (!user) {
            setProfilePreview("");
            return;
        }

        setProfilePreview(
            user.photoURL ||
                user.photo ||
                user.image ||
                logo
        );
    }, [user]);

    /* =========================================================
       SEARCH SUGGESTIONS
    ========================================================= */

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
                ].some((value) =>
                    String(value || "")
                        .toLowerCase()
                        .includes(keyword)
                )
            )
            .slice(0, 5);
    }, [searchProducts, searchTerm]);

    /* =========================================================
       CATEGORY PATH
    ========================================================= */

    const getCategoryPath = (category) => {
        if (!category) {
            return "/all-products";
        }

        const slug = String(category)
            .toLowerCase()
            .trim()
            .replace(/&/g, "and")
            .replace(/[^a-z0-9\s-]/g, "")
            .replace(/\s+/g, "-");

        return `/category/${slug}`;
    };

    /* =========================================================
       SEARCH
    ========================================================= */

    const handleSearch = (event) => {
        event.preventDefault();

        const query = searchTerm.trim();

        if (query) {
            navigate(
                `/search?q=${encodeURIComponent(query)}`
            );
        }
    };

    const openProductFromSuggestion = (product) => {
        setSearchTerm("");
        setSearchFocused(false);

        navigate(`/product/${product._id}`);
    };

    /* =========================================================
       OUTSIDE CLICK
    ========================================================= */

    useEffect(() => {
        const handleOutsideClick = (event) => {
            const dropdown = document.getElementById(
                "desktop-category-dropdown"
            );

            if (
                dropdown &&
                !dropdown.contains(event.target)
            ) {
                setCategoryOpen(false);
            }
        };

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setCategoryOpen(false);
            }
        };

        document.addEventListener(
            "mousedown",
            handleOutsideClick
        );

        document.addEventListener(
            "keydown",
            handleEscape
        );

        return () => {
            document.removeEventListener(
                "mousedown",
                handleOutsideClick
            );

            document.removeEventListener(
                "keydown",
                handleEscape
            );
        };
    }, []);

    /* =========================================================
       CENTER LINKS
    ========================================================= */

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
    ];

    /* =========================================================
       CLOSE MOBILE MENU
    ========================================================= */

    const closeMobileMenu = () => {
        setMobileMenuOpen(false);
        setSidebarTab("profile");
        setMobileCategoriesOpen(false);
        setMobilePagesOpen(false);
        setLanguageOpen(false);
    };

    /* =========================================================
       LOGOUT
    ========================================================= */

    const handleLogout = async () => {
        try {
            await logout();
            closeMobileMenu();
        } catch (error) {
            console.error("LOGOUT ERROR:", error);
        }
    };

    /* =========================================================
       PROFILE PHOTO UPLOAD
       Instant preview is supported here.
    ========================================================= */

    const handleProfilePhotoChange = (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        /* File validation */

        if (!file.type.startsWith("image/")) {
            alert("Please select a valid image file.");
            event.target.value = "";
            return;
        }

        /* 5 MB limit */

        if (file.size > 5 * 1024 * 1024) {
            alert("Image size must be less than 5 MB.");
            event.target.value = "";
            return;
        }

        setProfileUploading(true);

        const reader = new FileReader();

        reader.onloadend = () => {
            setProfilePreview(reader.result);
            setProfileUploading(false);
        };

        reader.onerror = () => {
            console.error(
                "Profile image preview error"
            );

            setProfileUploading(false);
        };

        reader.readAsDataURL(file);

        /*
         * =====================================================
         * IMPORTANT
         * =====================================================
         *
         * If you have a backend upload endpoint, call it here.
         *
         * Example:
         *
         * const formData = new FormData();
         * formData.append("photo", file);
         *
         * await axios.post(
         *     "http://localhost:5000/users/profile-photo",
         *     formData,
         *     {
         *         headers: {
         *             "Content-Type":
         *                 "multipart/form-data",
         *         },
         *     }
         * );
         *
         * =====================================================
         */
    };

    return (
        <>
            {/* =====================================================
                DESKTOP NAVIGATION
            ===================================================== */}

            <nav className="hidden w-full bg-white lg:block">
                <div
                    className="
                        mx-auto
                        flex
                        min-h-[54px]
                        w-full
                        max-w-7xl
                        items-center
                        justify-between
                        gap-4
                        px-4
                        py-2
                        sm:px-5
                        md:px-6
                        lg:px-8
                        xl:px-10
                        2xl:px-0
                    "
                >
                    {/* ALL CATEGORIES */}

                    <div
                        id="desktop-category-dropdown"
                        className="relative shrink-0"
                        onMouseEnter={() =>
                            setCategoryOpen(true)
                        }
                        onMouseLeave={() =>
                            setCategoryOpen(false)
                        }
                    >
                        <button
                            type="button"
                            onClick={() =>
                                setCategoryOpen(
                                    (previous) =>
                                        !previous
                                )
                            }
                            className="
                                flex
                                items-center
                                gap-1.5
                                whitespace-nowrap
                                text-sm
                                font-medium
                                transition
                                xl:gap-2
                                xl:text-base
                                2xl:text-lg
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
                                    shrink-0
                                    xl:h-[22px]
                                    xl:w-[22px]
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

                            <span>All Categories</span>

                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="3"
                                className={`
                                    h-3.5
                                    w-3.5
                                    shrink-0
                                    transition-transform
                                    xl:h-4
                                    xl:w-4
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

                        {/* CATEGORY DROPDOWN */}

                        {categoryOpen && (
                            <div
                                className="
                                    absolute
                                    left-0
                                    top-full
                                    z-[100]
                                    w-[220px]
                                    pt-2
                                    sm:w-[230px]
                                "
                            >
                                <div
                                    className="
                                        w-full
                                        overflow-hidden
                                        border
                                        border-gray-100
                                        bg-white
                                        shadow-xl
                                    "
                                >
                                    {categoryLoading ? (
                                        <div className="px-5 py-4 text-sm text-gray-500">
                                            Loading categories...
                                        </div>
                                    ) : categories.length > 0 ? (
                                        categories.map(
                                            (
                                                category,
                                                index
                                            ) => {
                                                const categoryName =
                                                    String(
                                                        category
                                                    );

                                                return (
                                                    <NavLink
                                                        key={`${categoryName}-${index}`}
                                                        to={getCategoryPath(
                                                            category
                                                        )}
                                                        onClick={() =>
                                                            setCategoryOpen(
                                                                false
                                                            )
                                                        }
                                                        className="
                                                            block
                                                            border-b
                                                            border-gray-50
                                                            px-5
                                                            py-3
                                                            text-sm
                                                            text-gray-700
                                                            transition
                                                            last:border-b-0
                                                            hover:bg-gray-50
                                                        "
                                                        onMouseEnter={(
                                                            event
                                                        ) => {
                                                            event.currentTarget.style.color =
                                                                PRIMARY;
                                                        }}
                                                        onMouseLeave={(
                                                            event
                                                        ) => {
                                                            event.currentTarget.style.color =
                                                                "";
                                                        }}
                                                    >
                                                        {
                                                            categoryName
                                                        }
                                                    </NavLink>
                                                );
                                            }
                                        )
                                    ) : (
                                        <div className="px-5 py-4 text-sm text-gray-500">
                                            No categories found
                                        </div>
                                    )}
                                </div>
                            </div>
                        )}
                    </div>

                    {/* CENTER LINKS */}

                    <div
                        className="
                            flex
                            min-w-0
                            flex-1
                            items-center
                            justify-center
                            gap-3
                            px-2
                            lg:gap-4
                            xl:gap-7
                            2xl:gap-9
                        "
                    >
                        {centerLinks.map((link) => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                className="
                                    whitespace-nowrap
                                    text-xs
                                    font-medium
                                    transition
                                    lg:text-sm
                                    xl:text-base
                                    2xl:text-lg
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
                        ))}
                    </div>

                    {/* RIGHT SIDE */}

                    <div
                        className="
                            flex
                            shrink-0
                            items-center
                            gap-3
                            lg:gap-4
                            xl:gap-6
                            2xl:gap-7
                        "
                    >
                        {/* WISHLIST */}

                        <NavLink
                            to="/wishlist"
                            className="
                                flex
                                items-center
                                gap-1.5
                                whitespace-nowrap
                                text-sm
                                font-medium
                                transition
                                xl:gap-2
                                xl:text-base
                                2xl:text-lg
                            "
                            style={{
                                color: PRIMARY,
                            }}
                        >
                            <span className="relative inline-flex shrink-0">
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="
                                        h-5
                                        w-5
                                        lg:h-6
                                        lg:w-6
                                        xl:h-7
                                        xl:w-7
                                    "
                                >
                                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78L12 21.23l8.84-8.84a5.5 5.5 0 0 0 0-7.78Z" />
                                </svg>

                                {wishlistCount > 0 && (
                                    <span
                                        className="
                                            absolute
                                            -right-2
                                            -top-2
                                            flex
                                            min-h-[16px]
                                            min-w-[16px]
                                            items-center
                                            justify-center
                                            px-1
                                            text-[9px]
                                            font-semibold
                                            leading-none
                                            text-white
                                            lg:-right-2.5
                                            lg:-top-2.5
                                            lg:min-h-[18px]
                                            lg:min-w-[18px]
                                            lg:text-[10px]
                                        "
                                        style={{
                                            backgroundColor:
                                                "#e11d48",
                                        }}
                                    >
                                        {wishlistCount > 99
                                            ? "99+"
                                            : wishlistCount}
                                    </span>
                                )}
                            </span>

                            <span>Wishlist</span>
                        </NavLink>

                        {/* CART */}

                        <NavLink
                            to="/cart"
                            className="
                                flex
                                items-center
                                gap-1.5
                                whitespace-nowrap
                                text-sm
                                font-medium
                                transition
                                xl:gap-2
                                xl:text-base
                                2xl:text-lg
                            "
                            style={{
                                color: PRIMARY,
                            }}
                        >
                            <span className="relative inline-flex shrink-0">
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="currentColor"
                                    className="
                                        h-5
                                        w-5
                                        lg:h-6
                                        lg:w-6
                                        xl:h-7
                                        xl:w-7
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

                                {cartCount > 0 && (
                                    <span
                                        className="
                                            absolute
                                            -right-2
                                            -top-2
                                            flex
                                            min-h-[16px]
                                            min-w-[16px]
                                            items-center
                                            justify-center
                                            px-1
                                            text-[9px]
                                            font-semibold
                                            leading-none
                                            text-white
                                            lg:-right-2.5
                                            lg:-top-2.5
                                            lg:min-h-[18px]
                                            lg:min-w-[18px]
                                            lg:text-[10px]
                                        "
                                        style={{
                                            backgroundColor:
                                                "#e11d48",
                                        }}
                                    >
                                        {cartCount > 99
                                            ? "99+"
                                            : cartCount}
                                    </span>
                                )}
                            </span>

                            <span>Cart</span>
                        </NavLink>

                        {/* LANGUAGE */}
                        <div className="relative">
                            <button
                                type="button"
                                onClick={() =>
                                    setLanguageOpen(
                                        (previous) => !previous
                                    )
                                }
                                className="
                                    flex
                                    items-center
                                    gap-1.5
                                    whitespace-nowrap
                                    text-sm
                                    font-medium
                                    transition
                                    xl:gap-2
                                    xl:text-base
                                    2xl:text-lg
                                "
                                style={{ color: PRIMARY }}
                                aria-label="Select language"
                                aria-expanded={languageOpen}
                            >
                                {/* Globe Icon */}
                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2"
                                    className="
                                        h-5
                                        w-5
                                        shrink-0
                                        xl:h-6
                                        xl:w-6
                                    "
                                >
                                    <circle cx="12" cy="12" r="9" />
                                    <path d="M3 12h18" />
                                    <path d="M12 3c2.5 2.7 3.5 5.7 3.5 9s-1 6.3-3.5 9" />
                                    <path d="M12 3c-2.5 2.7-3.5 5.7-3.5 9s1 6.3 3.5 9" />
                                </svg>

                                <span>{language}</span>

                                <svg
                                    viewBox="0 0 24 24"
                                    fill="none"
                                    stroke="currentColor"
                                    strokeWidth="2.5"
                                    className={`
                                        h-3.5
                                        w-3.5
                                        transition-transform
                                        xl:h-4
                                        xl:w-4
                                        ${
                                            languageOpen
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

                            {/* DESKTOP LANGUAGE DROPDOWN */}
                            {languageOpen && (
                                <div
                                    className="
                                        absolute
                                        right-0
                                        top-[calc(100%+10px)]
                                        z-[200]
                                        w-[170px]
                                        overflow-hidden
                                        border
                                        border-gray-100
                                        bg-white
                                        shadow-xl
                                    "
                                >
                                    {["English", "German"].map(
                                        (item) => (
                                            <button
                                                key={item}
                                                type="button"
                                                onClick={() => {
                                                    setLanguage(item);
                                                    setLanguageOpen(false);
                                                }}
                                                className="
                                                    flex
                                                    min-h-[44px]
                                                    w-full
                                                    items-center
                                                    justify-between
                                                    px-4
                                                    text-left
                                                    text-sm
                                                    transition
                                                    hover:bg-gray-50
                                                "
                                                style={
                                                    language === item
                                                        ? {
                                                              color: PRIMARY,
                                                              fontWeight: 600,
                                                          }
                                                        : {
                                                              color: "#4b5563",
                                                          }
                                                }
                                            >
                                                <span>{item}</span>

                                                {language === item && (
                                                    <svg
                                                        viewBox="0 0 24 24"
                                                        fill="none"
                                                        stroke="currentColor"
                                                        strokeWidth="2.5"
                                                        className="h-4 w-4"
                                                    >
                                                        <path
                                                            d="m5 12 4 4L19 6"
                                                            strokeLinecap="round"
                                                            strokeLinejoin="round"
                                                        />
                                                    </svg>
                                                )}
                                            </button>
                                        )
                                    )}
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            {/* =====================================================
                MOBILE / TABLET NAVIGATION
            ===================================================== */}

            <div className="block w-full border-t border-gray-100 bg-white lg:hidden">
                <div
                    className="
                        mx-auto
                        flex
                        min-h-[50px]
                        w-full
                        items-center
                        gap-1
                        px-2
                        py-1.5
                        sm:min-h-[54px]
                        sm:gap-2
                        sm:px-4
                        md:px-5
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
                            h-9
                            w-9
                            shrink-0
                            items-center
                            justify-center
                            sm:h-10
                            sm:w-10
                            md:h-11
                            md:w-11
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
                            className="
                                h-5
                                w-5
                                sm:h-6
                                sm:w-6
                            "
                        >
                            <path
                                d="M4 6h16M4 12h16M4 18h16"
                                strokeLinecap="round"
                            />
                        </svg>
                    </button>

                    {/* SEARCH */}

                    <form
                        onSubmit={handleSearch}
                        className="relative min-w-0 flex-1"
                    >
                        <input
                            type="text"
                            value={searchTerm}
                            onChange={(event) =>
                                setSearchTerm(
                                    event.target.value
                                )
                            }
                            onFocus={() =>
                                setSearchFocused(true)
                            }
                            onBlur={() =>
                                window.setTimeout(
                                    () =>
                                        setSearchFocused(
                                            false
                                        ),
                                    150
                                )
                            }
                            placeholder="Search products..."
                            className="
                                h-[34px]
                                w-full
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
                                md:h-[40px]
                            "
                            style={{
                                borderColor: PRIMARY,
                            }}
                        />

                        <button
                            type="submit"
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
                                className="
                                    h-4
                                    w-4
                                    sm:h-5
                                    sm:w-5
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

                        {/* SEARCH SUGGESTIONS */}

                        {searchFocused &&
                            suggestions.length > 0 && (
                                <div className="absolute left-0 right-0 top-[calc(100%+5px)] z-50 overflow-hidden border border-gray-200 bg-white py-1 shadow-xl">
                                    {suggestions.map(
                                        (product) => (
                                            <button
                                                key={
                                                    product._id
                                                }
                                                type="button"
                                                onMouseDown={(
                                                    event
                                                ) =>
                                                    event.preventDefault()
                                                }
                                                onClick={() =>
                                                    openProductFromSuggestion(
                                                        product
                                                    )
                                                }
                                                className="
                                                    flex
                                                    w-full
                                                    items-center
                                                    gap-2
                                                    px-3
                                                    py-2
                                                    text-left
                                                    hover:bg-[#498520]/5
                                                "
                                            >
                                                <div className="h-8 w-8 shrink-0 overflow-hidden bg-gray-50">
                                                    {product
                                                        .images?.[0] && (
                                                        <img
                                                            src={`http://localhost:5000${product.images[0]}`}
                                                            alt=""
                                                            className="h-full w-full object-contain"
                                                        />
                                                    )}
                                                </div>

                                                <span className="min-w-0">
                                                    <span className="block truncate text-xs font-medium text-gray-800">
                                                        {
                                                            product.productName
                                                        }
                                                    </span>

                                                    <span className="block truncate text-[11px] text-gray-500">
                                                        {
                                                            product.category
                                                        }
                                                    </span>
                                                </span>
                                            </button>
                                        )
                                    )}
                                </div>
                            )}
                    </form>
                </div>
            </div>

            {/* =====================================================
                MOBILE OVERLAY
            ===================================================== */}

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
            ===================================================== */}

            <aside
                className={`
                    fixed
                    left-0
                    top-0
                    z-[99999]
                    h-dvh
                    w-[280px]
                    max-w-[86vw]
                    bg-white
                    shadow-2xl
                    transition-transform
                    duration-300
                    ease-in-out
                    sm:w-[320px]
                    md:w-[350px]
                    ${
                        mobileMenuOpen
                            ? "translate-x-0"
                            : "-translate-x-full"
                    }
                `}
            >
                {/* SIDEBAR HEADER */}

                <div
                    className="
                        relative
                        flex
                        h-[56px]
                        items-center
                        justify-center
                        border-b
                        border-gray-200
                        px-4
                        sm:h-[60px]
                    "
                >
                    <NavLink
                        to="/"
                        onClick={closeMobileMenu}
                    >
                        <img
                            src={logo}
                            alt="KolyStore Logo"
                            className="
                                h-9
                                w-auto
                                max-w-[160px]
                                object-contain
                                sm:h-10
                                sm:max-w-[180px]
                            "
                        />
                    </NavLink>

                    {/* CLOSE */}

                    <button
                        type="button"
                        onClick={closeMobileMenu}
                        className="
                            absolute
                            right-2
                            top-1/2
                            flex
                            h-8
                            w-8
                            -translate-y-1/2
                            items-center
                            justify-center
                            bg-gray-50
                            sm:right-3
                            sm:h-9
                            sm:w-9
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

                {/* TABS */}

                <div className="flex h-[42px] border-b border-gray-200">
                    {/* PROFILE */}

                    <button
                        type="button"
                        onClick={() =>
                            setSidebarTab("profile")
                        }
                        className={`
                            relative
                            flex-1
                            text-[11px]
                            font-semibold
                            sm:text-xs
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
                                    backgroundColor:
                                        PRIMARY,
                                }}
                            />
                        )}
                    </button>

                    {/* FILTER DATA */}

                    <button
                        type="button"
                        onClick={() =>
                            setSidebarTab("filter")
                        }
                        className={`
                            relative
                            flex-1
                            text-[11px]
                            font-semibold
                            sm:text-xs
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
                                    backgroundColor:
                                        PRIMARY,
                                }}
                            />
                        )}
                    </button>
                </div>

                {/* SIDEBAR BODY */}

                <div className="h-[calc(100dvh-98px)] overflow-y-auto">
                    {/* =================================================
                        PROFILE
                    ================================================== */}

                    {sidebarTab === "profile" && (
                        <div className="px-3 pt-4 sm:px-4">
                            {loading ? (
                                <div
                                    className="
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
                                <div className="space-y-3">
                                    {/* USER CARD */}

                                    <div
                                        className="
                                            border
                                            bg-white
                                            p-4
                                            text-center
                                            shadow-sm
                                            sm:p-5
                                        "
                                        style={{
                                            borderColor:
                                                PRIMARY,
                                        }}
                                    >
                                        {/* PROFILE IMAGE + UPLOAD */}

                                        <div className="mb-3 flex flex-col items-center">
                                            <div
                                                className="
                                                    relative
                                                    flex
                                                    h-[78px]
                                                    w-[78px]
                                                    items-center
                                                    justify-center
                                                    overflow-hidden
                                                    border-2
                                                    bg-white
                                                    sm:h-[86px]
                                                    sm:w-[86px]
                                                "
                                                style={{
                                                    borderColor:
                                                        PRIMARY,
                                                }}
                                            >
                                                {profilePreview ? (
                                                    <img
                                                        src={
                                                            profilePreview
                                                        }
                                                        alt="Profile"
                                                        className="
                                                            h-full
                                                            w-full
                                                            object-cover
                                                        "
                                                    />
                                                ) : (
                                                    <img
                                                        src={logo}
                                                        alt="Profile"
                                                        className="
                                                            h-full
                                                            w-full
                                                            object-contain
                                                            p-2
                                                        "
                                                    />
                                                )}

                                                {/* UPLOAD OVERLAY */}

                                                <label
                                                    htmlFor="profile-photo-upload"
                                                    className="
                                                        absolute
                                                        bottom-0
                                                        right-0
                                                        flex
                                                        h-7
                                                        w-7
                                                        cursor-pointer
                                                        items-center
                                                        justify-center
                                                        bg-[#498520]
                                                        text-white
                                                        shadow-md
                                                        transition
                                                        hover:bg-[#3d701b]
                                                    "
                                                    title="Change profile photo"
                                                >
                                                    {profileUploading ? (
                                                        <svg
                                                            className="h-4 w-4 animate-spin"
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                        >
                                                            <circle
                                                                cx="12"
                                                                cy="12"
                                                                r="9"
                                                                stroke="currentColor"
                                                                strokeWidth="3"
                                                                opacity="0.3"
                                                            />

                                                            <path
                                                                d="M21 12a9 9 0 0 1-9 9"
                                                                stroke="currentColor"
                                                                strokeWidth="3"
                                                                strokeLinecap="round"
                                                            />
                                                        </svg>
                                                    ) : (
                                                        <svg
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="2"
                                                            className="h-4 w-4"
                                                        >
                                                            <path
                                                                d="M12 16V4"
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                            />

                                                            <path
                                                                d="m7 9 5-5 5 5"
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                            />

                                                            <path
                                                                d="M5 20h14"
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                            />
                                                        </svg>
                                                    )}
                                                </label>

                                                <input
                                                    id="profile-photo-upload"
                                                    type="file"
                                                    accept="image/png,image/jpeg,image/jpg,image/webp"
                                                    className="hidden"
                                                    onChange={
                                                        handleProfilePhotoChange
                                                    }
                                                />
                                            </div>

                                            <p className="mt-2 text-[10px] text-gray-400">
                                                Click the upload icon
                                                to change photo
                                            </p>
                                        </div>

                                        {/* USER NAME */}

                                        <p
                                            className="
                                                break-words
                                                text-sm
                                                font-semibold
                                                text-gray-800
                                            "
                                        >
                                            {user.name ||
                                                "KolyStore User"}
                                        </p>

                                        {/* EMAIL */}

                                        <p
                                            className="
                                                mt-1
                                                break-all
                                                text-[11px]
                                                text-gray-500
                                            "
                                        >
                                            {user.email}
                                        </p>

                                        {/* PHONE NUMBER */}
                                        <div className="mt-2 flex items-center justify-center gap-1.5">
                                            <svg
                                                viewBox="0 0 24 24"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="2"
                                                className="h-3.5 w-3.5 shrink-0 text-gray-400"
                                            >
                                                <path
                                                    d="M22 16.92v3a2 2 0 0 1-2.18 2A19.79 19.79 0 0 1 3.08 5.18 2 2 0 0 1 5.06 3h3a2 2 0 0 1 2 1.72c.12.9.33 1.78.62 2.63a2 2 0 0 1-.45 2.11L9 10.73a16 16 0 0 0 4.27 4.27l1.27-1.27a2 2 0 0 1 2.11-.45c.85.29 1.73.5 2.63.62A2 2 0 0 1 21 15.9l1 .02Z"
                                                    strokeLinecap="round"
                                                    strokeLinejoin="round"
                                                />
                                            </svg>

                                            <span className="break-all text-[11px] text-gray-500">
                                                {userPhone || "Phone number not added"}
                                            </span>
                                        </div>
                                    </div>

                                    {/* MY PROFILE */}

                                

                                    {/* LOGOUT */}

                                    <button
                                        type="button"
                                        onClick={
                                            handleLogout
                                        }
                                        className="
                                            flex
                                            min-h-[40px]
                                            w-full
                                            items-center
                                            justify-center
                                            border
                                            border-red-300
                                            px-3
                                            text-xs
                                            font-medium
                                            text-red-500
                                            hover:bg-red-50
                                            sm:min-h-[42px]
                                        "
                                    >
                                        Logout
                                    </button>
                                </div>
                            ) : (
                                <div
                                    className="
                                        border
                                        border-gray-100
                                        bg-gray-50
                                        p-4
                                        sm:p-5
                                    "
                                >
                                    <p
                                        className="
                                            text-base
                                            font-semibold
                                            text-gray-900
                                        "
                                    >
                                        Welcome to KolyStore
                                    </p>

                                    <p
                                        className="
                                            mt-1
                                            text-sm
                                            text-gray-600
                                        "
                                    >
                                        Sign in to view your
                                        profile and orders.
                                    </p>

                                    <NavLink
                                        to="/login"
                                        onClick={
                                            closeMobileMenu
                                        }
                                        className="
                                            mt-4
                                            flex
                                            min-h-[42px]
                                            w-full
                                            items-center
                                            justify-center
                                            border
                                            text-sm
                                            font-medium
                                        "
                                        style={{
                                            borderColor:
                                                PRIMARY,
                                            color: PRIMARY,
                                        }}
                                    >
                                        Login
                                    </NavLink>

                                    <NavLink
                                        to="/signup"
                                        onClick={
                                            closeMobileMenu
                                        }
                                        className="
                                            mt-3
                                            flex
                                            min-h-[42px]
                                            w-full
                                            items-center
                                            justify-center
                                            px-3
                                            text-sm
                                            font-semibold
                                            text-white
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
                            {/* CATEGORIES */}

                            <div className="border-b border-gray-100">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setMobileCategoriesOpen(
                                            (previous) =>
                                                !previous
                                        )
                                    }
                                    className="
                                        flex
                                        min-h-[50px]
                                        w-full
                                        items-center
                                        justify-between
                                        px-4
                                        text-left
                                        text-sm
                                        font-medium
                                        text-gray-800
                                        sm:px-5
                                        sm:min-h-[52px]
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
                                        {categoryLoading ? (
                                            <div
                                                className="
                                                    px-7
                                                    py-3
                                                    text-sm
                                                    text-gray-500
                                                "
                                            >
                                                Loading categories...
                                            </div>
                                        ) : categories.length >
                                          0 ? (
                                            categories.map(
                                                (
                                                    category,
                                                    index
                                                ) => {
                                                    const categoryName =
                                                        String(
                                                            category
                                                        );

                                                    return (
                                                        <NavLink
                                                            key={`${categoryName}-${index}`}
                                                            to={getCategoryPath(
                                                                category
                                                            )}
                                                            onClick={
                                                                closeMobileMenu
                                                            }
                                                            className="
                                                                flex
                                                                min-h-[40px]
                                                                items-center
                                                                justify-between
                                                                px-7
                                                                text-sm
                                                                text-gray-600
                                                                transition
                                                                hover:bg-gray-50
                                                                sm:px-8
                                                            "
                                                        >
                                                            <span className="min-w-0 truncate pr-3">
                                                                {
                                                                    categoryName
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
                                                                    shrink-0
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
                                                    );
                                                }
                                            )
                                        ) : (
                                            <div
                                                className="
                                                    px-7
                                                    py-3
                                                    text-sm
                                                    text-gray-500
                                                "
                                            >
                                                No categories found
                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* PAGES */}

                            <div className="border-b border-gray-100">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setMobilePagesOpen(
                                            (previous) =>
                                                !previous
                                        )
                                    }
                                    className="
                                        flex
                                        min-h-[50px]
                                        w-full
                                        items-center
                                        justify-between
                                        px-4
                                        text-left
                                        text-sm
                                        font-medium
                                        text-gray-800
                                        sm:px-5
                                        sm:min-h-[52px]
                                    "
                                >
                                    <span>Pages</span>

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
                                                        min-h-[40px]
                                                        items-center
                                                        justify-between
                                                        px-7
                                                        text-sm
                                                        text-gray-600
                                                        transition
                                                        hover:bg-gray-50
                                                        sm:px-8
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
                                                            shrink-0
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
                                LANGUAGE
                            ================================================== */}

                            <div className="border-b border-gray-100">
                                <button
                                    type="button"
                                    onClick={() =>
                                        setLanguageOpen(
                                            (previous) => !previous
                                        )
                                    }
                                    className="
                                        flex
                                        min-h-[50px]
                                        w-full
                                        items-center
                                        justify-between
                                        px-4
                                        text-left
                                        text-sm
                                        font-medium
                                        text-gray-800
                                        sm:px-5
                                        sm:min-h-[52px]
                                    "
                                >
                                    <div className="flex items-center gap-3">
                                        <svg
                                            viewBox="0 0 24 24"
                                            fill="none"
                                            stroke="currentColor"
                                            strokeWidth="2"
                                            className="h-5 w-5"
                                            style={{ color: PRIMARY }}
                                        >
                                            <circle cx="12" cy="12" r="9" />
                                            <path d="M3 12h18" />
                                            <path d="M12 3c2.5 2.7 3.5 5.7 3.5 9s-1 6.3-3.5 9" />
                                            <path d="M12 3c-2.5 2.7-3.5 5.7-3.5 9s1 6.3 3.5 9" />
                                        </svg>

                                        <span>Language</span>
                                    </div>

                                    <div className="flex items-center gap-2">
                                        <span
                                            className="text-xs font-medium"
                                            style={{ color: PRIMARY }}
                                        >
                                            {language}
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
                                                    languageOpen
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
                                    </div>
                                </button>

                                {languageOpen && (
                                    <div className="pb-2">
                                        {["English", "German"].map(
                                            (item) => (
                                                <button
                                                    key={item}
                                                    type="button"
                                                    onClick={() => {
                                                        setLanguage(item);
                                                        setLanguageOpen(false);
                                                    }}
                                                    className="
                                                        flex
                                                        min-h-[42px]
                                                        w-full
                                                        items-center
                                                        justify-between
                                                        px-7
                                                        text-sm
                                                        transition
                                                        hover:bg-gray-50
                                                        sm:px-8
                                                    "
                                                    style={
                                                        language === item
                                                            ? {
                                                                  color: PRIMARY,
                                                                  fontWeight: 600,
                                                              }
                                                            : {
                                                                  color: "#4b5563",
                                                              }
                                                    }
                                                >
                                                    <span>{item}</span>

                                                    {language === item && (
                                                        <svg
                                                            viewBox="0 0 24 24"
                                                            fill="none"
                                                            stroke="currentColor"
                                                            strokeWidth="2.5"
                                                            className="h-4 w-4"
                                                        >
                                                            <path
                                                                d="m5 12 4 4L19 6"
                                                                strokeLinecap="round"
                                                                strokeLinejoin="round"
                                                            />
                                                        </svg>
                                                    )}
                                                </button>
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

