import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import { Heart, ArrowRight } from "lucide-react";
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
                if (!wishlistIds || wishlistIds.length === 0) {
                    setProducts([]);
                    setLoading(false);
                    return;
                }

                try {
                    setLoading(true);
                    const res = await axios.get("https://koly-server-umber.vercel.app/products");
                    const allProducts = res.data?.products || (Array.isArray(res.data) ? res.data : []);
                    const filtered = allProducts.filter((p) =>
                        wishlistIds.includes(String(p._id))
                    );
                    setProducts(filtered);
                } catch (err) {
                    console.error("Guest wishlist error:", err);
                    setProducts([]);
                } finally {
                    setLoading(false);
                }
                return;
            }

            try {
                setLoading(true);

                const response = await axios.get(
                    "https://koly-server-umber.vercel.app/wishlist",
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

    // ================= LOADING =================
    if (userLoading || loading) {
        return (
            <section className="w-full px-3 sm:px-4 md:px-6 lg:px-8">
                <div className="mx-auto w-full max-w-7xl">
                    <div className="flex min-h-[70px] items-center justify-between">
                        <div className="h-6 w-28 animate-pulse bg-gray-200 sm:h-7 sm:w-32" />
                        <div className="h-4 w-14 animate-pulse bg-gray-200 sm:w-20" />
                    </div>
                    <div className="grid w-full grid-cols-2 gap-x-3 gap-y-5 pb-8 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-6 md:grid-cols-4 lg:grid-cols-5 lg:gap-x-5 lg:gap-y-7 xl:grid-cols-6">
                        {Array.from({ length: 6 }).map((_, index) => (
                            <ProductSkeleton key={index} />
                        ))}
                    </div>
                </div>
            </section>
        );
    }

    // ================= EMPTY WISHLIST =================
    if (products.length === 0) {
        return (
            <section className="min-h-screen bg-gray-50 px-4">
                <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center">
                    <div className="w-full max-w-xl border border-gray-100 bg-white px-6 py-16 text-center shadow-sm sm:py-20">
                        <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center bg-[#2563EB]/10">
                            <Heart
                                size={36}
                                className="text-[#2563EB]"
                            />
                        </div>

                        <h2 className="text-xl font-bold text-gray-800 sm:text-2xl">
                            Your wishlist is empty
                        </h2>

                        <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                            No products saved in your wishlist yet. Explore our products and save the ones you love.
                        </p>

                        <Link
                            to="/"
                            className="mt-7 inline-flex items-center gap-2 bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
                        >
                            Continue Shopping
                            <ArrowRight size={17} />
                        </Link>
                    </div>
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

                {/* ================= PRODUCTS ================= */}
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
            </div>
        </section>
    );
};

export default WishList;