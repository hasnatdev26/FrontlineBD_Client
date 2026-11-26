import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";

import Card from "../../Components/card";
import { API_BASE, getProducts } from "../../services/catalogApi";

const PRODUCTS_PER_SECTION = 6;

const resolveBannerUrl = (value) => {
    if (!value) return "";

    if (
        value.startsWith("http://") ||
        value.startsWith("https://") ||
        value.startsWith("data:")
    ) {
        return value;
    }

    return `${API_BASE}${value}`;
};

// ================= SKELETON =================

const SectionSkeleton = ({ first = false }) => (
    <section className={first ? "px-4" : "px-4 pt-8"}>
        <div className="mx-auto max-w-7xl">
            <div className="mb-6 flex items-end justify-between gap-4">
                <div className="space-y-2">
                    <div className="h-8 w-32 animate-pulse bg-gray-200" />
                    <div className="h-4 w-72 max-w-full animate-pulse bg-gray-200" />
                </div>

                <div className="h-4 w-20 animate-pulse bg-gray-200" />
            </div>

            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                {Array.from({ length: PRODUCTS_PER_SECTION }).map((_, index) => (
                    <div
                        key={index}
                        className="overflow-hidden rounded-lg border border-gray-200 bg-white p-3"
                    >
                        <div className="h-[195px] w-full animate-pulse bg-gray-200" />

                        <div className="mt-3 space-y-3">
                            <div className="h-4 w-[90%] animate-pulse bg-gray-200" />
                            <div className="h-4 w-[65%] animate-pulse bg-gray-200" />
                            <div className="flex items-center justify-between">
                                <div className="h-5 w-16 animate-pulse bg-gray-200" />
                                <div className="h-8 w-8 animate-pulse rounded-full bg-gray-200" />
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    </section>
);

// ================= CATEGORY SECTIONS =================

const BannerImage = ({ sectionName, src }) => {
    const [loaded, setLoaded] = useState(false);

    return (
        <Link
            to={`/category/${encodeURIComponent(sectionName)}`}
            className="group mb-8 block overflow-hidden rounded-lg shadow-sm"
        >
            <img
                src={src}
                alt={`${sectionName} banner`}
                loading="eager"
                decoding="async"
                onLoad={() => setLoaded(true)}
                className={`
                    aspect-[3/1]
                    w-full
                    object-cover
                    object-center
                    transition-transform
                    duration-500
                    group-hover:scale-[1.02]
                    ${loaded ? "" : "animate-pulse bg-gray-200"}
                `}
            />
        </Link>
    );
};

const CategorySections = () => {
    const [categories, setCategories] = useState([]);
    const [products, setProducts] = useState([]);
    const [categoryBanners, setCategoryBanners] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        let active = true;

        let channel = null;

        let bannerKey = "";

        const loadBanners = async () => {
            try {
                const response = await axios
                    .get(`${API_BASE}/banners`)
                    .catch(() => null);

                if (!active || !response) return;

                const list = Array.isArray(response.data?.categories)
                    ? response.data.categories
                    : [];

                const key = JSON.stringify(list);

                if (key === bannerKey) return;

                bannerKey = key;

                setCategoryBanners(list);
            } catch (error) {
                console.error("Category banners error:", error);
            }
        };

        const loadData = async (forceRefresh = false) => {
            try {
                const [categoryResponse, allProducts] = await Promise.all([
                    axios.get(`${API_BASE}/categories`).catch(() => null),
                    getProducts({ force: forceRefresh }),
                ]);

                if (!active) return;

                setCategories(
                    Array.isArray(categoryResponse?.data?.categories)
                        ? categoryResponse.data.categories
                        : []
                );

                setProducts(
                    Array.isArray(allProducts) ? allProducts : []
                );
            } catch (error) {
                console.error("Category sections error:", error);
            } finally {
                if (active) setLoading(false);
            }
        };

        loadData(true);

        loadBanners();

        const bannerInterval = setInterval(loadBanners, 10000);

        const handleProductChange = () => {
            loadData(true);
        };

        const handleProductRefresh = () => {
            if (document.visibilityState === "visible") {
                loadData(true);
            }
        };

        const handleBannerChange = () => {
            loadBanners();
        };

        window.addEventListener("productChanged", handleProductChange);
        window.addEventListener("focus", handleProductRefresh);
        document.addEventListener("visibilitychange", handleProductRefresh);
        window.addEventListener("bannersChanged", handleBannerChange);

        if (typeof BroadcastChannel !== "undefined") {
            channel = new BroadcastChannel("kolystore-banners");

            channel.onmessage = (event) => {
                if (event.data?.type === "bannersChanged") {
                    loadBanners();
                }
            };
        }

        return () => {
            active = false;
            clearInterval(bannerInterval);
            window.removeEventListener(
                "productChanged",
                handleProductChange
            );
            window.removeEventListener("focus", handleProductRefresh);
            document.removeEventListener(
                "visibilitychange",
                handleProductRefresh
            );
            window.removeEventListener(
                "bannersChanged",
                handleBannerChange
            );

            if (channel) channel.close();
        };
    }, []);

    const bannerMap = useMemo(() => {
        const map = new Map();

        categoryBanners.forEach((banner) => {
            const key = String(
                banner?.categoryKey || banner?.category || ""
            )
                .trim()
                .toLowerCase();

            if (key) {
                map.set(key, banner);
            }
        });

        return map;
    }, [categoryBanners]);

    // Group products by category and keep the store's category order first;
    // any extra categories created later still get their own section.
    const sections = useMemo(() => {
        const grouped = new Map();

        products.forEach((product) => {
            const name = String(product?.category || "").trim();

            if (!name) return;

            const key = name.toLowerCase();

            if (!grouped.has(key)) {
                grouped.set(key, { name, products: [] });
            }

            grouped.get(key).products.push(product);
        });

        const ordered = [];
        const seen = new Set();

        categories.forEach((category) => {
            const name = String(category || "").trim();
            const key = name.toLowerCase();

            if (!key || seen.has(key)) return;

            const entry = grouped.get(key);

            if (entry && entry.products.length > 0) {
                ordered.push(entry);
                seen.add(key);
            }
        });

        Array.from(grouped.entries())
            .sort((a, b) => a[1].name.localeCompare(b[1].name))
            .forEach(([key, entry]) => {
                if (!seen.has(key)) {
                    ordered.push(entry);
                }
            });

        return ordered;
    }, [categories, products]);

    if (loading) {
        return (
            <>
                <SectionSkeleton first />
                <SectionSkeleton />
            </>
        );
    }

    if (sections.length === 0) {
        return null;
    }

    return (
        <>
            {sections.map((section) => {
                const visibleProducts = section.products.slice(
                    0,
                    PRODUCTS_PER_SECTION
                );
                const banner = bannerMap.get(
                    section.name.trim().toLowerCase()
                );

                return (
                    <section
                        key={section.name}
                        className={
                            section.name.toLowerCase() === "laptop"
                                ? "px-4"
                                : "px-4 pt-8"
                        }
                    >
                        <div className="mx-auto max-w-7xl">
                            {banner?.image && (
                                <BannerImage
                                    sectionName={section.name}
                                    src={resolveBannerUrl(banner.image)}
                                />
                            )}

                            <div className="mb-6 flex items-end justify-between gap-4">
                                <div>
                                    <h2 className="text-2xl font-bold text-gray-800 sm:text-3xl">
                                        {section.name}
                                    </h2>

                                    <p className="mt-1 text-sm text-gray-500">
                                        Explore our latest{" "}
                                        {section.name.toLowerCase()}{" "}
                                        products.
                                    </p>
                                </div>

                                <Link
                                    to={`/category/${encodeURIComponent(
                                        section.name
                                    )}`}
                                    className="shrink-0 text-sm font-semibold text-[#2563EB] transition-colors duration-200 hover:text-[#1D4ED8]"
                                >
                                    View All →
                                </Link>
                            </div>

                            <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                                {visibleProducts.map((product) => (
                                    <Card
                                        key={product._id || product.productId}
                                        product={product}
                                    />
                                ))}
                            </div>
                        </div>
                    </section>
                );
            })}
        </>
    );
};

export default CategorySections;
