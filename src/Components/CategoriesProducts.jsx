import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { ArrowLeft } from "lucide-react";
import Card from "./card";
import { getProducts } from "../services/catalogApi";

const CategoriesProducts = () => {
    const { categoryName } = useParams();

    // URL থেকে slug
    // Example:
    // /category/plants -> plants
    const categorySlug = decodeURIComponent(
        categoryName || ""
    )
        .toLowerCase()
        .trim();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // ================= SLUG NORMALIZER =================
    const normalizeCategory = (value) => {
        return String(value || "")
            .toLowerCase()
            .trim()
            .replace(/&/g, "and")
            .replace(/[^a-z0-9\s-]/g, "")
            .replace(/\s+/g, "-");
    };

    // ================= GET PRODUCTS =================
    useEffect(() => {
        let active = true;

        const loadProducts = async (forceRefresh = false) => {
            try {
                setLoading(true);
                setError("");

                const allProducts = await getProducts({ force: forceRefresh });

                if (active) {
                    const filteredProducts =
                        allProducts.filter((product) => {
                            if (!product?.category) {
                                return false;
                            }

                            const productCategory =
                                normalizeCategory(
                                    product.category
                                );

                            return (
                                productCategory ===
                                categorySlug
                            );
                        });

                    setProducts(filteredProducts);
                }
            } catch (requestError) {
                console.error(
                    "Category products error:",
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
    }, [categorySlug]);

    return (
        <main
            className="
                flex
                min-h-screen
                w-full
                flex-col
                bg-gray-50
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
                    mx-auto
                    flex
                    w-full
                    max-w-7xl
                    flex-1
                    flex-col
                "
            >
                {/* ================= BACK ================= */}
                <div className="shrink-0">
                    <Link
                        to="/"
                        className="
                            inline-flex
                            items-center
                            gap-2
                            text-sm
                            font-medium
                            text-gray-600
                            transition
                            hover:text-[#498520]
                        "
                    >
                        <ArrowLeft size={17} />
                        Back to home
                    </Link>
                </div>

                {/* ================= LOADING ================= */}
                {loading ? (
                    <div
                        className="
                            mt-7
                            grid
                            grid-cols-2
                            gap-x-3
                            gap-y-5
                            sm:grid-cols-3
                            sm:gap-x-4
                            sm:gap-y-6
                            md:grid-cols-4
                            lg:grid-cols-5
                            lg:gap-x-5
                            lg:gap-y-7
                            xl:grid-cols-6
                        "
                    >
                        {Array.from({ length: 12 }).map(
                            (_, index) => (
                                <div
                                    key={index}
                                    className="
                                        w-full
                                        overflow-hidden
                                        border
                                        border-gray-200
                                        bg-white
                                    "
                                >
                                    {/* Image Skeleton */}
                                    <div
                                        className="
                                            aspect-square
                                            w-full
                                            animate-pulse
                                            bg-gray-200
                                        "
                                    />

                                    {/* Content Skeleton */}
                                    <div className="space-y-3 p-3 sm:p-4">
                                        {/* Category */}
                                        <div
                                            className="
                                                h-3
                                                w-16
                                                animate-pulse
                                                bg-gray-200
                                            "
                                        />

                                        {/* Product Name */}
                                        <div className="space-y-2">
                                            <div
                                                className="
                                                    h-4
                                                    w-full
                                                    animate-pulse
                                                    bg-gray-200
                                                "
                                            />

                                            <div
                                                className="
                                                    h-4
                                                    w-3/4
                                                    animate-pulse
                                                    bg-gray-200
                                                "
                                            />
                                        </div>

                                        {/* Price */}
                                        <div
                                            className="
                                                h-5
                                                w-20
                                                animate-pulse
                                                bg-gray-200
                                            "
                                        />

                                        {/* Button */}
                                        <div
                                            className="
                                                h-9
                                                w-full
                                                animate-pulse
                                                bg-gray-200
                                            "
                                        />
                                    </div>
                                </div>
                            )
                        )}
                    </div>
                ) : error ? (
                    /* ================= ERROR ================= */
                    <div
                        className="
                            flex
                            flex-1
                            items-center
                            justify-center
                        "
                    >
                        <div
                            className="
                                w-full
                                max-w-xl
                                border
                                border-red-100
                                bg-red-50
                                p-5
                                text-center
                                text-sm
                                text-red-600
                            "
                        >
                            {error}
                        </div>
                    </div>
                ) : products.length === 0 ? (
                    /* ================= EMPTY ================= */
                    <div
                        className="
                            flex
                            flex-1
                            items-center
                            justify-center
                            text-center
                        "
                    >
                        <div className="px-4">
                            <h2 className="text-lg font-semibold text-gray-900">
                                No products found
                            </h2>

                            <p className="mt-2 text-sm text-gray-500">
                                There are no products in this category yet.
                            </p>
                        </div>
                    </div>
                ) : (
                    /* ================= PRODUCTS ================= */
                    <div
                        className="
                            mt-7
                            grid
                            grid-cols-2
                            gap-x-3
                            gap-y-5
                            pb-8
                            sm:grid-cols-3
                            sm:gap-x-4
                            sm:gap-y-6
                            md:grid-cols-4
                            lg:grid-cols-5
                            lg:gap-x-5
                            lg:gap-y-7
                            xl:grid-cols-6
                        "
                    >
                        {products.map((product) => (
                            <Card
                                key={product._id}
                                product={product}
                            />
                        ))}
                    </div>
                )}
            </div>
        </main>
    );
};

export default CategoriesProducts;
