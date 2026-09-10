
import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
    ShoppingCart,
    ArrowRight,
    Minus,
    Plus,
    Heart,
    Truck,
    ShieldCheck,
    RotateCcw,
    ChevronLeft,
    ChevronRight,
} from "lucide-react";
import axios from "axios";
import Swal from "sweetalert2";
import { DescriptionView } from "../Dashboard/Add Product/DescriptionEditor";
import useUser from "../Hooks/useUser";
import useWishlist from "../Hooks/useWishlist";
import useCart from "../Hooks/useCart";

const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useUser();
    const { isWished, toggleWishlist } = useWishlist();
    const { addToCart } = useCart();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedColor, setSelectedColor] = useState("");
    const [selectedSize, setSelectedSize] = useState("");
    const [quantity, setQuantity] = useState(1);

    const wishlist = isWished(product?._id || id);

    // ================= FETCH PRODUCT =================
    useEffect(() => {
        const fetchProduct = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await axios.get(
                    "http://localhost:5000/products"
                );

                const allProducts = Array.isArray(response.data)
                    ? response.data
                    : response.data?.products || [];

                const foundProduct = allProducts.find(
                    (item) => item._id === id
                );

                if (!foundProduct) {
                    setError("Product not found");
                    return;
                }

                setProduct(foundProduct);

                // Default Color
                if (foundProduct.colors?.length > 0) {
                    setSelectedColor(foundProduct.colors[0]);
                }

                // Default Size
                if (foundProduct.sizes?.length > 0) {
                    setSelectedSize(foundProduct.sizes[0]);
                }

                // ================= DEFAULT QUANTITY =================
                // KG product starts from 1 kg
                setQuantity(1);
            } catch (err) {
                console.error("Product fetch error:", err);
                setError("Failed to load product");
            } finally {
                setLoading(false);
            }
        };

        fetchProduct();
    }, [id]);

    // =====================================================
    // AUTO IMAGE SLIDER
    // Every 3 seconds image will change automatically
    // =====================================================
    useEffect(() => {
        if (!product?.images?.length || product.images.length <= 1) {
            return;
        }

        const interval = setInterval(() => {
            setSelectedImage((prev) => {
                const totalImages = product.images.length;
                return (prev + 1) % totalImages;
            });
        }, 3000);

        return () => clearInterval(interval);
    }, [product]);

    // ================= NEXT IMAGE =================
    const nextImage = () => {
        if (!product?.images?.length) return;

        setSelectedImage((prev) => {
            return (prev + 1) % product.images.length;
        });
    };

    // ================= PREVIOUS IMAGE =================
    const previousImage = () => {
        if (!product?.images?.length) return;

        setSelectedImage((prev) => {
            return prev === 0
                ? product.images.length - 1
                : prev - 1;
        });
    };

    // ================= LOADING =================
    if (loading) {
        return (
            <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">

                    {/* Image Skeleton */}
                    <div>
                        <div className="h-[420px] w-full animate-pulse rounded-2xl bg-gray-100 sm:h-[500px]" />

                        <div className="mt-4 flex gap-3 overflow-hidden">
                            {[1, 2, 3, 4].map((item) => (
                                <div
                                    key={item}
                                    className="h-20 w-20 shrink-0 animate-pulse rounded-xl bg-gray-100"
                                />
                            ))}
                        </div>
                    </div>

                    {/* Content Skeleton */}
                    <div className="space-y-6">
                        <div className="h-8 w-4/5 animate-pulse rounded-lg bg-gray-100" />

                        <div className="h-5 w-32 animate-pulse rounded bg-gray-100" />

                        <div className="space-y-3">
                            <div className="h-4 w-full animate-pulse rounded bg-gray-100" />
                            <div className="h-4 w-5/6 animate-pulse rounded bg-gray-100" />
                            <div className="h-4 w-4/6 animate-pulse rounded bg-gray-100" />
                        </div>

                        <div className="h-12 w-48 animate-pulse rounded-lg bg-gray-100" />

                        <div className="h-12 w-full animate-pulse rounded-xl bg-gray-100" />

                        <div className="h-12 w-full animate-pulse rounded-xl bg-gray-100" />
                    </div>
                </div>
            </div>
        );
    }

    // ================= ERROR =================
    if (error || !product) {
        return (
            <div className="mx-auto flex min-h-[500px] w-full max-w-7xl items-center justify-center px-4">
                <div className="text-center">

                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-red-50">
                        <span className="text-2xl text-red-500">
                            !
                        </span>
                    </div>

                    <h2 className="text-xl font-semibold text-gray-900">
                        {error || "Product not found"}
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        Sorry, we couldn't find the product you're looking for.
                    </p>
                </div>
            </div>
        );
    }

    // ================= PRODUCT DATA =================
    const {
        productName,
        description,
        keyFeatures = [],
        images = [],
        price,
        discountedPrice,
        discount,
        quantity: stock,
        unit,
        colors = [],
        sizes = [],
        hasColors,
        hasSizes,
    } = product;

    // =====================================================
    // PRODUCT TYPE
    // =====================================================

    const normalizedUnit = String(unit || "")
        .trim()
        .toLowerCase();

    const isKgProduct =
        normalizedUnit === "kg" ||
        normalizedUnit === "kilogram" ||
        normalizedUnit === "kilograms";

    // =====================================================
    // QUANTITY SETTINGS
    //
    // KG product:
    // 1 kg
    // 1.5 kg
    // 2 kg
    // 2.5 kg
    //
    // Normal product:
    // 1
    // 2
    // 3
    // =====================================================

    const quantityStep = isKgProduct ? 0.5 : 1;

    const minQuantity = isKgProduct ? 1 : 1;

    const maxQuantity = Number(stock || 0);

    // ================= IMAGE URL =================
    const currentImage = images[selectedImage]
        ? `http://localhost:5000${images[selectedImage]}`
        : null;

    // ================= QUANTITY =================

    const increaseQuantity = () => {
        const nextQuantity = Number(
            (quantity + quantityStep).toFixed(2)
        );

        if (nextQuantity <= maxQuantity) {
            setQuantity(nextQuantity);
        }
    };

    const decreaseQuantity = () => {
        const nextQuantity = Number(
            (quantity - quantityStep).toFixed(2)
        );

        if (nextQuantity >= minQuantity) {
            setQuantity(nextQuantity);
        }
    };

    // ================= PRICE =================

    const finalPrice =
        Number(discount || 0) > 0
            ? Number(discountedPrice || 0)
            : Number(price || 0);

    const totalPrice =
        finalPrice * Number(quantity || 0);

    const isOutOfStock =
        maxQuantity <= 0;

    const handleAddToCart = async () => {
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
            await addToCart({
                productId: product._id || id,
                quantity,
                color: selectedColor,
                size: selectedSize,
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
                confirmButtonColor: "#498520",
            });
        }
    };

    const handleBuyNow = async () => {
        if (!user) {
            await Swal.fire({
                icon: "info",
                title: "Please login",
                text: "Login to continue to checkout.",
                confirmButtonColor: "#498520",
            });

            navigate("/login");
            return;
        }

        navigate("/checkout", {
            state: {
                source: "single",
                items: [{
                    productId: product._id || id,
                    quantity,
                    color: selectedColor,
                    size: selectedSize,
                    product,
                }],
            },
        });
    };

    // ================= QUANTITY TEXT =================

    const quantityText = isKgProduct
        ? `${Number(quantity).toFixed(quantity % 1 === 0 ? 0 : 1)} kg`
        : quantity;

    // ================= AVAILABLE STOCK TEXT =================

    const stockText = isKgProduct
        ? `${Number(stock).toFixed(
              Number(stock) % 1 === 0 ? 0 : 1
          )} kg available`
        : `${stock} ${unit || "unit"} available`;

    return (
        <main className="min-h-screen bg-gray-50/60">

            <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">

                {/* =====================================================
                    PRODUCT SECTION
                ====================================================== */}

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">

                    {/* =================================================
                        LEFT SIDE
                    ================================================== */}

                    <div className="min-w-0">

                        {/* =================================================
                            MAIN IMAGE
                        ================================================== */}

                        <div className="relative overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-sm">

                            {/* Discount Badge */}

                            {Number(discount || 0) > 0 && (
                                <div className="absolute left-4 top-4 z-20 rounded-full bg-[#498520] px-3 py-1.5 text-xs font-bold text-white shadow-sm">
                                    {discount}% OFF
                                </div>
                            )}

                            {/* Wishlist */}

                            <button
                                type="button"
                                onClick={async () => {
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
                                        await toggleWishlist(
                                            product?._id || id
                                        );
                                    } catch (err) {
                                        console.error(
                                            "Wishlist Error:",
                                            err
                                        );

                                        await Swal.fire({
                                            icon: "error",
                                            title: "Could not update wishlist",
                                            text:
                                                err.response?.data
                                                    ?.message ||
                                                "Please try again.",
                                            confirmButtonColor: "#498520",
                                        });
                                    }
                                }}
                                className={`absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-gray-100 bg-white/95 shadow-sm backdrop-blur transition duration-200 hover:scale-105 ${
                                    wishlist
                                        ? "text-red-500"
                                        : "text-gray-600 hover:text-red-500"
                                }`}
                                aria-label="Add to wishlist"
                            >
                                <Heart
                                    size={19}
                                    className={
                                        wishlist
                                            ? "fill-red-500 text-red-500"
                                            : ""
                                    }
                                />
                            </button>

                            {/* Previous Button */}

                            {images.length > 1 && (
                                <button
                                    type="button"
                                    onClick={previousImage}
                                    className="absolute left-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gray-100 bg-white/90 text-gray-600 shadow-sm backdrop-blur transition hover:bg-white hover:text-[#498520]"
                                    aria-label="Previous image"
                                >
                                    <ChevronLeft size={20} />
                                </button>
                            )}

                            {/* Image */}

                            <div className="flex h-[380px] w-full items-center justify-center p-6 sm:h-[480px] sm:p-10">

                                {currentImage ? (
                                    <img
                                        key={selectedImage}
                                        src={currentImage}
                                        alt={productName}
                                        className="h-full w-full object-contain animate-[fadeIn_0.5s_ease-in-out]"
                                    />
                                ) : (
                                    <div className="text-sm text-gray-400">
                                        No Image Available
                                    </div>
                                )}

                            </div>

                            {/* Next Button */}

                            {images.length > 1 && (
                                <button
                                    type="button"
                                    onClick={nextImage}
                                    className="absolute right-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gray-100 bg-white/90 text-gray-600 shadow-sm backdrop-blur transition hover:bg-white hover:text-[#498520]"
                                    aria-label="Next image"
                                >
                                    <ChevronRight size={20} />
                                </button>
                            )}

                            {/* Image Counter */}

                            {images.length > 1 && (
                                <div className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 rounded-full bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                                    {selectedImage + 1} / {images.length}
                                </div>
                            )}

                        </div>

                        {/* =================================================
                            THUMBNAILS
                        ================================================== */}

                        {images.length > 0 && (
                            <div className="mt-4 flex gap-3 overflow-x-auto pb-1">

                                {images.map((image, index) => {

                                    const thumbnailUrl =
                                        `http://localhost:5000${image}`;

                                    return (
                                        <button
                                            key={index}
                                            type="button"
                                            onClick={() =>
                                                setSelectedImage(index)
                                            }
                                            className={`relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white transition-all duration-200 sm:h-24 sm:w-24 ${
                                                selectedImage === index
                                                    ? "border-2 border-[#498520] shadow-sm"
                                                    : "border border-gray-200 hover:border-[#498520]"
                                            }`}
                                        >

                                            <img
                                                src={thumbnailUrl}
                                                alt={`${productName} ${index + 1}`}
                                                className="h-full w-full object-contain p-1"
                                            />

                                            {/* Active Indicator */}

                                            {selectedImage === index && (
                                                <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#498520]" />
                                            )}

                                        </button>
                                    );
                                })}

                            </div>
                        )}

                    </div>

                    {/* =================================================
                        RIGHT SIDE
                    ================================================== */}

                    <div className="min-w-0">

                        {/* Product Name */}

                        <div>

                            <h1 className="break-words text-2xl font-bold leading-tight tracking-tight text-gray-900 sm:text-3xl lg:text-[34px]">
                                {productName}
                            </h1>

                            {/* Stock */}

                            <div className="mt-3 flex flex-wrap items-center gap-2">

                                {isOutOfStock ? (
                                    <span className="rounded-full bg-red-50 px-3 py-1 text-xs font-semibold text-red-600">
                                        Out of Stock
                                    </span>
                                ) : (
                                    <span className="rounded-full bg-green-50 px-3 py-1 text-xs font-semibold text-[#498520]">
                                        In Stock
                                    </span>
                                )}

                                {!isOutOfStock && (
                                    <span className="text-xs text-gray-500">
                                        {stockText}
                                    </span>
                                )}

                            </div>

                        </div>

                        {/* =================================================
                            PRICE
                        ================================================== */}

                        <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">

                            <div className="flex flex-wrap items-end gap-3">

                                <span className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                                    €{finalPrice.toFixed(0)}
                                </span>

                                {Number(discount || 0) > 0 && (
                                    <>
                                        <span className="mb-1 text-base text-gray-400 line-through">
                                            €{Number(price || 0).toFixed(0)}
                                        </span>

                                        <span className="mb-1 rounded-full bg-[#498520]/10 px-2.5 py-1 text-xs font-bold text-[#498520]">
                                            Save {discount}%
                                        </span>
                                    </>
                                )}

                            </div>

                            {/* KG price information */}

                            {isKgProduct && (
                                <p className="mt-2 text-xs text-gray-500">
                                    Price per 1 kg
                                </p>
                            )}

                            {Number(discount || 0) > 0 && (
                                <p className="mt-2 text-sm text-gray-500">
                                    You're getting a great deal on this product.
                                </p>
                            )}

                        </div>

                        {/* =================================================
                            KEY FEATURES
                        ================================================== */}

                        {keyFeatures.length > 0 && (
                            <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">

                                <h2 className="text-base font-semibold text-gray-900">
                                    Key Features
                                </h2>

                                <ul className="mt-4 space-y-2.5">

                                    {keyFeatures.map(
                                        (feature, index) => (
                                            <li
                                                key={index}
                                                className="flex items-start gap-3 text-sm leading-6 text-gray-600"
                                            >

                                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#498520]" />

                                                <span className="break-words">
                                                    {feature}
                                                </span>

                                            </li>
                                        )
                                    )}

                                </ul>

                            </div>
                        )}

                        {/* =================================================
                            OPTIONS
                        ================================================== */}

                        {(hasColors && colors.length > 0) ||
                        (hasSizes && sizes.length > 0) ? (
                            <div className="mt-6 rounded-2xl border border-gray-100 bg-white p-5 shadow-sm sm:p-6">

                                {/* COLORS */}

                                {hasColors &&
                                    colors.length > 0 && (
                                        <div>

                                            <div className="flex items-center justify-between">

                                                <h2 className="text-sm font-semibold text-gray-900">
                                                    Color
                                                </h2>

                                                <span className="text-xs text-gray-400">
                                                    {selectedColor}
                                                </span>

                                            </div>

                                            <div className="mt-3 flex flex-wrap gap-2">

                                                {colors.map(
                                                    (color) => (
                                                        <button
                                                            key={color}
                                                            type="button"
                                                            onClick={() =>
                                                                setSelectedColor(
                                                                    color
                                                                )
                                                            }
                                                            className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
                                                                selectedColor ===
                                                                color
                                                                    ? "border-[#498520] bg-[#498520] text-white shadow-sm"
                                                                    : "border-gray-200 bg-white text-gray-700 hover:border-[#498520] hover:text-[#498520]"
                                                            }`}
                                                        >
                                                            {color}
                                                        </button>
                                                    )
                                                )}

                                            </div>

                                        </div>
                                    )}

                                {/* SIZES */}

                                {hasSizes &&
                                    sizes.length > 0 && (
                                        <div
                                            className={
                                                hasColors &&
                                                colors.length > 0
                                                    ? "mt-6 border-t border-gray-100 pt-6"
                                                    : ""
                                            }
                                        >

                                            <div className="flex items-center justify-between">

                                                <h2 className="text-sm font-semibold text-gray-900">
                                                    Size
                                                </h2>

                                                <span className="text-xs text-gray-400">
                                                    {selectedSize}
                                                </span>

                                            </div>

                                            <div className="mt-3 flex flex-wrap gap-2">

                                                {sizes.map(
                                                    (size) => (
                                                        <button
                                                            key={size}
                                                            type="button"
                                                            onClick={() =>
                                                                setSelectedSize(
                                                                    size
                                                                )
                                                            }
                                                            className={`min-w-12 rounded-lg border px-4 py-2 text-sm font-medium transition ${
                                                                selectedSize ===
                                                                size
                                                                    ? "border-[#498520] bg-[#498520] text-white shadow-sm"
                                                                    : "border-gray-200 bg-white text-gray-700 hover:border-[#498520] hover:text-[#498520]"
                                                            }`}
                                                        >
                                                            {size}
                                                        </button>
                                                    )
                                                )}

                                            </div>

                                        </div>
                                    )}

                            </div>
                        ) : null}

                        {/* =================================================
                            QUANTITY
                        ================================================== */}

                        <div className="mt-6">

                            <div className="mb-3 flex items-center justify-between">

                                <p className="text-sm font-semibold text-gray-900">
                                    Quantity
                                </p>

                                {isKgProduct && (
                                    <span className="text-xs text-gray-400">
                                        Step: 0.5 kg
                                    </span>
                                )}

                            </div>

                            <div className="flex items-center justify-between gap-4">

                                {/* Quantity Controller */}

                                <div className="flex h-11 items-center overflow-hidden rounded-xl border border-gray-200 bg-white">

                                    {/* Minus */}

                                    <button
                                        type="button"
                                        onClick={decreaseQuantity}
                                        disabled={
                                            quantity <= minQuantity ||
                                            isOutOfStock
                                        }
                                        className="flex h-full w-11 items-center justify-center text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        <Minus size={16} />
                                    </button>

                                    {/* Quantity */}

                                    <span className="flex h-full min-w-20 items-center justify-center border-x border-gray-200 px-3 text-sm font-semibold text-gray-900">
                                        {quantityText}
                                    </span>

                                    {/* Plus */}

                                    <button
                                        type="button"
                                        onClick={increaseQuantity}
                                        disabled={
                                            quantity + quantityStep >
                                                maxQuantity ||
                                            isOutOfStock
                                        }
                                        className="flex h-full w-11 items-center justify-center text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        <Plus size={16} />
                                    </button>

                                </div>

                                {/* Total */}

                                {quantity > 1 && (
                                    <div className="text-right">

                                        <p className="text-xs text-gray-400">
                                            Total
                                        </p>

                                        <p className="text-lg font-bold text-[#498520]">
                                            €{totalPrice.toFixed(0)}
                                        </p>

                                    </div>
                                )}

                            </div>

                            {/* KG Quantity Information */}

                            {isKgProduct && !isOutOfStock && (
                                <p className="mt-2 text-xs text-gray-400">
                                    You can buy from 1 kg in 0.5 kg steps.
                                </p>
                            )}

                        </div>

                        {/* =================================================
                            BUTTONS
                        ================================================== */}

                        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

                            {/* Add To Cart */}

                            <button
                                type="button"
                                disabled={isOutOfStock}
                                onClick={handleAddToCart}
                                className="flex h-12 items-center justify-center gap-2 rounded-xl border border-[#498520] bg-white px-5 text-sm font-semibold text-[#498520] transition-all duration-200 hover:bg-[#498520] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <ShoppingCart size={18} />
                                Add to Cart
                            </button>

                            {/* Buy Now */}

                            <button
                                type="button"
                                disabled={isOutOfStock}
                                onClick={handleBuyNow}
                                className="flex h-12 items-center justify-center gap-2 rounded-xl bg-[#498520] px-5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#3d701b] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Buy Now
                                <ArrowRight size={18} />
                            </button>

                        </div>

                        {/* =================================================
                            SERVICE FEATURES
                        ================================================== */}

                        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">

                            {/* Delivery */}

                            <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-3">

                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-50 text-[#498520]">
                                    <Truck size={17} />
                                </div>

                                <div>
                                    <p className="text-xs font-semibold text-gray-800">
                                        Fast Delivery
                                    </p>

                                    <p className="text-[11px] text-gray-400">
                                        Quick & reliable
                                    </p>
                                </div>

                            </div>

                            {/* Secure Payment */}

                            <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-3">

                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-50 text-[#498520]">
                                    <ShieldCheck size={17} />
                                </div>

                                <div>
                                    <p className="text-xs font-semibold text-gray-800">
                                        Secure Payment
                                    </p>

                                    <p className="text-[11px] text-gray-400">
                                        Safe & protected
                                    </p>
                                </div>

                            </div>

                            {/* Returns */}

                            <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-3">

                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-green-50 text-[#498520]">
                                    <RotateCcw size={17} />
                                </div>

                                <div>
                                    <p className="text-xs font-semibold text-gray-800">
                                        Easy Returns
                                    </p>

                                    <p className="text-[11px] text-gray-400">
                                        Hassle-free
                                    </p>
                                </div>

                            </div>

                        </div>

                    </div>

                </div>

                {/* =====================================================
                    DESCRIPTION
                ====================================================== */}

                <section className="mt-10 rounded-2xl border border-gray-100 bg-white shadow-sm sm:mt-14">

                    {/* Tabs */}

                    <div className="flex items-center gap-8 overflow-x-auto border-b border-gray-100 px-5 sm:px-7">

                        <button
                            type="button"
                            className="shrink-0 border-b-2 border-[#498520] py-4 text-sm font-semibold text-[#498520]"
                        >
                            Description
                        </button>

                        <button
                            type="button"
                            className="shrink-0 py-4 text-sm font-medium text-gray-500 transition hover:text-[#498520]"
                        >
                            Questions
                        </button>

                    </div>

                    {/* Description */}

                    <div className="p-5 sm:p-7">
                        <DescriptionView value={description} />
                    </div>

                </section>

            </div>

        </main>
    );
};

export default ProductDetails;

