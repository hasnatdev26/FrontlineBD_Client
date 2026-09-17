import { Heart, ShoppingCart } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import useUser from "../Hooks/useUser";
import useWishlist from "../Hooks/useWishlist";
import useCart from "../Hooks/useCart";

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
    const navigate = useNavigate();

    const wished = isWished(_id);

    const imageUrl = images?.[0]
        ? (images[0].startsWith("http://") || images[0].startsWith("https://") ? images[0] : `https://api.kolystore.com${images[0]}`)
        : null;

    const handleWishlist = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (!user) {
            await Swal.fire({
                icon: "info",
                title: "Please login",
                text: "Login to save products to your wishlist.",
                confirmButtonColor: "#498520",
            });

            navigate("/login");
            return;
        }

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
                confirmButtonColor: "#498520",
            });
        }
    };

    const handleCart = async (e) => {
        e.preventDefault();
        e.stopPropagation();

        if (!user) {
            await Swal.fire({
                icon: "info",
                title: "Please login",
                text: "Login to add products to your cart.",
                confirmButtonColor: "#498520",
            });

            navigate("/login");
            return;
        }

        try {
            await addToCart({ productId: _id, quantity: 1 });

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
                confirmButtonColor: "#498520",
            });
        }
    };

    return (
        <Link
            to={`/product/${_id}`}
            className="block h-full w-full"
        >
            <div className="group relative flex h-full w-full cursor-pointer flex-col overflow-hidden rounded-lg border border-[#498520] bg-white p-3 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">

                {/* Product Image */}
                <div className="relative mb-3 h-[195px] w-full bg-white">

                    {/* Wishlist */}
                    <button
                        type="button"
                        onClick={handleWishlist}
                        className={`absolute -left-1 -top-1 z-10 flex h-7 w-7 items-center justify-center transition-all duration-200 hover:scale-110 ${
                            wished
                                ? "text-red-500"
                                : "text-[#498520] hover:text-red-500"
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

                    {/* Discount */}
                    {discount > 0 && (
                        <span className="absolute -right-1 -top-1 z-10 rounded bg-[#498520] px-2 py-1 text-[11px] font-bold text-white">
                            {discount}%
                        </span>
                    )}

                    {/* Image */}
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
                                        €{Number(price || 0).toFixed(0)}
                                    </span>

                                    <p className="text-sm font-semibold text-[#498520]">
                                        €{Number(discountedPrice || 0).toFixed(0)}
                                    </p>
                                </>
                            ) : (
                                <p className="text-sm font-semibold text-[#498520]">
                                    €{Number(price || 0).toFixed(0)}
                                </p>
                            )}
                        </div>

                        {/* Cart */}
                        <button
                            type="button"
                            onClick={handleCart}
                            className="flex h-[32px] w-[32px] items-center justify-center rounded-full bg-[#498520] text-white transition-all duration-200 hover:scale-105 hover:bg-[#3d701b] active:scale-95"
                            aria-label="Add to cart"
                        >
                            <ShoppingCart size={16} strokeWidth={2} />
                        </button>
                    </div>
                </div>
            </div>
        </Link>
    );
};

export default Card;
