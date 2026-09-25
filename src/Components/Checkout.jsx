import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";
import scanner from "../assets/CheakOut/paypalScan.jpeg";

import {
    ArrowLeft,
    CheckCircle2,
    MapPin,
    ShieldCheck,
    ShoppingBag,
    User,
    Mail,
    Phone,
    Pencil,
} from "lucide-react";

import useCart from "../Hooks/useCart";
import useUser from "../Hooks/useUser";

const API = "https://api.kolystore.com";

// ============================================================
// PAYPAL LOGO
// ============================================================
const paypalLogo =
    "https://i.ibb.co.com/W4BV1DVQ/Chat-GPT-Image-Sep-10-2026-10-25-01-AM.png";

// ============================================================
// PRODUCT PRICE
// ============================================================
const getLinePrice = (product) => {
    const discount = Number(product?.discount || 0);

    const discountedPrice = Number(
        product?.discountedPrice || 0
    );

    if (
        discount > 0 &&
        discountedPrice > 0
    ) {
        return discountedPrice;
    }

    return Number(product?.price || 0);
};

// ============================================================
// PRODUCT IMAGE RESOLVER
// ============================================================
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

// ============================================================
// CHECKOUT
// ============================================================
const Checkout = () => {
    const navigate = useNavigate();
    const location = useLocation();

    const {
        user,
        loading: userLoading,
        refetchUser,
    } = useUser();

    const {
        cartItems,
        loading: cartLoading,
        refetchCart,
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

    // ========================================================
    // SINGLE PRODUCT
    // ========================================================
    const singleItems =
        location.state?.source === "single"
            ? location.state.items || []
            : [];

    // ========================================================
    // ORDER SOURCE
    // ========================================================
    const source =
        singleItems.length > 0
            ? "single"
            : "cart";

    // ========================================================
    // ITEMS
    // ========================================================
    const items =
        source === "single"
            ? singleItems
            : cartItems;

    // ========================================================
    // PAYMENT
    // ========================================================
    const paymentMethod = "paypal";

    const [transactionId, setTransactionId] =
        useState("");

    // ========================================================
    // PAYPAL SCANNER MODAL
    // ========================================================
    const [openScanner, setOpenScanner] =
        useState(false);

    // ========================================================
    // SUBMITTING
    // ========================================================
    const [submitting, setSubmitting] =
        useState(false);

    // ========================================================
    // ADDRESS MODE
    // true  = user has saved address
    // false = no saved address
    // ========================================================
    const [hasSavedAddress, setHasSavedAddress] =
        useState(false);

    // ========================================================
    // EDIT ADDRESS
    // ========================================================
    const [editingAddress, setEditingAddress] =
        useState(false);

    // ========================================================
    // FORM
    // ========================================================
    const [form, setForm] = useState({
        name: "",
        email: "",
        phone: "",
        address: "",
    });

    // ========================================================
    // LOAD USER DATA
    // ========================================================
    useEffect(() => {
        if (!user) {
            return;
        }

        const savedAddress =
            String(user?.address || "").trim();

        setForm({
            name: user?.name || "",
            email: user?.email || "",
            phone:
                user?.phone ||
                user?.mobile ||
                user?.phoneNumber ||
                "",
            address: savedAddress,
        });

        if (savedAddress) {
            setHasSavedAddress(true);
            setEditingAddress(false);
        } else {
            setHasSavedAddress(false);
            setEditingAddress(true);
        }
    }, [user]);

    // ========================================================
    // PREVENT MANUAL URL ACCESS & EMPTY CHECKOUT REDIRECT
    // ========================================================
    useEffect(() => {
        if (cartLoading || userLoading) {
            return;
        }

        const isManualNavigation =
            !location.state ||
            (!location.state.fromCart &&
                location.state.source !== "single");

        const hasNoItems = items.length === 0;

        if (isManualNavigation || hasNoItems) {
            navigate(
                cartItems.length > 0 ? "/cart" : "/all-products",
                {
                    replace: true,
                }
            );
        }
    }, [
        cartLoading,
        userLoading,
        location.state,
        items.length,
        cartItems.length,
        navigate,
    ]);

    // ========================================================
    // SUBTOTAL & DELIVERY CHARGE
    // ========================================================
    const subtotal = useMemo(() => {
        return items.reduce(
            (total, item) => {
                return (
                    total +
                    getLinePrice(item.product) *
                        Number(item.quantity || 0)
                );
            },
            0
        );
    }, [items]);

    const isFreeShipping = subtotal > 5;

    const deliveryCharge = isFreeShipping ? 0 : globalDeliveryCharge;

    const total = Number(
        (subtotal + deliveryCharge).toFixed(2)
    );

    // ========================================================
    // CLOSE SCANNER WITH ESCAPE
    // ========================================================
    useEffect(() => {
        if (!openScanner) {
            return;
        }

        const handleEscape = (event) => {
            if (event.key === "Escape") {
                setOpenScanner(false);
            }
        };

        document.addEventListener(
            "keydown",
            handleEscape
        );

        return () => {
            document.removeEventListener(
                "keydown",
                handleEscape
            );
        };
    }, [openScanner]);

    // ========================================================
    // INPUT CHANGE
    // ========================================================
    const handleChange = (event) => {
        const {
            name,
            value,
        } = event.target;

        setForm((current) => ({
            ...current,
            [name]: value,
        }));
    };

    // ========================================================
    // PLACE ORDER
    // ========================================================
    const handlePlaceOrder = async (
        event
    ) => {
        event.preventDefault();

        // ----------------------------------------------------
        // NO PRODUCTS
        // ----------------------------------------------------
        if (items.length === 0) {
            await Swal.fire({
                icon: "warning",
                title: "No products",
                text: "There are no products to checkout.",
                confirmButtonColor: "#498520",
            });

            return;
        }

        // ----------------------------------------------------
        // ADDRESS
        // ----------------------------------------------------
        const address =
            String(
                form.address || ""
            ).trim();

        if (!address) {
            await Swal.fire({
                icon: "warning",
                title: "Address required",
                text: "Please enter your delivery address.",
                confirmButtonColor: "#498520",
            });

            return;
        }

        // ----------------------------------------------------
        // TRANSACTION ID
        // ----------------------------------------------------
        if (!transactionId.trim()) {
            await Swal.fire({
                icon: "warning",
                title: "Transaction ID required",
                text: "Please enter your PayPal transaction ID after completing the payment.",
                confirmButtonColor: "#498520",
            });

            return;
        }

        try {
            setSubmitting(true);

            // =================================================
            // SEND ORDER
            // DO NOT SEND USER ID
            // DO NOT SEND NAME/EMAIL/PHONE
            //
            // BACKEND WILL QUERY USER USING userId
            // =================================================
            const token =
                localStorage.getItem("access-token") ||
                localStorage.getItem("token");

            const config = {
                withCredentials: true,
                headers: {},
            };

            if (token) {
                config.headers.Authorization = `Bearer ${token}`;
            }

            const response =
                await axios.post(
                    `${API}/orders`,
                    {
                        source,

                        paymentMethod,

                        payment: {
                            transactionId:
                                transactionId.trim(),
                        },

                        // Only single product needs
                        // items from frontend.
                        items:
                            source === "single"
                                ? items.map(
                                      (item) => ({
                                          productId:
                                              item.productId,

                                          quantity:
                                              item.quantity,

                                          color:
                                              item.color ||
                                              "",

                                          size:
                                              item.size ||
                                              "",
                                      })
                                  )
                                : undefined,

                        // Manual address only
                        // Backend can use this if
                        // user changed/entered address.
                        address,
                    },
                    config
                );

            // =================================================
            // REFRESH USER + CART
            // =================================================
            await Promise.all([
                refetchUser(),
                refetchCart(),
            ]);

            // =================================================
            // SUCCESS -> REDIRECT TO SUCCESS PAGE
            // =================================================
            const placedOrderId =
                response.data?.orderId ||
                response.data?.order?.orderId ||
                response.data?.order?._id ||
                "";

            await Swal.fire({
                icon: "success",
                title: "Order Placed Successfully!",
                text: `Order ${placedOrderId} has been placed. Redirecting to confirmation page...`,
                confirmButtonColor: "#498520",
                confirmButtonText: "Continue",
                timer: 1800,
                timerProgressBar: true,
            });

            navigate("/success", {
                state: {
                    orderId: placedOrderId,
                    order: response.data?.order || response.data,
                    total: total,
                    subtotal: subtotal,
                    deliveryCharge: deliveryCharge,
                    itemsCount: items.length,
                },
                replace: true,
            });
        } catch (error) {
            console.error(
                "Checkout Error:",
                error
            );

            await Swal.fire({
                icon: "error",
                title: "Could not place order",

                text:
                    error.response?.data
                        ?.message ||
                    "Something went wrong. Please try again.",

                confirmButtonColor:
                    "#498520",
            });
        } finally {
            setSubmitting(false);
        }
    };

    // ========================================================
    // LOADING
    // ========================================================
    if (
        userLoading ||
        cartLoading
    ) {
        return (
            <main className="min-h-screen bg-gray-50 px-4 py-8 sm:py-10">
                <div className="mx-auto grid max-w-7xl gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">

                    <div className="h-[650px] animate-pulse  bg-white" />

                    <div className="h-96 animate-pulse  bg-white" />

                </div>
            </main>
        );
    }

    // ========================================================
    // NOT LOGGED IN
    // ========================================================
    if (!user) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">

                <div className="w-full max-w-md  border border-gray-100 bg-white p-8 text-center shadow-sm">

                    <ShoppingBag
                        className="mx-auto text-[#498520]"
                        size={42}
                    />

                    <h1 className="mt-4 text-xl font-bold text-gray-900">
                        Login to checkout
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Please login to continue with your order.
                    </p>

                    <Link
                        to="/login"
                        state={{ from: "/checkout" }}
                        className="mt-6 inline-flex h-11 items-center bg-[#498520] px-6 text-sm font-semibold text-white transition hover:bg-[#3d701b]"
                    >
                        Login
                    </Link>

                </div>

            </main>
        );
    }

    // ========================================================
    // EMPTY CART
    // ========================================================
    if (items.length === 0) {
        return (
            <main className="flex min-h-screen items-center justify-center bg-gray-50 px-4">

                <div className="w-full max-w-md  border border-gray-100 bg-white p-8 text-center shadow-sm">

                    <ShoppingBag
                        className="mx-auto text-[#498520]"
                        size={42}
                    />

                    <h1 className="mt-4 text-xl font-bold text-gray-900">
                        Nothing to checkout
                    </h1>

                    <p className="mt-2 text-sm text-gray-500">
                        Your cart does not contain any products.
                    </p>

                    <Link
                        to="/"
                        className="mt-6 inline-flex text-sm font-semibold text-[#498520] hover:underline"
                    >
                        Continue shopping
                    </Link>

                </div>

            </main>
        );
    }

    // ========================================================
    // MAIN UI
    // ========================================================
    return (
        <main className="min-h-screen bg-gray-50 px-4 py-7 sm:py-10">

            <div className="mx-auto w-full max-w-7xl">

                {/* =================================================
                    BACK BUTTON
                ================================================== */}
                <button
                    type="button"
                    onClick={() =>
                        navigate(
                            source === "cart"
                                ? "/cart"
                                : -1
                        )
                    }
                    className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-[#498520]"
                >
                    <ArrowLeft size={17} />
                    Back
                </button>

                {/* =================================================
                    GRID
                ================================================== */}
                <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">

                    {/* =================================================
                        LEFT
                    ================================================= */}
                    <form
                        onSubmit={
                            handlePlaceOrder
                        }
                        className=" border border-gray-100 bg-white p-5 shadow-sm sm:p-7"
                    >

                        {/* =================================================
                            HEADER
                        ================================================= */}
                        <div className="flex items-center gap-3 border-b border-gray-100 pb-5">

                            <div className="flex h-11 w-11 items-center justify-center  bg-[#498520]/10 text-[#498520]">
                                <ShoppingBag size={21} />
                            </div>

                            <div>
                                <h1 className="text-xl font-bold text-gray-900">
                                    Checkout
                                </h1>

                                <p className="mt-1 text-sm text-gray-500">
                                    Delivery and payment details
                                </p>
                            </div>

                        </div>

                        {/* =================================================
                            CUSTOMER INFORMATION
                        ================================================== */}
                        <section className="mt-7">

                            <h2 className="text-base font-bold text-gray-900">
                                Customer information
                            </h2>

                            <p className="mt-1 text-xs text-gray-500">
                                Your profile information is automatically filled in.
                            </p>

                            <div className="mt-5 grid gap-4 sm:grid-cols-2">

                                {/* NAME */}
                                <label className="text-sm font-medium text-gray-700">

                                    Full name

                                    <div className="relative mt-2">

                                        <User
                                            size={17}
                                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                        />

                                        <input
                                            readOnly
                                            disabled
                                            type="text"
                                            name="name"
                                            value={
                                                form.name
                                            }
                                            className="h-11 w-full border border-gray-300 bg-gray-100 pl-10 pr-3 text-sm text-gray-500 cursor-not-allowed outline-none select-none"
                                        />

                                    </div>

                                </label>

                                {/* EMAIL */}
                                <label className="text-sm font-medium text-gray-700">

                                    Email address

                                    <div className="relative mt-2">

                                        <Mail
                                            size={17}
                                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                        />

                                        <input
                                            readOnly
                                            disabled
                                            type="email"
                                            name="email"
                                            value={
                                                form.email
                                            }
                                            className="h-11 w-full border border-gray-300 bg-gray-100 pl-10 pr-3 text-sm text-gray-500 cursor-not-allowed outline-none select-none"
                                        />

                                    </div>

                                </label>

                                {/* PHONE */}
                                <label className="text-sm font-medium text-gray-700 sm:col-span-2">

                                    Phone number

                                    <div className="relative mt-2">

                                        <Phone
                                            size={17}
                                            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                                        />

                                        <input
                                            readOnly
                                            disabled
                                            type="tel"
                                            name="phone"
                                            value={
                                                form.phone
                                            }
                                            className="h-11 w-full border border-gray-300 bg-gray-100 pl-10 pr-3 text-sm text-gray-500 cursor-not-allowed outline-none select-none"
                                        />

                                    </div>

                                </label>

                            </div>

                        </section>

                        {/* =================================================
                            DELIVERY ADDRESS
                        ================================================== */}
                        <section className="mt-8 border-t border-gray-100 pt-7">

                            <div className="flex items-start justify-between gap-4">

                                <div>

                                    <div className="flex items-center gap-2">

                                        <MapPin
                                            size={18}
                                            className="text-[#498520]"
                                        />

                                        <h2 className="text-base font-bold text-gray-900">
                                            Delivery address
                                        </h2>

                                    </div>

                                    <p className="mt-1 text-xs text-gray-500">
                                        {hasSavedAddress
                                            ? "Your saved profile address is being used."
                                            : "No saved address found. Please enter your address."}
                                    </p>

                                </div>

                                {/* EDIT BUTTON */}
                                {hasSavedAddress &&
                                    !editingAddress && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setEditingAddress(
                                                    true
                                                )
                                            }
                                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#498520] hover:underline"
                                        >
                                            <Pencil size={13} />
                                            Change
                                        </button>
                                    )}

                            </div>

                            {/* =================================================
                                SAVED ADDRESS
                            ================================================== */}
                            {hasSavedAddress &&
                            !editingAddress ? (
                                <div className="mt-5  border border-[#498520]/30 bg-[#498520]/5 p-4">

                                    <div className="flex items-start gap-3">

                                        <CheckCircle2
                                            size={18}
                                            className="mt-0.5 shrink-0 text-[#498520]"
                                        />

                                        <div>

                                            <p className="text-xs font-semibold uppercase tracking-wide text-[#498520]">
                                                Saved address
                                            </p>

                                            <p className="mt-2 text-sm leading-6 text-gray-700">
                                                {
                                                    form.address
                                                }
                                            </p>

                                        </div>

                                    </div>

                                </div>
                            ) : (

                                /* =================================================
                                    MANUAL ADDRESS
                                ================================================== */
                                <div className="mt-5">

                                    <label className="text-sm font-medium text-gray-700">

                                        Enter delivery address

                                        <textarea
                                            required
                                            name="address"
                                            value={
                                                form.address
                                            }
                                            onChange={
                                                handleChange
                                            }
                                            rows={5}
                                            placeholder="House number, street, city, postal code..."
                                            className="mt-2 w-full resize-y  border border-gray-300 px-4 py-3 text-sm leading-6 outline-none transition focus:border-[#498520] focus:ring-2 focus:ring-[#498520]/10"
                                        />

                                    </label>

                                    {hasSavedAddress && (
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setEditingAddress(
                                                    false
                                                )
                                            }
                                            className="mt-3 text-xs font-semibold text-[#498520] hover:underline"
                                        >
                                            Use saved address
                                        </button>
                                    )}

                                </div>

                            )}

                        </section>

                        {/* =================================================
                            PAYMENT
                        ================================================== */}
                        <section className="mt-8 border-t border-gray-100 pt-7">

                            <h2 className="text-base font-bold text-gray-900">
                                Payment method
                            </h2>

                            <p className="mt-1 text-xs text-gray-500">
                                Pay securely using PayPal.
                            </p>

                            <div className="mt-5  border border-[#0070ba]/20 bg-[#0070ba]/5 p-5">

                                <div className="flex items-center gap-3">

                                    {/* PAYPAL LOGO */}
                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden  border border-gray-200 bg-white">
                                        <img
                                            src={paypalLogo}
                                            alt="PayPal"
                                            className="h-full w-full object-contain p-1.5"
                                        />
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-bold text-gray-900">
                                            PayPal payment
                                        </h3>

                                        <p className="mt-1 text-xs text-gray-500">
                                            Send payment to{" "}
                                            <span className="font-semibold text-gray-800">
                                                jafarcybd@gmail.com
                                            </span>
                                        </p>
                                    </div>

                                </div>

                                <div className="mt-5 grid gap-5 sm:grid-cols-[150px_minmax(0,1fr)] sm:items-center">

                                    {/* PAYPAL QR CODE */}
                                    <div className="flex justify-center">
                                        <button
                                            type="button"
                                            onClick={() =>
                                                setOpenScanner(true)
                                            }
                                            className="group cursor-pointer bg-white p-2"
                                            aria-label="Open PayPal QR code"
                                        >
                                            <img
                                                src={scanner}
                                                alt="PayPal payment QR code"
                                                className="w-40 border border-gray-300 bg-white p-2 transition-transform duration-200 group-hover:scale-105"
                                            />

                                            <p className="mt-2 text-center text-[11px] font-medium text-gray-500">
                                                Click to enlarge
                                            </p>
                                        </button>
                                    </div>

                                    <div>

                                        <p className="text-xs leading-5 text-gray-600">
                                            Scan the QR code to pay with PayPal. After payment, enter the transaction ID below so we can verify your order.
                                        </p>

                                        <label className="mt-4 block text-sm font-medium text-gray-700">

                                            PayPal transaction ID

                                            <input
                                                required
                                                type="text"
                                                value={
                                                    transactionId
                                                }
                                                onChange={(event) =>
                                                    setTransactionId(
                                                        event.target.value
                                                    )
                                                }
                                                placeholder="Enter your transaction ID"
                                                className="mt-2 h-11 w-full  border border-gray-300 px-3 text-sm outline-none transition focus:border-[#498520] focus:ring-2 focus:ring-[#498520]/10"
                                            />

                                        </label>

                                    </div>

                                </div>

                            </div>

                        </section>

                        {/* =================================================
                            MOBILE TOTAL
                        ================================================== */}
                        <div className="mt-8 border-t border-gray-100 pt-6 lg:hidden">

                            <div className="flex items-center justify-between">

                                <span className="text-base font-bold text-gray-900">
                                    Total
                                </span>

                                <span className="text-xl font-bold text-[#498520]">
                                    EUR {total.toFixed(2)}
                                </span>

                            </div>

                        </div>

                        {/* =================================================
                            SUBMIT BUTTON
                        ================================================== */}
                        <button
                            disabled={
                                submitting
                            }
                            type="submit"
                            className="mt-6 flex h-12 w-full items-center justify-center gap-2  bg-[#498520] px-4 text-sm font-bold text-white transition hover:bg-[#3d701b] disabled:cursor-not-allowed disabled:opacity-60"
                        >

                            {submitting
                                ? "Placing order..."
                                : "Place PayPal Order"}

                            {!submitting && (
                                <CheckCircle2
                                    size={18}
                                />
                            )}

                        </button>

                    </form>

                    {/* =================================================
                        ORDER SUMMARY
                    ================================================== */}
                    <aside className="sticky top-5  border border-gray-100 bg-white p-5 shadow-sm sm:p-6">

                        <h2 className="text-lg font-bold text-gray-900">
                            Order summary
                        </h2>

                        {/* =================================================
                            ITEMS
                        ================================================== */}
                        <div className="mt-5 space-y-4">

                            {items.map(
                                (item) => {
                                    const product =
                                        item.product ||
                                        {};

                                    const lineTotal =
                                        getLinePrice(
                                            product
                                        ) *
                                        Number(
                                            item.quantity ||
                                                0
                                        );

                                    const image = getProductImage(item);
                                    const productName =
                                        product.productName ||
                                        product.name ||
                                        item.productName ||
                                        item.name ||
                                        "Product";

                                    return (
                                        <div
                                            key={`${item.productId || item._id}-${item.color}-${item.size}`}
                                            className="flex gap-3"
                                        >

                                            <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden bg-gray-50 border border-gray-100 rounded">

                                                {image ? (
                                                    <img
                                                        src={
                                                            image
                                                        }
                                                        alt={
                                                            productName
                                                        }
                                                        className="h-full w-full object-contain p-1"
                                                    />
                                                ) : (
                                                    <ShoppingBag
                                                        size={
                                                            20
                                                        }
                                                        className="text-gray-400"
                                                    />
                                                )}

                                            </div>

                                            <div className="min-w-0 flex-1">

                                                <p className="line-clamp-2 text-sm font-semibold text-gray-800">
                                                    {
                                                        productName
                                                    }
                                                </p>

                                                <p className="mt-1 text-xs text-gray-500">

                                                    Qty:{" "}
                                                    {
                                                        item.quantity
                                                    }

                                                    {item.color &&
                                                        ` | ${item.color}`}

                                                    {item.size &&
                                                        ` | ${item.size}`}

                                                </p>

                                            </div>

                                            <p className="shrink-0 text-sm font-bold text-gray-800">
                                                EUR{" "}
                                                {lineTotal.toFixed(
                                                    2
                                                )}
                                            </p>

                                        </div>
                                    );
                                }
                            )}

                        </div>

                        {/* =================================================
                            PRICE BREAKDOWN
                        ================================================== */}
                        <div className="my-5 h-px bg-gray-100" />

                        <div className="space-y-2 text-sm">

                            <div className="flex items-center justify-between text-gray-500">
                                <span>Subtotal</span>

                                <span className="font-semibold text-gray-900">
                                    EUR {subtotal.toFixed(2)}
                                </span>
                            </div>

                            <div className="flex items-center justify-between text-gray-500">
                                <span>Delivery charge</span>

                                <span className="font-semibold text-gray-900">
                                    {isFreeShipping ? (
                                        <span className="font-bold text-[#498520]">FREE</span>
                                    ) : (
                                        `EUR ${deliveryCharge.toFixed(2)}`
                                    )}
                                </span>
                            </div>

                        </div>

                        <div className="my-5 h-px bg-gray-100" />

                        {/* =================================================
                            TOTAL
                        ================================================== */}
                        <div className="flex items-center justify-between">

                            <span className="text-base font-bold text-gray-900">
                                Total
                            </span>

                            <span className="text-xl font-bold text-[#498520]">
                                EUR{" "}
                                {total.toFixed(
                                    2
                                )}
                            </span>

                        </div>

                        {/* =================================================
                            PAYMENT
                        ================================================== */}
                        <div className="mt-5  bg-gray-50 p-3">

                            <div className="flex items-center justify-between">

                                <span className="text-xs text-gray-500">
                                    Payment
                                </span>

                                <span className="flex items-center gap-2 text-sm font-semibold text-gray-800">

                                    <span className="flex h-6 w-6 items-center justify-center overflow-hidden  bg-white">
                                        <img
                                            src={paypalLogo}
                                            alt="PayPal"
                                            className="h-full w-full object-contain p-1"
                                        />
                                    </span>

                                    PayPal

                                </span>

                            </div>

                        </div>

                        {/* =================================================
                            SECURITY
                        ================================================== */}
                        <div className="mt-5 flex gap-3 border-t border-gray-100 pt-4">

                            <ShieldCheck
                                size={19}
                                className="shrink-0 text-[#498520]"
                            />

                            <p className="text-xs leading-5 text-gray-500">
                                Your order is securely linked
                                to your account. Payment remains
                                pending until it is confirmed.
                            </p>

                        </div>

                    </aside>

                </div>

            </div>

            {/* ========================================================
                PAYPAL QR CODE MODAL
            ======================================================== */}
            {openScanner && (
                <div
                    role="dialog"
                    aria-modal="true"
                    aria-label="PayPal QR code"
                    onClick={() => setOpenScanner(false)}
                    className="fixed inset-0 z-[9999] flex items-center justify-center bg-black/80 p-4"
                >
                    <div
                        onClick={(event) =>
                            event.stopPropagation()
                        }
                        className="relative w-full max-w-lg border border-gray-200 bg-white p-4 shadow-2xl sm:p-6"
                    >
                        {/* CLOSE BUTTON */}
                        <button
                            type="button"
                            onClick={() =>
                                setOpenScanner(false)
                            }
                            aria-label="Close QR code"
                            className="absolute right-3 top-3 z-10 flex h-9 w-9 items-center justify-center border border-gray-300 bg-white text-2xl leading-none text-gray-700 transition hover:bg-gray-100"
                        >
                            ×
                        </button>

                        {/* MODAL HEADER */}
                        <div className="border-b border-gray-200 pb-4 pr-10">
                            <h3 className="text-base font-bold text-gray-900">
                                PayPal QR Code
                            </h3>

                            <p className="mt-1 text-xs text-gray-500">
                                Scan the QR code to complete your payment.
                            </p>
                        </div>

                        {/* LARGE QR */}
                        <div className="flex justify-center py-6">
                            <img
                                src={scanner}
                                alt="Large PayPal payment QR code"
                                className="max-h-[70vh] w-full max-w-[520px] object-contain border border-gray-200 bg-white p-3"
                            />
                        </div>

                        {/* PAYMENT ACCOUNT */}
                        <div className="border-t border-gray-200 pt-4 text-center">
                            <p className="text-xs text-gray-500">
                                PayPal account
                            </p>

                            <p className="mt-1 text-sm font-bold text-gray-900">
                                jafarcybd@gmail.com
                            </p>
                        </div>
                    </div>
                </div>
            )}

        </main>
    );
};

export default Checkout;
