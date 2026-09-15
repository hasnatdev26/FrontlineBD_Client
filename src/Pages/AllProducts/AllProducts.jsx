import { useEffect, useState } from "react";
import axios from "axios";
import Card from "../../Components/card";

const API = "https://api.kolystore.com";

const AllProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {
        let active = true;

        const loadProducts = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await axios.get(`${API}/products`);

                const allProducts =
                    response.data?.products ||
                    response.data ||
                    [];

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

        return () => {
            active = false;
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

                newProducts.push(firstProduct);

                return newProducts;
            });
        }, 10000);

        return () => clearInterval(interval);
    }, [products.length]);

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

                {/* Loading */}
                {loading ? (
                    <div className="grid w-full grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-6 md:grid-cols-4 lg:grid-cols-5 lg:gap-x-5 lg:gap-y-7 xl:grid-cols-6">
                        {Array.from({ length: 12 }).map((_, index) => (
                            <ProductSkeleton key={index} />
                        ))}
                    </div>
                ) : error ? (
                    /* Error */
                    <div className="flex min-h-[400px] items-center justify-center">
                        <div className="w-full max-w-xl border border-red-100 bg-red-50 p-5 text-center text-sm text-red-600">
                            {error}
                        </div>
                    </div>
                ) : products.length === 0 ? (
                    /* Empty State */
                    <div className="flex min-h-[400px] items-center justify-center text-center">
                        <div className="px-4">
                            <h2 className="text-lg font-semibold text-gray-900">
                                No products found
                            </h2>

                            <p className="mt-2 text-sm text-gray-500">
                                There are no products available yet.
                            </p>
                        </div>
                    </div>
                ) : (
                    /* Product Cards */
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