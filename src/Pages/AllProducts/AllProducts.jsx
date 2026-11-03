
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { FaLeaf, FaHome, FaShoppingBag } from "react-icons/fa";

import Card from "../../Components/card";
import { getProducts } from "../../services/catalogApi";

const AllProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        const loadProducts = async (forceRefresh = false) => {
            try {
                setLoading(true);
                setError("");

                const allProducts = await getProducts({ force: forceRefresh });

                if (active) {
                    setProducts(
                        Array.isArray(allProducts)
                            ? allProducts
                            : []
                    );
                }
            } catch (requestError) {
                console.error("All products error:", requestError);

                if (active) {
                    setError(
                        "Could not load products. Please try again."
                    );
                }
            } finally {
                if (active) {
                    setLoading(false);
                }
            }
        };

        loadProducts();
        const handleProductChange = () => {
            loadProducts(true);
        };
        window.addEventListener("productChanged", handleProductChange);
        const pollInterval = setInterval(() => {
            loadProducts(true);
        }, 15000);

        return () => {
            active = false;
            window.removeEventListener("productChanged", handleProductChange);
            clearInterval(pollInterval);
        };
    }, []);

    // প্রতি 10 সেকেন্ডে product position/order change হবে
    useEffect(() => {
        if (products.length <= 1) return;

        const interval = setInterval(() => {
            setProducts((currentProducts) => {
                if (currentProducts.length <= 1) {
                    return currentProducts;
                }

                const newProducts = [...currentProducts];

                // প্রথম product শেষে যাবে
                const firstProduct = newProducts.shift();

                if (firstProduct) {
                    newProducts.push(firstProduct);
                }

                return newProducts;
            });
        }, 10000);

        return () => clearInterval(interval);
    }, [products.length]);

    // ================= PRODUCT SKELETON =================
    const ProductSkeleton = () => (
        <div className="w-full overflow-hidden border border-gray-200 bg-white">
            <div className="aspect-square w-full animate-pulse bg-gray-200" />

            <div className="space-y-3 p-3 sm:p-4">
                <div className="h-3 w-16 animate-pulse bg-gray-200" />

                <div className="space-y-2">
                    <div className="h-4 w-full animate-pulse bg-gray-200" />
                    <div className="h-4 w-3/4 animate-pulse bg-gray-200" />
                </div>

                <div className="h-5 w-20 animate-pulse bg-gray-200" />

                <div className="h-9 w-full animate-pulse bg-gray-200" />
            </div>
        </div>
    );

    return (
        <main className="min-h-screen w-full bg-gray-50 px-3 py-6 sm:px-4 sm:py-8 md:px-6 lg:px-8">
            <div className="mx-auto w-full max-w-7xl">

                {/* ================= LOADING ================= */}
                {loading ? (
                    <div className="grid w-full grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-6 md:grid-cols-4 lg:grid-cols-5 lg:gap-x-5 lg:gap-y-7 xl:grid-cols-6">
                        {Array.from({ length: 12 }).map((_, index) => (
                            <ProductSkeleton key={index} />
                        ))}
                    </div>

                ) : error ? (

                    /* ================= ERROR ================= */
                    <div className="flex min-h-[500px] items-center justify-center">
                        <div className="w-full max-w-md border border-red-100 bg-white p-8 text-center shadow-sm">

                            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-red-50 text-red-500">
                                <FaShoppingBag className="text-2xl" />
                            </div>

                            <h2 className="text-lg font-semibold text-gray-900">
                                Something went wrong
                            </h2>

                            <p className="mt-2 text-sm leading-6 text-gray-500">
                                {error}
                            </p>

                            <button
                                onClick={() => window.location.reload()}
                                className="mt-6 inline-flex items-center justify-center bg-[#2563EB] px-6 py-2.5 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#1D4ED8]"
                            >
                                Try Again
                            </button>
                        </div>
                    </div>

                ) : products.length === 0 ? (

                    /* ================= EMPTY STATE ================= */
                  

<div className="flex min-h-screen w-full items-center justify-center bg-gray-50 px-4">
    <div className="w-full max-w-lg bg-white p-6 text-center shadow-sm sm:p-10">
        <div className="mx-auto mb-6 flex h-24 w-24 items-center justify-center rounded-full bg-[#2563EB]/10">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-sm">
                <FaLeaf className="text-3xl text-[#2563EB]" />
            </div>
        </div>

        <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
            Products Coming Soon
        </h1>

        <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-gray-500 sm:text-base">
            We’re currently preparing some amazing products for you.
            Please check back soon and discover something you’ll love.
        </p>

        <div className="mx-auto mt-6 flex items-center justify-center gap-2">
            <span className="h-1 w-8 rounded-full bg-[#2563EB]" />
            <span className="h-1 w-2 rounded-full bg-[#2563EB]/40" />
            <span className="h-1 w-2 rounded-full bg-[#2563EB]/20" />
        </div>

        <Link
            to="/"
            className="mt-8 inline-flex items-center gap-2 bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#1D4ED8] hover:shadow-md"
        >
            <FaHome />
            Back to Home
        </Link>
    </div>
</div>





                ) : (

                    /* ================= PRODUCT CARDS ================= */
                    <div className="grid w-full grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-6 md:grid-cols-4 lg:grid-cols-5 lg:gap-x-5 lg:gap-y-7 xl:grid-cols-6">
                        {products.map((product) => (
                            <div
                                key={product._id}
                                className="transition-all duration-700"
                            >
                                <Card product={product} />
                            </div>
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
};

export default AllProducts;
