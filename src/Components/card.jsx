
import { Heart } from "lucide-react";
import { Link } from "react-router-dom";
import Swal from "sweetalert2";
import useWishlist from "../Hooks/useWishlist";

const PRIMARY = "#2563EB";
const PRIMARY_HOVER = "#1D4ED8";
const DISCOUNT_COLOR = "#EF4444";

const Card = ({ product }) => {
    const {
        _id,
        productName,
        images,
    } = product;

    const { isWished, toggleWishlist } = useWishlist();

    const wished = isWished(_id);

    const imageUrl = images?.[0]
        ? (
            images[0].startsWith("http://") ||
            images[0].startsWith("https://")
                ? images[0]
                : `https://koly-server-umber.vercel.app${images[0]}`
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
                <div className="relative flex flex-1 flex-col justify-end">

                    {/* Product Name */}
                    <h3 className="truncate text-xs font-medium leading-4 text-gray-800">
                        {productName}
                    </h3>
                </div>
            </div>
        </Link>
    );
};

export default Card;
