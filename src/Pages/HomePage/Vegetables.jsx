import { useEffect, useState } from "react";
import { getProducts } from "../../services/catalogApi";
import { Link } from "react-router-dom";
import Card from "../../Components/card";

const Vegetables = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getVegetableProducts = async (forceRefresh = false) => {
            try {
                const allProducts = await getProducts({ force: forceRefresh });

                const vegetableProducts = allProducts.filter(
                    (product) => product.category === "Vegetables"
                );

                setProducts(vegetableProducts);
            } catch (error) {
                console.error(
                    "Failed to get vegetable products:",
                    error
                );
            } finally {
                setLoading(false);
            }
        };

        getVegetableProducts();
        const handleProductChange = () => {
            getVegetableProducts(true);
        };
        window.addEventListener("productChanged", handleProductChange);
        const pollInterval = setInterval(() => {
            getVegetableProducts(true);
        }, 15000);

        return () => {
            window.removeEventListener("productChanged", handleProductChange);
            clearInterval(pollInterval);
        };
    }, []);

    // ================= SKELETON CARD =================
    const SkeletonCard = () => {
        return (
            <div className="overflow-hidden rounded-lg border border-gray-200 bg-white p-3 shadow-sm">
                <div className="h-[195px] w-full animate-pulse rounded bg-gray-200" />
                <div className="mt-3 space-y-3">
                    <div className="h-4 w-[90%] animate-pulse rounded bg-gray-200" />
                    <div className="h-4 w-[65%] animate-pulse rounded bg-gray-200" />
                    <div className="flex items-center justify-between">
                        <div className="h-5 w-16 animate-pulse rounded bg-gray-200" />
                        <div className="h-8 w-8 animate-pulse rounded-full bg-gray-200" />
                    </div>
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
                            <div className="h-8 w-32 animate-pulse rounded bg-gray-200" />
                            <div className="h-4 w-80 max-w-full animate-pulse rounded bg-gray-200" />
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
                            Vegetables
                        </h2>
                        <p className="mt-1 text-sm text-gray-500">
                            Fresh and healthy vegetables for your everyday needs.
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
                    {products.slice(0, 6).map((product) => (
                        <Card
                            key={product._id}
                            product={product}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Vegetables;
