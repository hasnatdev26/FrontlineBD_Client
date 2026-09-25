
import { Link, useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import {
    Minus,
    Plus,
    Trash2,
    ShoppingBag,
    ArrowRight,
    ShieldCheck,
    Truck,
    PackageCheck,
    Sparkles,
    CheckCircle2,
} from "lucide-react";
import Swal from "sweetalert2";
import useUser from "../../../Hooks/useUser";
import useCart from "../../../Hooks/useCart";

const API = "https://api.kolystore.com";

const getLinePrice = (product) => {
    const discount = Number(product?.discount || 0);
    const discounted = Number(product?.discountedPrice || 0);
    const price = Number(product?.price || 0);

    return discount > 0 && discounted > 0
        ? discounted
        : price;
};

const getOriginalPrice = (product) => {
    return Number(product?.price || 0);
};

const isKgUnit = (unit) => {
    const value = String(unit || "")
        .trim()
        .toLowerCase();

    return (
        value === "kg" ||
        value === "kilogram" ||
        value === "kilograms"
    );
};

const getProductImage = (item) => {
    const product = item?.product || item || {};
    const rawImage =
        product.images?.[0] ||
        product.image ||
        product.img ||
        item?.images?.[0] ||
        item?.image ||
        item?.img ||
        "";

    if (!rawImage) return null;

    if (
        rawImage.startsWith("http://") ||
        rawImage.startsWith("https://") ||
        rawImage.startsWith("data:")
    ) {
        return rawImage;
    }

    const host =
        typeof window !== "undefined" && window.location.hostname === "localhost"
            ? "https://api.kolystore.com"
            : API;

    const path = rawImage.startsWith("/") ? rawImage : `/${rawImage}`;
    return `${host}${path}`;
};

const Cart = () => {
    const navigate = useNavigate();
    const { user, loading: userLoading } = useUser();

    const {
        cartItems,
        loading,
        updateCartQuantity,
        updateCartOptions,
        removeFromCart,
    } = useCart();

    const [globalDeliveryCharge, setGlobalDeliveryCharge] = useState(0);

    useEffect(() => {
        axios
            .get(`${API}/settings/delivery-charge`)
            .then((response) => {
                setGlobalDeliveryCharge(
                    Math.max(0, Number(response.data?.deliveryCharge) || 0)
                );
            })
            .catch((error) => {
                console.error("Get delivery charge error:", error);
            });

        const deliveryChargeStream = new EventSource(
            `${API}/settings/delivery-charge/stream`
        );

        deliveryChargeStream.onmessage = (event) => {
            try {
                const data = JSON.parse(event.data);
                setGlobalDeliveryCharge(
                    Math.max(0, Number(data?.deliveryCharge) || 0)
                );
            } catch (error) {
                console.error("Invalid delivery charge update:", error);
            }
        };

        return () => deliveryChargeStream.close();
    }, []);

    // =========================
    // UPDATE QUANTITY
    // =========================
    const handleQuantity = async (item, nextQuantity) => {
        try {
            await updateCartQuantity(
                item.productId,
                nextQuantity
            );
        } catch (error) {
            console.error(
                "Cart quantity error:",
                error
            );

            await Swal.fire({
                icon: "error",
                title: "Could not update cart",
                text:
                    error.response?.data?.message ||
                    "Please try again.",
                confirmButtonColor: "#498520",
            });
        }
    };

    // =========================
    // REMOVE PRODUCT
    // =========================
    const handleRemove = async (item) => {
        const result = await Swal.fire({
            icon: "warning",
            title: "Remove this product?",
            text:
                item.product?.productName ||
                "This item will be removed from your cart.",
            showCancelButton: true,
            confirmButtonColor: "#e11d48",
            cancelButtonColor: "#498520",
            confirmButtonText: "Yes, remove it",
            cancelButtonText: "Keep it",
            reverseButtons: true,
        });

        if (!result.isConfirmed) {
            return;
        }

        try {
            await removeFromCart(item.productId);
        } catch (error) {
            console.error(
                "Cart remove error:",
                error
            );

            await Swal.fire({
                icon: "error",
                title: "Could not remove product",
                text:
                    error.response?.data?.message ||
                    "Please try again.",
                confirmButtonColor: "#498520",
            });
        }
    };

    // =========================
    // COLOR / SIZE
    // =========================
    const handleOptionChange = async (
        item,
        option,
        value
    ) => {
        try {
            await updateCartOptions(item.productId, {
                [option]: value,
            });
        } catch (error) {
            console.error(
                "Cart option error:",
                error
            );

            await Swal.fire({
                icon: "error",
                title: "Could not update selection",
                text:
                    error.response?.data?.message ||
                    "Please try again.",
                confirmButtonColor: "#498520",
            });
        }
    };

    // =========================
    // LOADING
    // =========================
    if (userLoading || loading) {
        return (
            <section className="min-h-screen bg-gray-50 px-4 py-8 sm:py-10">
                <div className="mx-auto max-w-7xl">

                    <div className="mb-7">
                        <div className="h-8 w-40 animate-pulse bg-gray-200" />

                        <div className="mt-2 h-4 w-56 animate-pulse bg-gray-200" />
                    </div>

                    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">

                        <div className="space-y-4">
                            {Array.from({
                                length: 3,
                            }).map((_, index) => (
                                <div
                                    key={index}
                                    className="h-40 animate-pulse bg-white"
                                />
                            ))}
                        </div>

                        <div className="h-72 animate-pulse bg-white" />
                    </div>
                </div>
            </section>
        );
    }



    // =========================
    // SUBTOTAL & DELIVERY CHARGE
    // =========================
    const subtotal = cartItems.reduce(
        (total, item) => {
            return (
                total +
                getLinePrice(item.product) *
                    Number(item.quantity || 0)
            );
        },
        0
    );

    const isFreeShipping = subtotal > 5;
    const deliveryCharge = isFreeShipping ? 0 : globalDeliveryCharge;
    const total = subtotal + deliveryCharge;

    return (
        <section className="min-h-screen bg-gray-50 px-4 py-7 sm:py-10">
            <div className="mx-auto max-w-7xl">

                {/* =========================
                    HEADER
                ========================= */}
             <div className="mb-7 hidden flex-col gap-3 sm:flex sm:flex-row sm:items-end sm:justify-between">
    <div>
        <div className="flex items-center gap-2">
            <ShoppingBag
                size={25}
                className="text-[#498520]"
            />

            <h1 className="text-2xl font-bold tracking-tight text-gray-900 sm:text-3xl">
                Shopping Cart
            </h1>
        </div>

        <p className="mt-1 text-sm text-gray-500">
            Review your items before checkout.
        </p>
    </div>

    {cartItems.length > 0 && (
        <div className="w-fit border border-[#498520]/20 bg-[#498520]/10 px-4 py-2 text-sm font-medium text-[#498520]">
            {cartItems.length}{" "}
            {cartItems.length === 1 ? "item" : "items"}
        </div>
    )}
</div>

                {/* =========================
                    EMPTY CART
                ========================= */}
                {cartItems.length === 0 ? (
                   <section className="min-h-screen bg-gray-50 px-4">
    <div className="mx-auto flex min-h-screen max-w-7xl items-center justify-center">
        <div className="w-full max-w-xl border border-gray-100 bg-white px-6 py-16 text-center shadow-sm sm:py-20">

            <div className="mx-auto mb-5 flex h-20 w-20 items-center justify-center bg-[#498520]/10">
                <ShoppingBag
                    size={36}
                    className="text-[#498520]"
                />
            </div>

            <h2 className="text-xl font-bold text-gray-800 sm:text-2xl">
                Your cart is empty
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-gray-500">
                Looks like you haven't added
                anything to your cart yet.
                Explore our products and find
                something you love.
            </p>

            <Link
                to="/"
                className="mt-7 inline-flex items-center gap-2 bg-[#498520] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#3d701b]"
            >
                Start Shopping
                <ArrowRight size={17} />
            </Link>
        </div>
    </div>
</section>
                ) : (
                    <div>
                        {/* =========================
                            FREE SHIPPING PROGRESS BANNER
                        ========================= */}
                        <div className="mb-6  border border-[#498520]/25 bg-gradient-to-r from-emerald-50/90 via-green-50/80 to-emerald-50/90 p-4 shadow-xs">
                            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                                <div className="flex items-center gap-3">
                                    <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl transition-all ${
                                        isFreeShipping 
                                            ? "bg-[#498520] text-white shadow-sm" 
                                            : "bg-[#498520]/15 text-[#498520]"
                                    }`}>
                                        {isFreeShipping ? (
                                            <Sparkles size={22} className="animate-pulse" />
                                        ) : (
                                            <Truck size={22} />
                                        )}
                                    </div>
                                    <div>
                                        {isFreeShipping ? (
                                            <div>
                                                <div className="flex flex-wrap items-center gap-2">
                                                    <span className="text-base font-bold text-[#498520]">
                                                    You qualify for FREE Shipping!
                                                    </span>
                                                    <span className="rounded-full bg-[#498520]/15 px-2.5 py-0.5 text-xs font-semibold text-[#498520] border border-[#498520]/20">
                                                        Orders over €5
                                                    </span>
                                                </div>
                                                <p className="text-xs text-gray-600 mt-0.5">
                                                    Your order subtotal exceeds €5. Enjoy free delivery on us!
                                                </p>
                                            </div>
                                        ) : (
                                            <div>
                                                <p className="text-sm font-semibold text-gray-800">
                                                    Add <span className="text-[#498520] font-bold text-base">€{(5 - subtotal).toFixed(2)}</span> more to qualify for <span className="text-[#498520] font-bold">FREE Shipping!</span>
                                                </p>
                                                <p className="text-xs text-gray-500 mt-0.5">
                                                    Free shipping on all orders over 5 euros
                                                </p>
                                            </div>
                                        )}
                                    </div>
                                </div>
                                <div className="self-start sm:self-center">
                                    <span className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1 text-xs font-bold border shadow-2xs ${
                                        isFreeShipping
                                            ? "bg-[#498520] text-white border-[#498520]"
                                            : "bg-white text-[#498520] border-[#498520]/30"
                                    }`}>
                                        {isFreeShipping ? (
                                            <>
                                                <CheckCircle2 size={14} />
                                                <span>Free Shipping Unlocked</span>
                                            </>
                                        ) : (
                                            <span>{Math.min(100, Math.round((subtotal / 5) * 100))}% Completed</span>
                                        )}
                                    </span>
                                </div>
                            </div>
                            {/* Progress Bar Track */}
                            <div className="mt-3.5 h-2 w-full overflow-hidden rounded-full bg-gray-200/80">
                                <div
                                    className="h-full bg-gradient-to-r from-[#498520] to-emerald-500 transition-all duration-500 ease-out rounded-full"
                                    style={{ width: `${Math.min(100, (subtotal / 5) * 100)}%` }}
                                />
                            </div>
                        </div>

                        <div className="grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">

                        {/* =========================
                            CART ITEMS
                        ========================= */}
                        <div className="space-y-4">

                            {cartItems.map((item) => {
                                const product =
                                    item.product || {};

                                const image = getProductImage(item);

                                const unitPrice =
                                    getLinePrice(product);

                                const originalPrice =
                                    getOriginalPrice(
                                        product
                                    );

                                const hasDiscount =
                                    Number(
                                        product.discount || 0
                                    ) > 0 &&
                                    originalPrice >
                                        unitPrice;

                                const kg = isKgUnit(
                                    product.unit
                                );

                                const step = kg ? 0.5 : 1;

                                const minQty = 1;

                                const stock = Number(
                                    product.stock || 0
                                );

                                const quantity = Number(
                                    item.quantity || 0
                                );

                                const colors =
                                    product.hasColors
                                        ? product.colors || []
                                        : [];

                                const sizes =
                                    product.hasSizes
                                        ? product.sizes || []
                                        : [];

                                return (
                                    <div
                                        key={
                                            item._id ||
                                            item.productId
                                        }
                                        className="group border border-gray-100 bg-white p-3 shadow-sm transition hover:shadow-md sm:p-4"
                                    >
                                        <div className="flex gap-3 sm:gap-5">

                                            {/* =================
                                                IMAGE
                                            ================= */}
                                            <Link
                                                to={`/product/${item.productId}`}
                                                className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden bg-gray-50 sm:h-32 sm:w-32"
                                            >
                                                {image ? (
                                                    <img
                                                        src={image}
                                                        alt={
                                                            product.productName ||
                                                            "Product"
                                                        }
                                                        className="h-full w-full object-contain p-2 transition duration-300 group-hover:scale-105"
                                                    />
                                                ) : (
                                                    <div className="text-xs text-gray-400">
                                                        No image
                                                    </div>
                                                )}

                                                {hasDiscount && (
                                                    <span className="absolute left-0 top-0 bg-red-500 px-2 py-1 text-[10px] font-bold text-white">
                                                        -
                                                        {
                                                            product.discount
                                                        }
                                                        %
                                                    </span>
                                                )}
                                            </Link>

                                            {/* =================
                                                CONTENT
                                            ================= */}
                                            <div className="min-w-0 flex-1">

                                                {/* NAME */}
                                                <div className="flex items-start justify-between gap-2">

                                                    <div className="min-w-0">
                                                        <Link
                                                            to={`/product/${item.productId}`}
                                                            className="line-clamp-2 text-sm font-semibold leading-5 text-gray-800 transition hover:text-[#498520] sm:text-base"
                                                        >
                                                            {
                                                                product.productName
                                                            }
                                                        </Link>

                                                        {(item.color ||
                                                            item.size) && (
                                                            <p className="mt-1 text-xs text-gray-400">
                                                                {[
                                                                    item.color &&
                                                                        `Color: ${item.color}`,
                                                                    item.size &&
                                                                        `Size: ${item.size}`,
                                                                ]
                                                                    .filter(
                                                                        Boolean
                                                                    )
                                                                    .join(
                                                                        " • "
                                                                    )}
                                                            </p>
                                                        )}
                                                    </div>

                                                    {/* REMOVE */}
                                                    <button
                                                        type="button"
                                                        onClick={() =>
                                                            handleRemove(
                                                                item
                                                            )
                                                        }
                                                        className="flex h-8 w-8 shrink-0 items-center justify-center text-gray-400 transition hover:bg-red-50 hover:text-red-500"
                                                        aria-label="Remove from cart"
                                                    >
                                                        <Trash2
                                                            size={16}
                                                        />
                                                    </button>
                                                </div>

                                                {/* =================
                                                    PRICE
                                                ================= */}
                                                <div className="mt-2 flex flex-wrap items-center gap-2">

                                                    <span className="text-base font-bold text-[#498520]">
                                                        €
                                                        {unitPrice.toFixed(
                                                            2
                                                        )}
                                                    </span>

                                                    {hasDiscount && (
                                                        <span className="text-xs text-gray-400 line-through">
                                                            €
                                                            {originalPrice.toFixed(
                                                                2
                                                            )}
                                                        </span>
                                                    )}

                                                    {kg && (
                                                        <span className="text-xs text-gray-400">
                                                            / kg
                                                        </span>
                                                    )}
                                                </div>

                                                {/* =================
                                                    OPTIONS
                                                ================= */}
                                                {(colors.length >
                                                    0 ||
                                                    sizes.length >
                                                        0) && (
                                                    <div className="mt-3 flex flex-wrap gap-3">

                                                        {/* COLOR */}
                                                        {colors.length >
                                                            0 && (
                                                            <label className="flex items-center gap-2 border border-gray-200 bg-gray-50 px-2 py-1.5">

                                                                <span className="text-[11px] font-medium text-gray-500">
                                                                    Color
                                                                </span>

                                                                <select
                                                                    value={
                                                                        item.color ||
                                                                        colors[0]
                                                                    }
                                                                    onChange={(
                                                                        event
                                                                    ) =>
                                                                        handleOptionChange(
                                                                            item,
                                                                            "color",
                                                                            event
                                                                                .target
                                                                                .value
                                                                        )
                                                                    }
                                                                    className="max-w-28 bg-transparent text-xs font-medium text-gray-700 outline-none"
                                                                    aria-label={`Select color for ${product.productName}`}
                                                                >
                                                                    {colors.map(
                                                                        (
                                                                            color
                                                                        ) => (
                                                                            <option
                                                                                key={
                                                                                    color
                                                                                }
                                                                                value={
                                                                                    color
                                                                                }
                                                                            >
                                                                                {
                                                                                    color
                                                                                }
                                                                            </option>
                                                                        )
                                                                    )}
                                                                </select>
                                                            </label>
                                                        )}

                                                        {/* SIZE */}
                                                        {sizes.length >
                                                            0 && (
                                                            <label className="flex items-center gap-2 border border-gray-200 bg-gray-50 px-2 py-1.5">

                                                                <span className="text-[11px] font-medium text-gray-500">
                                                                    Size
                                                                </span>

                                                                <select
                                                                    value={
                                                                        item.size ||
                                                                        sizes[0]
                                                                    }
                                                                    onChange={(
                                                                        event
                                                                    ) =>
                                                                        handleOptionChange(
                                                                            item,
                                                                            "size",
                                                                            event
                                                                                .target
                                                                                .value
                                                                        )
                                                                    }
                                                                    className="max-w-28 bg-transparent text-xs font-medium text-gray-700 outline-none"
                                                                    aria-label={`Select size for ${product.productName}`}
                                                                >
                                                                    {sizes.map(
                                                                        (
                                                                            size
                                                                        ) => (
                                                                            <option
                                                                                key={
                                                                                    size
                                                                                }
                                                                                value={
                                                                                    size
                                                                                }
                                                                            >
                                                                                {
                                                                                    size
                                                                                }
                                                                            </option>
                                                                        )
                                                                    )}
                                                                </select>
                                                            </label>
                                                        )}
                                                    </div>
                                                )}

                                                {/* =================
                                                    QUANTITY + TOTAL
                                                ================= */}
                                                <div className="mt-4 flex flex-wrap items-center justify-between gap-3">

                                                    {/* QUANTITY */}
                                                    <div className="flex items-center border border-gray-200 bg-gray-50">

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleQuantity(
                                                                    item,
                                                                    Number(
                                                                        (
                                                                            quantity -
                                                                            step
                                                                        ).toFixed(
                                                                            2
                                                                        )
                                                                    )
                                                                )
                                                            }
                                                            disabled={
                                                                quantity <=
                                                                minQty
                                                            }
                                                            className="flex h-9 w-9 items-center justify-center text-gray-600 transition hover:bg-white hover:text-[#498520] disabled:cursor-not-allowed disabled:opacity-30"
                                                            aria-label="Decrease quantity"
                                                        >
                                                            <Minus
                                                                size={14}
                                                            />
                                                        </button>

                                                        <span className="min-w-16 border-x border-gray-200 px-2 text-center text-xs font-semibold text-gray-800">
                                                            {kg
                                                                ? `${quantity} kg`
                                                                : quantity}
                                                        </span>

                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                handleQuantity(
                                                                    item,
                                                                    Number(
                                                                        (
                                                                            quantity +
                                                                            step
                                                                        ).toFixed(
                                                                            2
                                                                        )
                                                                    )
                                                                )
                                                            }
                                                            disabled={
                                                                stock >
                                                                    0 &&
                                                                quantity >=
                                                                    stock
                                                            }
                                                            className="flex h-9 w-9 items-center justify-center text-gray-600 transition hover:bg-white hover:text-[#498520] disabled:cursor-not-allowed disabled:opacity-30"
                                                            aria-label="Increase quantity"
                                                        >
                                                            <Plus
                                                                size={14}
                                                            />
                                                        </button>
                                                    </div>

                                                    {/* TOTAL */}
                                                    <div className="text-right">

                                                        <p className="text-[11px] text-gray-400">
                                                            Item total
                                                        </p>

                                                        <p className="text-base font-bold text-gray-900">
                                                            €
                                                            {(
                                                                unitPrice *
                                                                quantity
                                                            ).toFixed(
                                                                2
                                                            )}
                                                        </p>
                                                    </div>
                                                </div>
                                            </div>
                                        </div>
                                    </div>
                                );
                            })}
                        </div>

                        {/* =========================
                            ORDER SUMMARY
                        ========================= */}
                        <aside className="sticky top-5 border border-gray-100 bg-white p-5 shadow-sm sm:p-6">

                            <h2 className="text-lg font-bold text-gray-900">
                                Order Summary
                            </h2>

                            <p className="mt-1 text-xs text-gray-400">
                                Your order details
                            </p>

                            {/* FREE SHIPPING BANNER */}
                            <div className={`mt-4 rounded-xl border p-3.5 text-xs transition-all ${
                                isFreeShipping 
                                    ? "border-[#498520]/30 bg-emerald-50/60 text-emerald-950" 
                                    : "border-[#498520]/20 bg-[#498520]/5 text-gray-800"
                            }`}>
                                {isFreeShipping ? (
                                    <div className="space-y-1">
                                        <div className="flex items-center gap-1.5 font-bold text-[#498520] text-sm">
                                            <span>You qualify for FREE Shipping!</span>
                                        </div>
                                        <div className="flex items-center justify-between text-[11px] text-gray-600 pt-0.5">
                                            <span>Orders over €5 qualify</span>
                                            <span className="font-bold text-[#498520]">€0.00 Shipping</span>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="space-y-1.5">
                                        <div className="flex items-center justify-between font-semibold">
                                            <span className="flex items-center gap-1.5 text-gray-800">
                                                <Truck size={15} className="text-[#498520]" />
                                                <span>Add <strong className="text-[#498520]">€{(5 - subtotal).toFixed(2)}</strong> for FREE Shipping</span>
                                            </span>
                                        </div>
                                        <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
                                            <div
                                                className="h-full bg-[#498520] transition-all duration-300 rounded-full"
                                                style={{ width: `${Math.min(100, (subtotal / 5) * 100)}%` }}
                                            />
                                        </div>
                                        <p className="text-[11px] text-gray-500">
                                            Free shipping on orders over 5 euros
                                        </p>
                                    </div>
                                )}
                            </div>

                            <div className="my-5 h-px bg-gray-100" />

                            {/* ITEMS & DELIVERY */}
                            <div className="space-y-3 text-sm">

                                <div className="flex items-center justify-between text-gray-500">
                                    <span>
                                        Subtotal ({cartItems.length} {cartItems.length === 1 ? "item" : "items"})
                                    </span>

                                    <span className="font-medium text-gray-800">
                                        €
                                        {subtotal.toFixed(
                                            2
                                        )}
                                    </span>
                                </div>

                                <div className="flex items-center justify-between text-gray-500">
                                    <span>Delivery Charge</span>

                                    <span className="font-medium text-gray-800">
                                        {isFreeShipping ? (
                                            <span className="font-bold text-[#498520]">FREE</span>
                                        ) : (
                                            `€${deliveryCharge.toFixed(2)}`
                                        )}
                                    </span>
                                </div>
                            </div>

                            <div className="my-5 h-px bg-gray-100" />

                            {/* TOTAL */}
                            <div className="flex items-center justify-between">

                                <span className="text-base font-semibold text-gray-800">
                                    Total
                                </span>

                                <span className="text-xl font-bold text-[#498520]">
                                    €
                                    {total.toFixed(2)}
                                </span>
                            </div>

                            {/* CHECKOUT */}
                            <button
                                type="button"
                                onClick={() =>
                                    navigate("/checkout", {
                                        state: {
                                            fromCart: true,
                                            source: "cart",
                                        },
                                    })
                                }
                                className="mt-5 flex h-12 w-full items-center justify-center gap-2 bg-[#498520] px-4 text-sm font-bold text-white shadow-sm transition hover:bg-[#3d701b] active:scale-[0.99]"
                            >
                                Proceed to Checkout

                                <ArrowRight size={17} />
                            </button>

                            {/* =================
                                BENEFITS
                            ================= */}
                            <div className="mt-6 space-y-3 border-t border-gray-100 pt-5">

                                {/* DELIVERY */}
                                <div className="flex items-center gap-3">

                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#498520]/10">
                                        <Truck
                                            size={17}
                                            className="text-[#498520]"
                                        />
                                    </div>

                                    <div>
                                        <p className="text-xs font-semibold text-gray-700">
                                            Fast Delivery
                                        </p>

                                        <p className="text-[11px] text-gray-400">
                                            Delivered safely to your door
                                        </p>
                                    </div>
                                </div>

                                {/* SECURITY */}
                                <div className="flex items-center gap-3">

                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#498520]/10">
                                        <ShieldCheck
                                            size={17}
                                            className="text-[#498520]"
                                        />
                                    </div>

                                    <div>
                                        <p className="text-xs font-semibold text-gray-700">
                                            Secure Checkout
                                        </p>

                                        <p className="text-[11px] text-gray-400">
                                            Your payment is protected
                                        </p>
                                    </div>
                                </div>

                                {/* QUALITY */}
                                <div className="flex items-center gap-3">

                                    <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#498520]/10">
                                        <PackageCheck
                                            size={17}
                                            className="text-[#498520]"
                                        />
                                    </div>

                                    <div>
                                        <p className="text-xs font-semibold text-gray-700">
                                            Quality Products
                                        </p>

                                        <p className="text-[11px] text-gray-400">
                                            Carefully selected for you
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </aside>
                    </div>
                </div>
            )}
            </div>
        </section>
    );
};

export default Cart;

