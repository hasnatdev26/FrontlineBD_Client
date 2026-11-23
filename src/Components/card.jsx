
import { Heart, ShoppingCart } from "lucide-react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import useUser from "../Hooks/useUser";
import useWishlist from "../Hooks/useWishlist";
import useCart from "../Hooks/useCart";

const PRIMARY = "#2563EB";
const PRIMARY_HOVER = "#1D4ED8";
const DISCOUNT_COLOR = "#EF4444";

const Card = ({ product }) => {
    const {
        _id,
        productName,
        images,
        price,
        discountedPrice,
        discount,
    } = product;

    const { user } = useUser();
    const { isWished, toggleWishlist } = useWishlist();
    const { addToCart } = useCart();

    const wished = isWished(_id);

    const imageUrl = images?.[0]
        ? (
            images[0].startsWith("http://") ||
            images[0].startsWith("https://")
                ? images[0]
                : `https://koly-server.vercel.app${images[0]}`
        )
        : null;

    const handleWishlist = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        try {
            await toggleWishlist(_id);
        } catch (error) {
            console.error("Wishlist Error:", error);

            await Swal.fire({
                icon: "error",
                title: "Could not update wishlist",
                text:
                    error.response?.data?.message ||
                    "Please try again.",
                confirmButtonColor: PRIMARY,
            });
        }
    };

    const handleCart = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        try {
            await addToCart({
                productId: _id,
                quantity: 1,
                product,
            });

            await Swal.fire({
                icon: "success",
                title: "Added to cart",
                timer: 1200,
                showConfirmButton: false,
            });
        } catch (error) {
            console.error("Cart Error:", error);

            await Swal.fire({
                icon: "error",
                title: "Could not add to cart",
                text:
                    error.response?.data?.message ||
                    "Please try again.",
                confirmButtonColor: PRIMARY,
            });
        }
    };

    return (
        <Link
            to={`/product/${_id}`}
            className="block h-full w-full"
        >
            <div
                className="group relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-[8px] border border-[#2563EB] bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
                {/* Product Image */}
                <div className="relative mb-3 h-[195px] w-full bg-white">

                    {/* Wishlist */}
                    <button
                        type="button"
                        onClick={handleWishlist}
                        className={`absolute -left-1 -top-1 z-10 flex h-7 w-7 items-center justify-center transition-all duration-200 hover:scale-110 ${
                            wished
                                ? "text-red-500"
                                : "text-[#2563EB] hover:text-red-500"
                        }`}
                        aria-label={
                            wished
                                ? "Remove from wishlist"
                                : "Add to wishlist"
                        }
                    >
                        <Heart
                            size={19}
                            strokeWidth={1.7}
                            className={
                                wished
                                    ? "fill-red-500 text-red-500"
                                    : ""
                            }
                        />
                    </button>

                    {/* Discount Badge */}
                    {discount > 0 && (
                        <span
                            className="absolute -right-1 -top-1 z-10 rounded-[4px] bg-red-600 px-2 py-1 text-[11px] font-bold text-white"
                        >
                            {discount}%
                        </span>
                    )}

                    {/* Product Image */}
                    {imageUrl ? (
                        <img
                            src={imageUrl}
                            alt={productName}
                            className="h-full w-full object-contain px-2 pt-1 transition-transform duration-500 group-hover:scale-105"
                        />
                    ) : (
                        <div className="flex h-full items-center justify-center text-sm text-gray-400">
                            No Image
                        </div>
                    )}
                </div>

                {/* Product Info */}
                <div className="relative flex flex-1 flex-col">

                    {/* Product Name */}
                    <h3 className="mb-2 truncate text-xs font-medium leading-4 text-gray-800">
                        {productName}
                    </h3>

                    {/* Price + Cart */}
                    <div className="mt-auto flex items-center justify-between">

                        {/* Price */}
                        <div>
                            {discount > 0 ? (
                                <>
                                    <span className="text-xs text-gray-400 line-through">
                                        ৳{Number(price || 0).toFixed(2)}
                                    </span>

                                    <p className="text-sm font-semibold text-[#2563EB]">
                                        ৳{Number(discountedPrice || 0).toFixed(2)}
                                    </p>
                                </>
                            ) : (
                                <p className="text-sm font-semibold text-[#2563EB]">
                                    ৳{Number(price || 0).toFixed(2)}
                                </p>
                            )}
                        </div>

                        {/* Add to Cart */}
                        <button
                            type="button"
                            onClick={handleCart}
                            className="flex h-[32px] w-[32px] items-center justify-center rounded-[6px] bg-[#2563EB] text-white transition-all duration-200 hover:scale-105 hover:bg-[#1D4ED8] active:scale-95"
                            aria-label="Add to cart"
                        >
                            <ShoppingCart
                                size={16}
                                strokeWidth={2}
                            />
                        </button>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default Card;
