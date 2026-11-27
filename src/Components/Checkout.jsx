import { useEffect, useMemo, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import axios from "axios";
import Swal from "sweetalert2";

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
    Upload,
    X,
} from "lucide-react";

import useCart from "../Hooks/useCart";
import useUser from "../Hooks/useUser";
import {
    DELIVERY_CHARGE_INSIDE_CHATTOGRAM,
    DELIVERY_CHARGE_OUTSIDE_CHATTOGRAM,
} from "../utils/delivery";
import scanPayQr from "../assets/CheakOut/scaner.jpeg";

const API = "https://koly-server.vercel.app";

// ============================================================
// PAYMENT METHODS
// ============================================================
// ============================================================
// BANGLADESH DISTRICTS
// ============================================================
const BD_DISTRICTS = [
    "Dhaka",
    "Gazipur",
    "Narayanganj",
    "Narsingdi",
    "Manikganj",
    "Munshiganj",
    "Faridpur",
    "Gopalganj",
    "Madaripur",
    "Rajbari",
    "Shariatpur",
    "Chattogram",
    "Cox's Bazar",
    "Cumilla",
    "Brahmanbaria",
    "Chandpur",
    "Feni",
    "Noakhali",
    "Lakshmipur",
    "Khagrachhari",
    "Rangamati",
    "Bandarban",
    "Sylhet",
    "Moulvibazar",
    "Habiganj",
    "Sunamganj",
    "Rajshahi",
    "Natore",
    "Naogaon",
    "Chapainawabganj",
    "Pabna",
    "Sirajganj",
    "Bogura",
    "Joypurhat",
    "Rangpur",
    "Dinajpur",
    "Thakurgaon",
    "Panchagarh",
    "Nilphamari",
    "Lalmonirhat",
    "Kurigram",
    "Gaibandha",
    "Khulna",
    "Bagerhat",
    "Satkhira",
    "Jashore",
    "Narail",
    "Magura",
    "Jhenaidah",
    "Kushtia",
    "Chuadanga",
    "Meherpur",
    "Barishal",
    "Patuakhali",
    "Bhola",
    "Pirojpur",
    "Barguna",
    "Jhalokati",
    "Mymensingh",
    "Jamalpur",
    "Sherpur",
    "Netrokona",
    "Tangail",
    "Kishoreganj",
];

// ============================================================
// PRODUCT PRICE
// ============================================================
const getLinePrice = (product) => {
    return Number(
        product?.cashPrice ??
            product?.discountedPrice ??
            product?.price ??
            0
    );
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
            ? "https://koly-server.vercel.app"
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

    // ========================================================
    // MINIMUM LOADING TIME (2s)
    // ========================================================
    const [pageReady, setPageReady] = useState(false);

    useEffect(() => {
        const timer = setTimeout(() => {
            setPageReady(true);
        }, 2000);

        return () => clearTimeout(timer);
    }, []);

    const [deliveryArea, setDeliveryArea] = useState("inside");

    const [district, setDistrict] = useState("");

    const handleDistrictChange = (event) => {
        const value = event.target.value;

        setDistrict(value);

        if (value) {
            setDeliveryArea(
                value === "Chattogram" ? "inside" : "outside"
            );
        }
    };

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
    const [transactionId, setTransactionId] =
        useState("");
    const [paymentDetails, setPaymentDetails] = useState("");
    const [paymentProof, setPaymentProof] = useState(null);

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

    const deliveryCharge =
        deliveryArea === "outside"
            ? DELIVERY_CHARGE_OUTSIDE_CHATTOGRAM
            : DELIVERY_CHARGE_INSIDE_CHATTOGRAM;

    const total = Number(
        (subtotal + deliveryCharge).toFixed(2)
    );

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
                confirmButtonColor: "#2563EB",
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
                confirmButtonColor: "#2563EB",
            });

            return;
        }

        // ----------------------------------------------------
        // DISTRICT
        // ----------------------------------------------------
        if (!district) {
            await Swal.fire({
                icon: "warning",
                title: "District required",
                text: "Please select your delivery district.",
                confirmButtonColor: "#2563EB",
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
                text: "Please enter the transaction ID from your payment.",
                confirmButtonColor: "#2563EB",
            });

            return;
        }

        if (!paymentDetails.trim()) {
            await Swal.fire({
                icon: "warning",
                title: "Payment details required",
                text: "Please tell us which account or number you paid from.",
                confirmButtonColor: "#2563EB",
            });
            return;
        }

        if (!paymentProof) {
            await Swal.fire({
                icon: "warning",
                title: "Payment screenshot required",
                text: "Please upload a screenshot of your payment to continue.",
                confirmButtonColor: "#2563EB",
            });
            return;
        }

        try {
            setSubmitting(true);

            const fullAddress = address
                .toLowerCase()
                .includes(district.toLowerCase())
                ? address
                : `${address}, ${district}`;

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

            const orderData = {
                        source,

                        paymentMethod: paymentDetails.trim(),

                        payment: {
                            transactionId:
                                transactionId.trim(),
                            paymentDetails: paymentDetails.trim(),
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
                        address: fullAddress,

                        district,

                        deliveryArea,
                    };
            const payload = new FormData();
            payload.append("orderData", JSON.stringify(orderData));
            payload.append("paymentProof", paymentProof);

            const response = await axios.post(
                `${API}/orders`,
                payload,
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
                confirmButtonColor: "#2563EB",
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
                    "#2563EB",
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
        cartLoading ||
        !pageReady
    ) {
        return (
            <main className="min-h-screen bg-gray-50 px-4 py-8 sm:py-10">
                <div className="mx-auto w-full max-w-7xl">

                    <div className="h-4 w-14 animate-pulse bg-gray-200" />

                    <div className="mt-6 grid items-start gap-6 lg:grid-cols-[minmax(0,1fr)_380px]">

                        {/* FORM SKELETON */}
                        <div className="border border-gray-100 bg-white p-5 shadow-sm sm:p-7">

                            <div className="flex items-center gap-3 border-b border-gray-100 pb-5">

                                <div className="h-11 w-11 animate-pulse bg-gray-100" />

                                <div className="flex-1 space-y-2">
                                    <div className="h-4 w-28 animate-pulse bg-gray-100" />
                                    <div className="h-3 w-44 animate-pulse bg-gray-100" />
                                </div>

                            </div>

                            <div className="mt-7 grid gap-4 sm:grid-cols-2">
                                {Array.from({ length: 3 }).map((_, index) => (
                                    <div
                                        key={index}
                                        className="h-11 animate-pulse bg-gray-100"
                                    />
                                ))}
                            </div>

                            <div className="mt-8 space-y-4 border-t border-gray-100 pt-7">
                                <div className="h-24 animate-pulse bg-gray-100" />
                                <div className="h-11 animate-pulse bg-gray-100" />
                                <div className="h-14 animate-pulse bg-gray-100" />
                            </div>

                            <div className="mt-8 h-12 animate-pulse bg-gray-200" />

                        </div>

                        {/* SUMMARY SKELETON */}
                        <div className="border border-gray-100 bg-white p-5 shadow-sm sm:p-6">

                            <div className="h-5 w-32 animate-pulse bg-gray-100" />

                            <div className="mt-5 space-y-4">
                                {Array.from({ length: 3 }).map((_, index) => (
                                    <div
                                        key={index}
                                        className="flex gap-3"
                                    >
                                        <div className="h-16 w-16 shrink-0 animate-pulse bg-gray-100" />

                                        <div className="flex-1 space-y-2">
                                            <div className="h-3.5 w-full animate-pulse bg-gray-100" />
                                            <div className="h-3 w-1/2 animate-pulse bg-gray-100" />
                                        </div>
                                    </div>
                                ))}
                            </div>

                            <div className="my-5 h-px bg-gray-100" />

                            <div className="space-y-3">
                                <div className="h-3.5 w-full animate-pulse bg-gray-100" />
                                <div className="h-3.5 w-full animate-pulse bg-gray-100" />
                                <div className="h-5 w-full animate-pulse bg-gray-100" />
                            </div>

                        </div>

                    </div>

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
                        className="mx-auto text-[#2563EB]"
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
                        className="mt-6 inline-flex h-11 items-center bg-[#2563EB] px-6 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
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
                        className="mx-auto text-[#2563EB]"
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
                        className="mt-6 inline-flex text-sm font-semibold text-[#2563EB] hover:underline"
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
                    className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition hover:text-[#2563EB]"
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

                            <div className="flex h-11 w-11 items-center justify-center  bg-[#2563EB]/10 text-[#2563EB]">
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
                                            className="text-[#2563EB]"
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
                                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2563EB] hover:underline"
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
                                <div className="mt-5  border border-[#2563EB]/30 bg-[#2563EB]/5 p-4">

                                    <div className="flex items-start gap-3">

                                        <CheckCircle2
                                            size={18}
                                            className="mt-0.5 shrink-0 text-[#2563EB]"
                                        />

                                        <div>

                                            <p className="text-xs font-semibold uppercase tracking-wide text-[#2563EB]">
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
                                            className="mt-2 w-full resize-y  border border-gray-300 px-4 py-3 text-sm leading-6 outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10"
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
                                            className="mt-3 text-xs font-semibold text-[#2563EB] hover:underline"
                                        >
                                            Use saved address
                                        </button>
                                    )}

                                </div>

                            )}

                            {/* =================================================
                                DISTRICT
                            ================================================== */}
                            <div className="mt-6">

                                <label className="text-sm font-medium text-gray-700">

                                    District

                                    <select
                                        required
                                        name="district"
                                        value={district}
                                        onChange={handleDistrictChange}
                                        className="mt-2 h-11 w-full cursor-pointer border border-gray-300 bg-white px-3 text-sm text-gray-800 outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10"
                                    >

                                        <option value="" disabled>
                                            Select your district
                                        </option>

                                        {BD_DISTRICTS.map((name) => (
                                            <option
                                                key={name}
                                                value={name}
                                            >
                                                {name}
                                            </option>
                                        ))}

                                    </select>

                                </label>

                                <p className="mt-2 text-xs text-gray-500">
                                    Delivery charge is applied automatically
                                    based on your district.
                                </p>

                            </div>

                            {/* =================================================
                                DELIVERY AREA
                            ================================================== */}
                            <div className="mt-6">

                                <p className="text-sm font-medium text-gray-700">
                                    Delivery area
                                </p>

                                <div className="mt-2 grid gap-3 sm:grid-cols-2">

                                    <label
                                        className={`flex cursor-pointer items-center justify-between gap-3 border px-4 py-3 text-sm transition ${
                                            deliveryArea === "inside"
                                                ? "border-[#2563EB] bg-[#2563EB]/5"
                                                : "border-gray-300 bg-white hover:border-[#2563EB]/50"
                                        }`}
                                    >
                                        <span className="flex items-center gap-2">
                                            <input
                                                type="radio"
                                                name="deliveryArea"
                                                value="inside"
                                                required
                                                checked={
                                                    deliveryArea ===
                                                    "inside"
                                                }
                                                onChange={(event) =>
                                                    setDeliveryArea(
                                                        event.target.value
                                                    )
                                                }
                                                className="h-4 w-4 accent-[#2563EB]"
                                            />

                                            <span className="font-medium text-gray-800">
                                                Inside Chattogram
                                            </span>
                                        </span>

                                        <span className="font-bold text-[#2563EB]">
                                            ৳
                                            {
                                                DELIVERY_CHARGE_INSIDE_CHATTOGRAM
                                            }
                                        </span>
                                    </label>

                                    <label
                                        className={`flex cursor-pointer items-center justify-between gap-3 border px-4 py-3 text-sm transition ${
                                            deliveryArea === "outside"
                                                ? "border-[#2563EB] bg-[#2563EB]/5"
                                                : "border-gray-300 bg-white hover:border-[#2563EB]/50"
                                        }`}
                                    >
                                        <span className="flex items-center gap-2">
                                            <input
                                                type="radio"
                                                name="deliveryArea"
                                                value="outside"
                                                checked={
                                                    deliveryArea ===
                                                    "outside"
                                                }
                                                onChange={(event) =>
                                                    setDeliveryArea(
                                                        event.target.value
                                                    )
                                                }
                                                className="h-4 w-4 accent-[#2563EB]"
                                            />

                                            <span className="font-medium text-gray-800">
                                                Outside Chattogram
                                            </span>
                                        </span>

                                        <span className="font-bold text-[#2563EB]">
                                            ৳
                                            {
                                                DELIVERY_CHARGE_OUTSIDE_CHATTOGRAM
                                            }
                                        </span>
                                    </label>

                                </div>

                            </div>

                        </section>

                        {/* =================================================
                            PAYMENT
                        ================================================== */}
                        <section className="mt-8 border-t border-gray-100 pt-7">

                            <div className="mt-5 border border-gray-200 bg-white p-5">

                                <p className="text-xs leading-5 text-gray-600">
                                    Send{" "}
                                    <span className="font-semibold text-gray-800">
                                        ৳{total.toFixed(2)}
                                    </span>{" "}
                                    using your preferred payment method, or scan
                                    the QR below. Enter the payment method and
                                    transaction ID so we can verify your order.
                                </p>

                                <div className="mt-4 flex flex-col items-center gap-3 bg-gray-50 px-4 py-5">
                                    <img
                                        src={scanPayQr}
                                        alt="Scan and pay QR — bKash, Rocket, Nagad, bank apps"
                                        className="w-full max-w-[230px]"
                                    />

                                    <p className="text-center text-xs leading-5 text-gray-500">
                                        Scan with bKash, Rocket, Nagad or any
                                        bank app to pay{" "}
                                        <span className="font-semibold text-gray-800">
                                            ৳{total.toFixed(2)}
                                        </span>
                                    </p>
                                </div>

                                <label className="mt-4 block text-sm font-medium text-gray-700">

                                    Transaction ID

                                    <input
                                        required
                                        type="text"
                                        value={transactionId}
                                        onChange={(event) =>
                                            setTransactionId(
                                                event.target.value
                                            )
                                        }
                                        placeholder="Enter your transaction ID"
                                        className="mt-2 h-11 w-full  border border-gray-300 px-3 text-sm outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10"
                                    />

                                </label>

                                <label className="mt-4 block text-sm font-medium text-gray-700">
                                    Payment method
                                    <input
                                        required
                                        type="text"
                                        value={paymentDetails}
                                        onChange={(event) => setPaymentDetails(event.target.value)}
                                        placeholder="Enter the method used, e.g. bKash or bank transfer"
                                        maxLength={60}
                                        className="mt-2 h-11 w-full border border-gray-300 px-3 text-sm outline-none transition focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10"
                                    />
                                </label>

                                <div className="mt-4">
                                    <span className="block text-sm font-medium text-gray-700">
                                        Payment screenshot
                                    </span>
                                    <p className="mt-1 text-xs text-gray-500">Upload a JPG, PNG, or WebP image (max 4 MB).</p>
                                    <label className="mt-2 flex min-h-12 cursor-pointer items-center justify-center gap-2 border border-dashed border-gray-300 px-4 py-3 text-sm font-medium text-[#2563EB] transition hover:border-[#2563EB]">
                                        <Upload size={17} />
                                        {paymentProof ? "Choose a different screenshot" : "Choose screenshot"}
                                        <input
                                            type="file"
                                            accept="image/jpeg,image/png,image/webp"
                                            className="sr-only"
                                            onChange={(event) => {
                                                const file = event.target.files?.[0];
                                                if (!file) return;
                                                if (!/^image\/(jpeg|png|webp)$/.test(file.type) || file.size > 4 * 1024 * 1024) {
                                                    event.target.value = "";
                                                    Swal.fire({ icon: "warning", title: "Invalid image", text: "Choose a JPG, PNG, or WebP image under 4 MB.", confirmButtonColor: "#2563EB" });
                                                    return;
                                                }
                                                setPaymentProof(file);
                                            }}
                                        />
                                    </label>
                                    {paymentProof && (
                                        <div className="mt-3 flex items-center justify-between gap-3 border border-gray-200 bg-gray-50 p-3">
                                            <span className="truncate text-xs text-gray-700">{paymentProof.name}</span>
                                            <button type="button" onClick={() => setPaymentProof(null)} aria-label="Remove screenshot" className="shrink-0 text-gray-500 hover:text-red-600"><X size={17} /></button>
                                        </div>
                                    )}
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

                                <span className="text-xl font-bold text-[#2563EB]">
                                    ৳{total.toFixed(2)}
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
                            className="mt-6 flex h-12 w-full items-center justify-center gap-2  bg-[#2563EB] px-4 text-sm font-bold text-white transition hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-60"
                        >

                            {submitting
                                ? "Placing order..."
                                : "Place Order"}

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
                                                ৳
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
                                    ৳{subtotal.toFixed(2)}
                                </span>
                            </div>

                            <div className="flex items-center justify-between text-gray-500">
                                <span>Delivery charge</span>

                                <span className="font-semibold text-gray-900">
                                    ৳{deliveryCharge.toFixed(2)}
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

                            <span className="text-xl font-bold text-[#2563EB]">
                                ৳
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

                                <span className="max-w-[65%] truncate text-right text-sm font-semibold text-gray-800">
                                    {paymentDetails || "Enter below"}
                                </span>

                            </div>

                        </div>

                        {/* =================================================
                            SECURITY
                        ================================================== */}
                        <div className="mt-5 flex gap-3 border-t border-gray-100 pt-4">

                            <ShieldCheck
                                size={19}
                                className="shrink-0 text-[#2563EB]"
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

        </main>
    );
};

export default Checkout;
