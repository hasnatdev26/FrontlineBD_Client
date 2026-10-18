
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { getProducts } from "../services/catalogApi";

import seeds from "../assets/Category Images/seeds-49kb.jpg";
import plants from "../assets/Category Images/plants-49kb.jpg";
import vegetables from "../assets/Category Images/Vegetables-48kb.jpg";
import toys from "../assets/Category Images/toys-47kb.jpg";
import clothes from "../assets/Category Images/clothes-48kb.jpg";
import cosmetic from "../assets/Category Images/cosmetic-42kb.jpg";

const DEFAULT_CATEGORIES = [
    "Seeds",
    "Plants",
    "Vegetables",
    "Toys",
    "Clothes",
    "Cosmetic",
];

const API_BASE =
    typeof window !== "undefined" && window.location.hostname === "localhost"
        ? "https://api.kolystore.com"
        : (import.meta.env.VITE_API_URL || "https://api.kolystore.com");

const getCachedCategories = () => {
    try {
        const stored = localStorage.getItem("catalog_categories_cache");
        return stored ? JSON.parse(stored) : DEFAULT_CATEGORIES;
    } catch {
        return DEFAULT_CATEGORIES;
    }
};

const getCachedProducts = () => {
    try {
        const stored = localStorage.getItem("catalog_products_cache");
        return stored ? JSON.parse(stored) : [];
    } catch {
        return [];
    }
};

const getCachedCounts = () => {
    try {
        const stored = localStorage.getItem("category_counts_cache");
        if (stored) return JSON.parse(stored);
        const prods = getCachedProducts();
        if (prods.length > 0) {
            const map = {};
            prods.forEach((p) => {
                if (p?.category) {
                    const key = p.category.trim().toLowerCase();
                    map[key] = (map[key] || 0) + 1;
                }
            });
            return map;
        }
        return null;
    } catch {
        return null;
    }
};

const Category = () => {
    const [categories, setCategories] = useState(getCachedCategories);
    const [products, setProducts] = useState(getCachedProducts);
    const [countsMap, setCountsMap] = useState(getCachedCounts);
    const [loading, setLoading] = useState(false);

    const categoryImages = {
        Seeds: seeds,
        Plants: plants,
        Vegetables: vegetables,
        Toys: toys,
        Clothes: clothes,
        Cosmetic: cosmetic,
    };

    const updateCountsCache = (productList) => {
        if (!Array.isArray(productList)) return;
        const map = {};
        productList.forEach((product) => {
            if (product?.category) {
                const key = product.category.trim().toLowerCase();
                map[key] = (map[key] || 0) + 1;
            }
        });
        setCountsMap(map);
        try {
            localStorage.setItem("category_counts_cache", JSON.stringify(map));
        } catch {
            // ignore
        }
    };

    useEffect(() => {
        let active = true;

        const loadData = async (forceRefresh = false) => {
            try {
                // 1. Fetch categories in parallel without blocking product counts
                axios
                    .get(`${API_BASE}/categories`)
                    .then((res) => {
                        if (active && res?.data?.categories?.length > 0) {
                            setCategories(res.data.categories);
                            try {
                                localStorage.setItem(
                                    "catalog_categories_cache",
                                    JSON.stringify(res.data.categories)
                                );
                            } catch {}
                        }
                    })
                    .catch(() => null);

                // 2. Load products (shares cache with other homepage sections)
                const allProducts = await getProducts({ force: forceRefresh });

                if (active && Array.isArray(allProducts)) {
                    setProducts(allProducts);
                    updateCountsCache(allProducts);
                }
            } catch (error) {
                console.error("CATEGORY ERROR:", error);
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        loadData();

        // Listen for product changes across app (admin add/edit/delete)
        const handleProductChange = () => {
            loadData(true);
        };

        window.addEventListener("productChanged", handleProductChange);

        return () => {
            active = false;
            window.removeEventListener("productChanged", handleProductChange);
        };
    }, []);

    const getCategoryCount = (categoryName) => {
        if (!categoryName) return 0;
        const normalized = categoryName.trim().toLowerCase();

        if (products.length > 0) {
            return products.filter(
                (product) =>
                    product.category?.trim().toLowerCase() === normalized
            ).length;
        }

        if (countsMap && countsMap[normalized] !== undefined) {
            return countsMap[normalized];
        }

        return 0;
    };

    const skeletonCategories = Array.from({ length: 6 });

    // Duplicate categories for infinite marquee
    const marqueeCategories = [...categories, ...categories];

    return (
<section className="w-full px-3 py-4 sm:px-4 md:px-6 lg:px-8">
                <div className="mx-auto w-full max-w-7xl">

                {/* ================= HEADER ================= */}
                <div
                    className="
                        mb-5
                        flex
                        items-end
                        justify-between
                        gap-4
                        sm:mb-6
                    "
                >
                    <div>
                        <h2
                            className="
                                text-xl
                                font-bold
                                text-black
                                sm:text-2xl
                            "
                        >
                            Popular Categories
                        </h2>

                        <p
                            className="
                                mt-1
                                text-xs
                                text-gray-500
                                sm:text-sm
                            "
                        >
                            Find your perfect product in just one click.
                        </p>
                    </div>

                    {/* ================= VIEW ALL ================= */}
                    <Link
                        to="/all-products"
                        className="
                            shrink-0
                            text-xs
                            font-medium
                            text-[#498520]
                            transition-colors
                            duration-300
                            hover:text-[#3d701b]
                            sm:text-sm
                        "
                    >
                        View All
                    </Link>
                </div>

                {/* ================= LOADING ================= */}
                {loading ? (
                    <div
                        className="
                            flex
                            gap-3
                            overflow-hidden
                            sm:gap-4
                        "
                    >
                        {skeletonCategories.map((_, index) => (
                            <div
                                key={index}
                                className="
                                    h-[185px]
                                    w-[160px]
                                    shrink-0
                                    animate-pulse
                                    border
                                    border-gray-200
                                    bg-white
                                    px-3
                                    py-3
                                    sm:h-[192px]
                                    sm:w-[195px]
                                    sm:px-4
                                    sm:py-4
                                "
                            >
                                {/* Image Skeleton */}
                                <div
                                    className="
                                        flex
                                        h-[110px]
                                        items-center
                                        justify-center
                                        sm:h-[115px]
                                    "
                                >
                                    <div
                                        className="
                                            h-[90px]
                                            w-[120px]
                                            bg-gray-200
                                            sm:h-[100px]
                                            sm:w-[140px]
                                        "
                                    />
                                </div>

                                {/* Name Skeleton */}
                                <div
                                    className="
                                        mx-auto
                                        mt-2
                                        h-4
                                        w-24
                                        bg-gray-200
                                        sm:w-28
                                    "
                                />

                                {/* Count Skeleton */}
                                <div
                                    className="
                                        mx-auto
                                        mt-2
                                        h-3
                                        w-14
                                        bg-gray-200
                                        sm:w-16
                                    "
                                />
                            </div>
                        ))}
                    </div>
                ) : categories.length > 0 ? (
                    /* ================= MARQUEE ================= */
                    <div className="relative w-full overflow-hidden">
                        <div
                            className="
                                category-marquee
                                flex
                                w-max
                                gap-3
                                sm:gap-4
                            "
                        >
                            {marqueeCategories.map(
                                (category, index) => {
                                    const image =
                                        categoryImages[category];

                                    const count =
                                        getCategoryCount(category);

                                    return (
                                        <Link
                                            to={`/category/${encodeURIComponent(
                                                category
                                            )}`}
                                            key={`${category}-${index}`}
                                            className="
                                                group
                                                h-[185px]
                                                w-[160px]
                                                shrink-0
                                                border
                                                border-[#498520]
                                                bg-white
                                                px-3
                                                py-3
                                                text-center
                                                shadow-sm
                                                transition-all
                                                duration-300
                                                hover:shadow-lg
                                                sm:h-[192px]
                                                sm:w-[195px]
                                                sm:px-4
                                                sm:py-4
                                            "
                                        >
                                            {/* Image */}
                                            <div
                                                className="
                                                    flex
                                                    h-[110px]
                                                    items-center
                                                    justify-center
                                                    sm:h-[115px]
                                                "
                                            >
                                                {image && (
                                                    <img
                                                        src={image}
                                                        alt={category}
                                                        className="
                                                            h-[90px]
                                                            w-[120px]
                                                            object-contain
                                                            transition-transform
                                                            duration-300
                                                            group-hover:scale-105
                                                            sm:h-[100px]
                                                            sm:w-[140px]
                                                        "
                                                    />
                                                )}
                                            </div>

                                            {/* Category Name */}
                                            <h3
                                                className="
                                                    mt-2
                                                    truncate
                                                    text-xs
                                                    font-semibold
                                                    text-black
                                                    sm:mt-1
                                                    sm:text-sm
                                                "
                                            >
                                                {category}
                                            </h3>

                                            {/* Product Count */}
                                            <p
                                                className="
                                                    mt-1
                                                    text-[11px]
                                                    text-[#498520]
                                                    sm:text-xs
                                                "
                                            >
                                                {products.length === 0 && !countsMap ? (
                                                    <span className="inline-block h-3.5 w-12 animate-pulse rounded bg-gray-200 align-middle" />
                                                ) : (
                                                    <>
                                                        {count}{" "}
                                                        {count === 1
                                                            ? "Item"
                                                            : "Items"}
                                                    </>
                                                )}
                                            </p>
                                        </Link>
                                    );
                                }
                            )}
                        </div>
                    </div>
                ) : (
                    /* ================= EMPTY ================= */
                    <p className="py-10 text-center text-sm text-gray-500">
                        No categories found.
                    </p>
                )}
            </div>

            {/* ================= MARQUEE ANIMATION ================= */}
            <style>{`
                .category-marquee {
                    animation: categoryScroll 25s linear infinite;
                }

                .category-marquee:hover {
                    animation-play-state: paused;
                }

                @keyframes categoryScroll {
                    from {
                        transform: translateX(0);
                    }

                    to {
                        transform: translateX(calc(-50% - 6px));
                    }
                }
            `}</style>
        </section>
    );
};

export default Category;
