
import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import { useSearchParams } from "react-router-dom";

import Card from "../../Components/card";

const API = "https://api.kolystore.com";

const SearchResults = () => {
    const [searchParams] = useSearchParams();

    const query = searchParams.get("q")?.trim() || "";

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    /* =========================================================
       LOAD PRODUCTS
    ========================================================= */

    useEffect(() => {
        let active = true;

        const loadProducts = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await axios.get(
                    `${API}/products`
                );

                if (active) {
                    setProducts(
                        response.data?.products || []
                    );
                }
            } catch (requestError) {
                console.error(
                    "Search products error:",
                    requestError
                );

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

    /* =========================================================
       FILTER SEARCH RESULTS
    ========================================================= */

    const results = useMemo(() => {
        const keyword = query.toLowerCase();

        if (!keyword) {
            return [];
        }

        return products.filter((product) => {
            const searchableFields = [
                product.productName,
                product.category,
                product.description,
                product.productId,
                product.sku,
            ];

            return searchableFields.some((value) =>
                String(value || "")
                    .toLowerCase()
                    .includes(keyword)
            );
        });
    }, [products, query]);

    return (
        <main className="min-h-screen w-full bg-gray-50">

            {/* =====================================================
                ERROR
            ===================================================== */}

            {error ? (
                <div className="flex min-h-screen w-full items-center justify-center px-4 text-center">
                    <p className="text-sm text-red-600 sm:text-base">
                        {error}
                    </p>
                </div>
            ) : loading ? (

                /* =================================================
                   LOADING
                ================================================== */

                <div
                    className="
                        mx-auto
                        w-full
                        max-w-7xl
                        px-3
                        py-6
                        sm:px-4
                        sm:py-8
                        md:px-6
                        lg:px-8
                    "
                >
                    <div
                        className="
                            grid
                            grid-cols-2
                            gap-3
                            sm:grid-cols-3
                            sm:gap-4
                            md:grid-cols-4
                            lg:grid-cols-5
                            xl:grid-cols-6
                        "
                    >
                        {Array.from({
                            length: 12,
                        }).map((_, index) => (
                            <div
                                key={index}
                                className="
                                    min-h-[250px]
                                    animate-pulse
                                    border
                                    border-gray-200
                                    bg-white
                                    sm:min-h-[275px]
                                    lg:min-h-[285px]
                                "
                            />
                        ))}
                    </div>
                </div>

            ) : results.length > 0 ? (

                /* =================================================
                   PRODUCT CARDS
                ================================================== */

                <div
                    className="
                        mx-auto
                        w-full
                        max-w-7xl
                        px-3
                        py-6
                        sm:px-4
                        sm:py-8
                        md:px-6
                        lg:px-8
                    "
                >
                    <div
                        className="
                            grid
                            grid-cols-2
                            gap-x-3
                            gap-y-5
                            sm:grid-cols-3
                            sm:gap-x-4
                            sm:gap-y-6
                            md:grid-cols-4
                            lg:grid-cols-5
                            xl:grid-cols-6
                        "
                    >
                        {results.map((product) => (
                            <Card
                                key={
                                    product._id ||
                                    product.productId ||
                                    product.sku
                                }
                                product={product}
                            />
                        ))}
                    </div>
                </div>

            ) : (

                /* =================================================
                   NO PRODUCTS
                   EXACT CENTER OF SCREEN
                ================================================== */

                <div
                    className="
                        flex
                        min-h-screen
                        w-full
                        items-center
                        justify-center
                        px-4
                        text-center
                    "
                >
                    <div className="w-full max-w-md">

                        {/* SEARCH ICON */}

                        <div
                            className="
                                mx-auto
                                mb-5
                                flex
                                h-16
                                w-16
                                items-center
                                justify-center
                                rounded-full
                                bg-gray-100
                            "
                        >
                            <svg
                                viewBox="0 0 24 24"
                                fill="none"
                                stroke="currentColor"
                                strokeWidth="1.7"
                                className="
                                    h-8
                                    w-8
                                    text-gray-400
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
                        </div>

                        {/* TITLE */}

                        <h2
                            className="
                                text-xl
                                font-semibold
                                text-gray-800
                                sm:text-2xl
                            "
                        >
                            No products found
                        </h2>

                        {/* DESCRIPTION */}

                        <p
                            className="
                                mt-2
                                text-sm
                                leading-6
                                text-gray-500
                                sm:text-base
                            "
                        >
                            We couldn't find any products
                            matching your search.
                        </p>
                    </div>
                </div>
            )}
        </main>
    );
};

export default SearchResults;

