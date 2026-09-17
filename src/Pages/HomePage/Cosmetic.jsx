import { useEffect, useState } from "react";

import { getProducts } from "../../services/catalogApi";

import { Link } from "react-router-dom";

import Card from "../../Components/card";

const Cosmetic = () => {
    const [products, setProducts] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    useEffect(() => {
        const getCosmeticProducts = async (forceRefresh = false) => {
            try {
                setLoading(true);

                setError("");

                const response = await getProducts({ force: forceRefresh });

                // Backend থেকে সরাসরি array আসছে
                const allProducts = response;

                console.log("All Products:", allProducts);

                const cosmeticProducts = allProducts.filter(
                    (product) =>
                        product.category?.trim().toLowerCase() ===
                        "cosmetic"
                );

                console.log("Cosmetic Products:", cosmeticProducts);

                setProducts(cosmeticProducts);
            } catch (error) {
                console.error(
                    "Failed to get cosmetic products:",
                    error
                );

                setError("Failed to load products.");
            } finally {
                setLoading(false);
            }
        };

        getCosmeticProducts();
        const handleProductChange = () => {
            getCosmeticProducts(true);
        };
        window.addEventListener("productChanged", handleProductChange);
        const pollInterval = setInterval(() => {
            getCosmeticProducts(true);
        }, 15000);

        return () => {
            window.removeEventListener("productChanged", handleProductChange);
            clearInterval(pollInterval);
        };
    }, []);

    // ================= SKELETON CARD =================

    const SkeletonCard = () => {
        return (
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                {/* Image Skeleton */}
                <div className="h-[180px] w-full animate-pulse bg-gray-200 sm:h-[190px]" />

                {/* Content Skeleton */}
                <div className="space-y-3 p-3">
                    {/* Product Name */}
                    <div className="h-4 w-[85%] animate-pulse rounded bg-gray-200" />

                    <div className="h-4 w-[65%] animate-pulse rounded bg-gray-200" />

                    {/* Rating */}
                    <div className="flex items-center gap-2">
                        <div className="h-3 w-16 animate-pulse rounded bg-gray-200" />

                        <div className="h-3 w-8 animate-pulse rounded bg-gray-200" />
                    </div>

                    {/* Price */}
                    <div className="h-5 w-20 animate-pulse rounded bg-gray-200" />

                    {/* Button */}
                    <div className="h-9 w-full animate-pulse rounded-lg bg-gray-200" />
                </div>
            </div>
        );
    };

    // ================= LOADING =================

    if (loading) {
        return (
            <section className="px-4 py-8">
                <div className="mx-auto max-w-7xl">
                    {/* Heading Skeleton */}
                    <div className="mb-6 flex items-end justify-between gap-4">
                        <div className="space-y-2">
                            <div className="h-8 w-24 animate-pulse rounded bg-gray-200" />

                            <div className="h-4 w-72 max-w-full animate-pulse rounded bg-gray-200" />
                        </div>

                        <div className="h-4 w-20 animate-pulse rounded bg-gray-200" />
                    </div>

                    {/* Product Skeleton */}
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <SkeletonCard key={index} />
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    // ================= ERROR =================

    if (error) {
        return (
            <section className="px-4 py-8">
                <div className="mx-auto flex max-w-7xl justify-center">
                    <p className="text-red-500">
                        {error}
                    </p>
                </div>
            </section>
        );
    }

    // ================= NO PRODUCT =================

    if (products.length === 0) {
        return null;
    }

    // ================= MAIN UI =================

    return (
        <section className="px-4 py-8">
            <div className="mx-auto max-w-7xl">

                {/* ================= TOP HEADING ================= */}

                <div className="mb-6 flex items-end justify-between gap-4">

                    {/* LEFT */}

                    <div>
                        <h2 className="text-2xl font-bold text-gray-800 sm:text-3xl">
                            Cosmetic
                        </h2>

                        <p className="mt-1 text-sm text-gray-500">
                            Quality beauty and personal care products for your everyday routine.
                        </p>
                    </div>

                    {/* RIGHT */}

                    <Link
                        to="/all-products"
                        className="shrink-0 text-sm font-semibold text-[#498520] transition-colors duration-200 hover:text-[#3d701b]"
                    >
                        View All →
                    </Link>
                </div>

                {/* ================= PRODUCTS ================= */}

                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                    {products.slice(0, 6).map((product) => (
                        <Card
                            key={product._id || product.productId}
                            product={product}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Cosmetic;
