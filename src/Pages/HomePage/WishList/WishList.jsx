import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Card from "../../../Components/card";
import useUser from "../../../Hooks/useUser";
import useWishlist from "../../../Hooks/useWishlist";

const WishList = () => {
    const { user, loading: userLoading } = useUser();
    const { wishlistIds } = useWishlist();

    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getWishlist = async () => {
            if (!user) {
                setProducts([]);
                setLoading(false);
                return;
            }

            try {
                setLoading(true);

                const response = await axios.get(
                    "https://api.kolystore.com/wishlist",
                    {
                        withCredentials: true,
                    }
                );

                const items = response.data?.items || [];

                setProducts(
                    items
                        .map((item) => item.product)
                        .filter(Boolean)
                );
            } catch (error) {
                console.error("Wishlist page error:", error);
                setProducts([]);
            } finally {
                setLoading(false);
            }
        };

        getWishlist();
    }, [user, wishlistIds]);

    // ================= PRODUCT SKELETON =================
    const ProductSkeleton = () => (
        <div className="w-full overflow-hidden border border-gray-200 bg-white">
            {/* Image */}
            <div className="aspect-square w-full animate-pulse bg-gray-200" />

            {/* Content */}
            <div className="space-y-3 p-3 sm:p-4">
                {/* Category */}
                <div className="h-3 w-16 animate-pulse bg-gray-200" />

                {/* Product title */}
                <div className="space-y-2">
                    <div className="h-4 w-full animate-pulse bg-gray-200" />
                    <div className="h-4 w-3/4 animate-pulse bg-gray-200" />
                </div>

                {/* Price */}
                <div className="h-5 w-20 animate-pulse bg-gray-200" />

                {/* Button */}
                <div className="h-9 w-full animate-pulse bg-gray-200" />
            </div>
        </div>
    );

    // ================= LOADING =================
    if (userLoading || loading) {
        return (
            <section className="w-full px-3 sm:px-4 md:px-6 lg:px-8">
                <div className="mx-auto w-full max-w-7xl">
                    {/* Header Skeleton */}
                    <div className="flex min-h-[70px] items-center justify-between">
                        <div className="h-6 w-28 animate-pulse bg-gray-200 sm:h-7 sm:w-32" />

                        <div className="h-4 w-14 animate-pulse bg-gray-200 sm:w-20" />
                    </div>

                    {/* Product Skeletons */}
                    <div
                        className="
                            grid
                            w-full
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
                        {Array.from({ length: 6 }).map((_, index) => (
                            <ProductSkeleton key={index} />
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    // ================= NOT LOGGED IN =================
    if (!user) {
        return (
            <section
                className="
                    flex
                    min-h-[calc(100vh-100px)]
                    w-full
                    items-center
                    justify-center
                    px-4
                    py-10
                "
            >
                <div className="w-full max-w-xl text-center">
                    <h1 className="mb-3 text-xl font-semibold text-gray-800 sm:text-2xl">
                        Wishlist
                    </h1>

                    <p className="mb-6 text-sm text-gray-500 sm:text-base">
                        Please login to see your saved products.
                    </p>

                    <Link
                        to="/login"
                        className="
                            inline-flex
                            items-center
                            justify-center
                            bg-[#498520]
                            px-5
                            py-2.5
                            text-sm
                            font-medium
                            text-white
                            transition
                            hover:bg-[#3d701b]
                            sm:px-6
                        "
                    >
                        Login
                    </Link>
                </div>
            </section>
        );
    }

    // ================= WISHLIST =================
    return (
        <section className="w-full px-3 sm:px-4 md:px-6 lg:px-8">
            <div
                className="
                    mx-auto
                    flex
                    min-h-[calc(100vh-100px)]
                    w-full
                    max-w-7xl
                    flex-col
                "
            >
                {/* ================= HEADER ================= */}
                {products.length > 0 && (
                    <div
                        className="
                            flex
                            min-h-[70px]
                            items-center
                            justify-between
                        "
                    >
                        <h1 className="text-xl font-semibold text-gray-800 sm:text-2xl">
                            Wishlist
                        </h1>

                        <span className="text-xs font-medium text-gray-500 sm:text-sm">
                            {products.length}{" "}
                            {products.length === 1 ? "item" : "items"}
                        </span>
                    </div>
                )}

                {/* ================= EMPTY STATE ================= */}
                {products.length === 0 ? (
                    <div
                        className="
                            flex
                            flex-1
                            items-center
                            justify-center
                            text-center
                        "
                    >
                        <div className="w-full max-w-sm px-4">
                            <h2 className="text-base font-semibold text-gray-800 sm:text-lg">
                                Your wishlist is empty
                            </h2>

                            <p className="mt-1.5 text-xs leading-5 text-gray-500 sm:text-sm">
                                No products saved in your wishlist yet.
                            </p>

                            <Link
                                to="/"
                                className="
                                    mt-5
                                    inline-flex
                                    items-center
                                    justify-center
                                    bg-[#498520]
                                    px-5
                                    py-2.5
                                    text-xs
                                    font-medium
                                    text-white
                                    transition
                                    hover:bg-[#3d701b]
                                    sm:text-sm
                                "
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    </div>
                ) : (
                    /* ================= PRODUCTS ================= */
                    <div
                        className="
                            grid
                            w-full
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
        </section>
    );
};

export default WishList;