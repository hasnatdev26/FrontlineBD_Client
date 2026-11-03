import { useEffect, useState } from "react";
import { getProducts } from "../../../services/catalogApi";
import { Link } from "react-router-dom";
import Card from "../../../Components/card";

const SeedSProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    const getSeedProducts = async (forceRefresh = false) => {
        try {
            const response = await getProducts({
                force: forceRefresh,
            });

            const allProducts = response;

            const seedProducts = allProducts.filter(
                (product) =>
                    product.category?.trim().toLowerCase() === "seeds"
            );

            const shuffledProducts = [...seedProducts].sort(
                () => Math.random() - 0.5
            );

            setProducts(shuffledProducts);
        } catch (error) {
            console.error("Failed to get seed products:", error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getSeedProducts();

        const handleProductChange = () => {
            getSeedProducts(true);
        };

        const pollInterval = setInterval(() => {
            getSeedProducts(true);
        }, 15000);

        window.addEventListener("productChanged", handleProductChange);

        return () => {
            clearInterval(pollInterval);
            window.removeEventListener(
                "productChanged",
                handleProductChange
            );
        };
    }, []);

    // ================= SKELETON CARD =================
    const SkeletonCard = () => {
        return (
            <div className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
                <div className="h-[180px] w-full animate-pulse bg-gray-200 sm:h-[190px]" />
                <div className="space-y-3 p-3">
                    <div className="h-4 w-[85%] animate-pulse rounded bg-gray-200" />
                    <div className="h-4 w-[65%] animate-pulse rounded bg-gray-200" />
                    <div className="flex items-center gap-2">
                        <div className="h-3 w-16 animate-pulse rounded bg-gray-200" />
                        <div className="h-3 w-8 animate-pulse rounded bg-gray-200" />
                    </div>
                    <div className="h-5 w-20 animate-pulse rounded bg-gray-200" />
                    <div className="h-9 w-full animate-pulse rounded-lg bg-gray-200" />
                </div>
            </div>
        );
    };

    // ================= LOADING =================
    if (loading && products.length === 0) {
        return (
            <section className="px-4 py-8">
                <div className="mx-auto max-w-7xl">
                    <div className="mb-6 flex items-end justify-between gap-4">
                        <div className="space-y-2">
                            <div className="h-8 w-24 animate-pulse rounded bg-gray-200" />
                            <div className="h-4 w-72 max-w-full animate-pulse rounded bg-gray-200" />
                        </div>
                        <div className="h-4 w-20 animate-pulse rounded bg-gray-200" />
                    </div>
                    <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <SkeletonCard key={index} />
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    // ================= NO PRODUCT =================
    if (products.length === 0) {
        return null;
    }

    return (
        <section className="px-4 py-8">
            <div className="mx-auto max-w-7xl">
                <div className="mb-6 flex items-end justify-between gap-4">
                    <div>
                        <h2 className="text-2xl font-bold text-gray-800 sm:text-3xl">
                            Seeds
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Fresh picks — quality seeds to grow something beautiful.
                        </p>
                    </div>
                    <Link
                        to="/all-products"
                        className="shrink-0 text-sm font-semibold text-[#2563EB] transition-colors duration-200 hover:text-[#1D4ED8]"
                    >
                        View All →
                    </Link>
                </div>
                <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6">
                    {products.map((product) => (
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

export default SeedSProducts;