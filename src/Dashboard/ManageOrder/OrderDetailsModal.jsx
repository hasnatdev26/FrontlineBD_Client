
import {
    FaBoxOpen,
    FaCalendarAlt,
    FaCheckCircle,
    FaClock,
    FaCreditCard,
    FaEnvelope,
    FaMapMarkerAlt,
    FaMoneyBillWave,
    FaPhone,
    FaTimes,
    FaUser,
    FaTruck,
    FaClipboardCheck,
    FaShoppingBag,
    FaHashtag,
    FaUsers,
    FaFileAlt,
    FaChartBar,
} from "react-icons/fa";

import { useAdminLocale } from "../context/AdminLocaleContext";

const OrderDetailsModal = ({ order, onClose }) => {
    const { formatDate, formatTime } = useAdminLocale();

    if (!order) return null;

    // =====================================================
    // ORDER DATA
    // =====================================================

    const items = Array.isArray(order?.items)
        ? order.items
        : Array.isArray(order?.products)
        ? order.products
        : [];

    const customer = order?.customer || {};

    const orderId =
        order?.orderId ||
        order?._id ||
        "N/A";

    const orderStatus =
        order?.orderStatus ||
        order?.status ||
        "pending";

    const paymentStatus =
        order?.paymentStatus ||
        order?.payment?.status ||
        "pending";

    const paymentMethod =
        order?.paymentMethod ||
        order?.payment?.method ||
        "N/A";

    const transactionId =
        order?.payment?.transactionId ||
        order?.transactionId ||
        "";

    const total = Number(
        order?.total ??
            order?.totalAmount ??
            0
    );

    const calculatedProductSubtotal = items.reduce((sum, item) => {
        const lineTotal = Number(item?.total);
        if (Number.isFinite(lineTotal)) {
            return sum + Math.max(0, lineTotal);
        }

        const price = Number(item?.price);
        const quantity = Number(item?.quantity);
        return sum + (
            Number.isFinite(price) && Number.isFinite(quantity)
                ? Math.max(0, price * quantity)
                : 0
        );
    }, 0);

    const savedSubtotal = Number(order?.subtotal);
    const productSubtotal = Number.isFinite(savedSubtotal)
        ? Math.max(0, savedSubtotal)
        : calculatedProductSubtotal;

    const savedShippingFee = Number(order?.shippingFee);
    const deliveryCharge = Number.isFinite(savedShippingFee)
        ? Math.max(0, savedShippingFee)
        : Math.max(0, total - productSubtotal);

    // =====================================================
    // PRODUCT HELPERS
    // =====================================================

    const getProductName = (item) => {
        return (
            item?.name ||
            item?.productName ||
            item?.title ||
            item?.category ||
            "Product"
        );
    };

    const getImage = (item) => {
        if (!item?.image) return null;

        if (item.image.startsWith("http")) {
            return item.image;
        }

        return `https://api.kolystore.com${item.image}`;
    };

    // =====================================================
    // PRODUCT SIZE
    // =====================================================

    const getProductSize = (item) => {
        return (
            item?.size ||
            item?.selectedSize ||
            item?.variant?.size ||
            item?.selectedVariant?.size ||
            item?.attributes?.size ||
            item?.options?.size ||
            "N/A"
        );
    };

    // =====================================================
    // PRODUCT COLOR
    // =====================================================

    const getProductColor = (item) => {
        return (
            item?.color ||
            item?.selectedColor ||
            item?.variant?.color ||
            item?.selectedVariant?.color ||
            item?.attributes?.color ||
            item?.options?.color ||
            "N/A"
        );
    };

    // =====================================================
    // KG / VEGETABLE CHECK
    // =====================================================

    const isKgItem = (item) => {
        const unit = String(item?.unit || "")
            .trim()
            .toLowerCase();

        if (
            unit === "kg" ||
            unit === "kilogram" ||
            unit === "kilograms"
        ) {
            return true;
        }

        return (
            String(item?.category || "")
                .trim()
                .toLowerCase() === "vegetables"
        );
    };

    // =====================================================
    // QUANTITY FORMAT
    // =====================================================

    const formatQuantity = (item, quantity) => {
        const qty = Number(quantity) || 1;

        if (isKgItem(item)) {
            const formatted =
                qty % 1 === 0
                    ? qty.toFixed(0)
                    : qty.toFixed(1);

            return `${formatted} kg`;
        }

        return String(qty);
    };

    // =====================================================
    // ORDER STATUS STYLE
    // =====================================================

    const getStatusStyle = (status) => {
        const value = String(status).toLowerCase();

        if (
            value === "delivered" ||
            value === "completed"
        ) {
            return {
                badge:
                    "bg-emerald-600 text-white border-emerald-600",
                Icon: FaCheckCircle,
            };
        }

        if (value === "shipped") {
            return {
                badge:
                    "bg-blue-600 text-white border-blue-600",
                Icon: FaTruck,
            };
        }

        if (value === "processing") {
            return {
                badge:
                    "bg-purple-600 text-white border-purple-600",
                Icon: FaClock,
            };
        }

        if (value === "confirmed") {
            return {
                badge:
                    "bg-indigo-600 text-white border-indigo-600",
                Icon: FaClipboardCheck,
            };
        }

        if (
            value === "cancelled" ||
            value === "canceled"
        ) {
            return {
                badge:
                    "bg-red-600 text-white border-red-600",
                Icon: FaTimes,
            };
        }

        return {
            badge:
                "bg-amber-600 text-white border-amber-600",
            Icon: FaClock,
        };
    };

    // =====================================================
    // PAYMENT STYLE
    // =====================================================

    const getPaymentStyle = (status) => {
        const value = String(status).toLowerCase();

        if (
            value === "paid" ||
            value === "completed" ||
            value === "success"
        ) {
            return {
                badge:
                    "bg-emerald-50 text-emerald-700 border-emerald-200",
                icon: "text-emerald-600",
            };
        }

        if (
            value === "failed" ||
            value === "cancelled" ||
            value === "canceled"
        ) {
            return {
                badge:
                    "bg-red-50 text-red-700 border-red-200",
                icon: "text-red-600",
            };
        }

        return {
            badge:
                "bg-amber-50 text-amber-700 border-amber-200",
            icon: "text-amber-600",
        };
    };

    const statusStyle = getStatusStyle(orderStatus);

    const StatusIcon = statusStyle.Icon;

    const paymentStyle =
        getPaymentStyle(paymentStatus);

    // =====================================================
    // TOTAL ITEMS
    // =====================================================

    const totalItems = items.reduce(
        (sum, item) =>
            sum + (Number(item?.quantity) || 1),
        0
    );

    // =====================================================
    // INFO ROW
    // =====================================================

    const InfoRow = ({
        icon: Icon,
        label,
        value,
        iconBg = "bg-slate-800",
        iconColor = "text-white",
    }) => (
        <div className="flex items-center gap-4">

            <div
                className={`flex h-11 w-11 shrink-0 items-center justify-center ${iconBg}`}
            >
                <Icon
                    className={`text-base ${iconColor}`}
                />
            </div>

            <div className="grid min-w-0 flex-1 grid-cols-[110px_1fr] items-center gap-3">

                <p className="text-sm font-bold text-slate-700">
                    {label}
                </p>

                <p className="min-w-0 break-words text-sm font-semibold text-slate-600">
                    {value || "N/A"}
                </p>

            </div>

        </div>
    );

    // =====================================================
    // UI
    // =====================================================

    return (
        <div
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-slate-950/70 p-2 backdrop-blur-sm sm:p-4"
            onMouseDown={(e) => {
                if (e.target === e.currentTarget) {
                    onClose();
                }
            }}
        >

            {/* =================================================
                MODAL
            ================================================= */}

            <div className="relative flex max-h-[96vh] w-full max-w-[1200px] flex-col overflow-hidden border border-slate-200 bg-white shadow-2xl">

                {/* =================================================
                    HEADER
                ================================================= */}

                <div className="relative shrink-0 overflow-hidden bg-[#147a38] px-6 py-5 text-white sm:px-8">

                    <div className="absolute -right-10 -top-20 h-44 w-44 bg-white/10" />

                    <div className="absolute -bottom-24 left-1/3 h-44 w-44 bg-white/5" />

                    <div className="relative flex items-center justify-between gap-4">

                        {/* LEFT */}

                        <div className="flex min-w-0 items-center gap-5">

                            <div className="flex h-[72px] w-[72px] shrink-0 items-center justify-center bg-[#075c27] shadow-lg ring-1 ring-white/20">
                                <FaBoxOpen className="text-3xl text-white" />
                            </div>

                            <div className="min-w-0">

                                <h2 className="text-2xl font-extrabold tracking-tight sm:text-[32px]">
                                    Order Details
                                </h2>

                                <p className="mt-1 truncate text-sm font-medium text-white/90 sm:text-lg">
                                    Transaction ID:{" "}
                                    {transactionId || "N/A"}
                                </p>

                            </div>

                        </div>

                        {/* RIGHT */}

                        <div className="flex shrink-0 items-start gap-5">

                            <div className="text-right">

                                {/* STATUS */}

                                <div
                                    className={`inline-flex items-center gap-2 border px-4 py-2 text-sm font-extrabold capitalize shadow-sm ${statusStyle.badge}`}
                                >
                                    <StatusIcon />
                                    {orderStatus}
                                </div>

                                {/* ORDER ID */}

                                <p className="mt-2 text-lg font-extrabold tracking-wide">
                                    {orderId}
                                </p>

                            </div>

                            {/* CLOSE */}

                            <button
                                type="button"
                                onClick={onClose}
                                className="flex h-11 w-11 shrink-0 items-center justify-center bg-red-600 text-xl text-white transition hover:bg-red-500 active:scale-95"
                                title="Close"
                            >
                                <FaTimes />
                            </button>

                        </div>

                    </div>

                </div>

                {/* =================================================
                    CONTENT
                ================================================= */}

                <div className="min-h-0 flex-1 overflow-y-auto bg-[#f7f9f7] p-4 sm:p-6">

                    {/* =================================================
                        FREE SHIPPING HIGHLIGHT BANNER
                    ================================================= */}
                    <div className="mb-5 relative overflow-hidden rounded-2xl border-2 border-[#498520] bg-gradient-to-r from-[#14532d] via-[#166534] to-[#498520] p-4 text-white shadow-xl">
                        <div className="absolute -right-8 -top-8 h-28 w-28 rounded-full bg-white/10 blur-xl pointer-events-none" />
                        <div className="relative flex flex-wrap items-center justify-between gap-3">
                            <div className="flex items-center gap-3.5">
                                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white text-[#498520] shadow-md ring-4 ring-white/20">
                                    <FaTruck className="text-2xl animate-bounce" />
                                </div>
                                <div>
                                    <div className="flex items-center gap-2">
                                        <span className="rounded-full bg-yellow-400 px-2 py-0.5 text-[10px] font-black uppercase text-slate-900 tracking-wider">
                                            ★ STORE POLICY
                                        </span>
                                        <span className="text-xs font-bold text-emerald-200">
                                            Orders Over €5
                                        </span>
                                    </div>
                                    <h3 className="mt-1 text-lg font-black tracking-wide text-white drop-shadow sm:text-xl">
                                        Free Shipping on Orders Over €5
                                    </h3>
                                </div>
                            </div>

                            <div className="rounded-xl border border-white/30 bg-white/15 px-4 py-2 text-right backdrop-blur-md">
                                <p className="text-[10px] font-bold uppercase tracking-wider text-emerald-100">
                                    Shipping Status
                                </p>
                                <p className="text-sm font-black text-yellow-300">
                                    {(order?.shippingFee === 0 || total > 5 || (order?.subtotal && order.subtotal > 5)) ? "FREE SHIPPING APPLIED" : "STANDARD SHIPPING"}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* =================================================
                        CUSTOMER + ORDER INFORMATION
                    ================================================= */}

                    <div className="mb-5 grid grid-cols-1 gap-5 lg:grid-cols-2">

                        {/* CUSTOMER */}

                        <div className="overflow-hidden border border-[#dceee4] bg-white">

                            <div className="flex items-center gap-4 bg-gradient-to-r from-[#e8f6ef] to-[#f1faf5] px-5 py-4">

                                <div className="flex h-12 w-12 items-center justify-center bg-[#087333] text-white shadow-sm">
                                    <FaUser className="text-xl" />
                                </div>

                                <div>

                                    <h3 className="text-xl font-extrabold text-[#155b3b]">
                                        Customer
                                    </h3>

                                    <p className="text-sm text-slate-500">
                                        Customer information
                                    </p>

                                </div>

                            </div>

                            <div className="space-y-3 px-5 py-4">

                                <InfoRow
                                    icon={FaUser}
                                    label="Name"
                                    value={
                                        customer?.name ||
                                        "Guest Customer"
                                    }
                                    iconBg="bg-[#075c27]"
                                    iconColor="text-white"
                                />

                                <InfoRow
                                    icon={FaEnvelope}
                                    label="Email"
                                    value={customer?.email}
                                    iconBg="bg-[#075c27]"
                                    iconColor="text-white"
                                />

                                <InfoRow
                                    icon={FaPhone}
                                    label="Phone"
                                    value={customer?.phone}
                                    iconBg="bg-[#075c27]"
                                    iconColor="text-white"
                                />

                                <InfoRow
                                    icon={FaMapMarkerAlt}
                                    label="Address"
                                    value={customer?.address}
                                    iconBg="bg-[#075c27]"
                                    iconColor="text-white"
                                />

                            </div>

                        </div>

                        {/* ORDER INFORMATION */}

                        <div className="overflow-hidden border border-[#d9e7fb] bg-white">

                            <div className="flex items-center gap-4 bg-gradient-to-r from-[#eaf3ff] to-[#f4f8ff] px-5 py-4">

                                <div className="flex h-12 w-12 items-center justify-center bg-[#075da8] text-white shadow-sm">
                                    <FaFileAlt className="text-xl" />
                                </div>

                                <div>

                                    <h3 className="text-xl font-extrabold text-[#17478f]">
                                        Order Information
                                    </h3>

                                    <p className="text-sm text-slate-500">
                                        Order summary
                                    </p>

                                </div>

                            </div>

                            <div className="grid grid-cols-1 gap-3 px-5 py-5 sm:grid-cols-2">

                                {/* ORDER ID */}

                                <div className="flex min-w-0 items-center gap-3 bg-white">

                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#075da8] text-white shadow-sm">
                                        <FaHashtag className="text-sm" />
                                    </div>

                                    <div className="min-w-0 flex-1">

                                        <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">
                                            Order ID
                                        </p>

                                        <p className="mt-0.5 truncate text-sm font-extrabold text-slate-700">
                                            {orderId}
                                        </p>

                                    </div>

                                </div>

                                {/* CUSTOMER ID */}

                                <div className="flex min-w-0 items-center gap-3 bg-white">

                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#075da8] text-white shadow-sm">
                                        <FaUsers className="text-sm" />
                                    </div>

                                    <div className="min-w-0 flex-1">

                                        <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">
                                            Customer ID
                                        </p>

                                        <p className="mt-0.5 truncate text-sm font-extrabold text-slate-700">
                                            {order?.customerId || "N/A"}
                                        </p>

                                    </div>

                                </div>

                                {/* DATE */}

                                <div className="flex min-w-0 items-center gap-3 bg-white">

                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#075da8] text-white shadow-sm">
                                        <FaCalendarAlt className="text-sm" />
                                    </div>

                                    <div className="min-w-0 flex-1">

                                        <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">
                                            Date
                                        </p>

                                        <p className="mt-0.5 truncate text-sm font-extrabold text-slate-700">
                                            {formatDate(order?.createdAt)}
                                        </p>

                                    </div>

                                </div>

                                {/* TIME */}

                                <div className="flex min-w-0 items-center gap-3 bg-white">

                                    <div className="flex h-10 w-10 shrink-0 items-center justify-center bg-[#075da8] text-white shadow-sm">
                                        <FaClock className="text-sm" />
                                    </div>

                                    <div className="min-w-0 flex-1">

                                        <p className="text-[11px] font-bold uppercase tracking-wide text-slate-400">
                                            Time
                                        </p>

                                        <p className="mt-0.5 truncate text-sm font-extrabold text-slate-700">
                                            {formatTime(order?.createdAt)}
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                    {/* =================================================
                        ORDER SUMMARY
                    ================================================= */}

                    <div className="mb-5 overflow-hidden border border-[#e9e1ff] bg-gradient-to-r from-[#f7f1ff] via-[#fbf8ff] to-[#f7f2ff] p-4 sm:p-5">

                        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 xl:grid-cols-5">

                            {/* TITLE */}

                            <div className="flex items-center gap-4 px-2 py-2">

                                <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#5420b8] text-white">
                                    <FaChartBar className="text-xl" />
                                </div>

                                <div>

                                    <h3 className="text-xl font-extrabold text-[#2d1670]">
                                        Order Summary
                                    </h3>

                                    <p className="text-sm text-slate-500">
                                        Complete order overview
                                    </p>

                                </div>

                            </div>

                            {/* GRAND TOTAL */}

                            <div className="border border-[#ebe5f8] bg-white px-5 py-4 shadow-sm">

                                <div className="flex items-center gap-4">

                                    <div className="flex h-11 w-11 items-center justify-center bg-[#147a38]">
                                        <FaMoneyBillWave className="text-xl text-white" />
                                    </div>

                                    <div>

                                        <p className="text-sm font-semibold text-slate-500">
                                            Grand Total
                                        </p>

                                        <p className="mt-0.5 text-2xl font-black text-[#198f49]">
                                            €
                                            {total.toLocaleString("de-DE", {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2,
                                            })}
                                        </p>

                                    </div>

                                </div>

                            </div>

                            {/* PRODUCT SUBTOTAL */}

                            <div className="border border-[#ebe5f8] bg-white px-5 py-4 shadow-sm">

                                <div className="flex items-center gap-4">

                                    <div className="flex h-11 w-11 items-center justify-center bg-[#5420b8]">
                                        <FaShoppingBag className="text-xl text-white" />
                                    </div>

                                    <div>

                                        <p className="text-sm font-semibold text-slate-500">
                                            Product Price
                                        </p>

                                        <p className="mt-0.5 text-2xl font-black text-[#5420b8]">
                                            €
                                            {productSubtotal.toLocaleString("de-DE", {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2,
                                            })}
                                        </p>

                                    </div>

                                </div>

                            </div>

                            {/* DELIVERY CHARGE */}

                            <div className="border border-[#ebe5f8] bg-white px-5 py-4 shadow-sm">

                                <div className="flex items-center gap-4">

                                    <div className="flex h-11 w-11 items-center justify-center bg-[#1769b8]">
                                        <FaTruck className="text-xl text-white" />
                                    </div>

                                    <div>

                                        <p className="text-sm font-semibold text-slate-500">
                                            Delivery Charge
                                        </p>

                                        <p className="mt-0.5 text-2xl font-black text-[#1769b8]">
                                            €
                                            {deliveryCharge.toLocaleString("de-DE", {
                                                minimumFractionDigits: 2,
                                                maximumFractionDigits: 2,
                                            })}
                                        </p>

                                    </div>

                                </div>

                            </div>

                            {/* ITEMS */}

                            <div className="border border-[#ebe5f8] bg-white px-5 py-4 shadow-sm">

                                <div className="flex items-center gap-4">

                                    <div className="flex h-11 w-11 items-center justify-center bg-[#1769b8]">
                                        <FaBoxOpen className="text-xl text-white" />
                                    </div>

                                    <div>

                                        <p className="text-sm font-semibold text-slate-500">
                                            Items
                                        </p>

                                        <p className="mt-0.5 text-2xl font-black text-slate-800">
                                            {totalItems}
                                        </p>

                                    </div>

                                </div>

                            </div>

                            {/* PRODUCTS */}

                            <div className="border border-[#ebe5f8] bg-white px-5 py-4 shadow-sm">

                                <div className="flex items-center gap-4">

                                    <div className="flex h-11 w-11 items-center justify-center bg-[#5420b8]">
                                        <FaShoppingBag className="text-xl text-white" />
                                    </div>

                                    <div>

                                        <p className="text-sm font-semibold text-slate-500">
                                            Products
                                        </p>

                                        <p className="mt-0.5 text-2xl font-black text-slate-800">
                                            {items.length}
                                        </p>

                                    </div>

                                </div>

                            </div>

                        </div>

                    </div>

                    {/* =================================================
                        ORDER ITEMS
                    ================================================= */}

                    <div className="mb-5 overflow-hidden border border-[#dceee4] bg-white">

                        {/* HEADER */}

                        <div className="flex items-center justify-between gap-4 bg-gradient-to-r from-[#e9f7f0] to-[#f4fbf7] px-5 py-4">

                            <div className="flex items-center gap-4">

                                <div className="flex h-12 w-12 items-center justify-center bg-[#087333] text-white">
                                    <FaShoppingBag className="text-xl" />
                                </div>

                                <div>

                                    <h3 className="text-xl font-extrabold text-[#155b3b]">
                                        Order Items
                                    </h3>

                                    <p className="text-sm text-slate-500">
                                        Products included in this order
                                    </p>

                                </div>

                            </div>

                            <div className="bg-[#d2f4dc] px-5 py-2 text-sm font-extrabold text-[#16803e]">

                                {items.length}{" "}

                                {items.length === 1
                                    ? "Product"
                                    : "Products"}

                            </div>

                        </div>

                        {/* PRODUCT LIST */}

                        <div className="divide-y divide-slate-100">

                            {items.length === 0 ? (

                                <div className="px-5 py-14 text-center">

                                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center bg-[#334155] text-white">
                                        <FaBoxOpen className="text-2xl" />
                                    </div>

                                    <p className="text-sm font-bold text-slate-600">
                                        No products found
                                    </p>

                                    <p className="mt-1 text-xs text-slate-400">
                                        No product information is available.
                                    </p>

                                </div>

                            ) : (

                                items.map((item, index) => {

                                    const image =
                                        getImage(item);

                                    const name =
                                        getProductName(item);

                                    const quantity =
                                        Number(
                                            item?.quantity
                                        ) || 1;

                                    const quantityLabel =
                                        formatQuantity(
                                            item,
                                            quantity
                                        );

                                    const price =
                                        Number(
                                            item?.price
                                        ) || 0;

                                    const itemTotal =
                                        Number(
                                            item?.total
                                        ) ||
                                        price * quantity;

                                    const size =
                                        getProductSize(item);

                                    const color =
                                        getProductColor(item);

                                    return (

                                        <div
                                            key={
                                                item?.productId ||
                                                item?._id ||
                                                index
                                            }
                                            className="px-5 py-5"
                                        >

                                            <div className="flex flex-col gap-5 md:flex-row md:items-center">

                                                {/* IMAGE */}

                                                <div className="relative h-28 w-28 shrink-0 overflow-hidden border border-slate-200 bg-slate-50">

                                                    {image ? (

                                                        <img
                                                            src={image}
                                                            alt={name}
                                                            className="h-full w-full object-cover"
                                                        />

                                                    ) : (

                                                        <div className="flex h-full w-full items-center justify-center bg-[#334155]">
                                                            <FaBoxOpen className="text-3xl text-white" />
                                                        </div>

                                                    )}

                                                    <span className="absolute bottom-1.5 left-1.5 bg-[#d5f5df] px-3 py-1 text-xs font-extrabold text-[#198947]">

                                                        {isKgItem(item)
                                                            ? quantityLabel
                                                            : `x${quantity}`}

                                                    </span>

                                                </div>

                                                {/* PRODUCT INFO */}

                                                <div className="min-w-0 flex-1">

                                                    <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">

                                                        <div className="min-w-0">

                                                            <h4 className="text-xl font-extrabold text-slate-800">
                                                                {name}
                                                            </h4>

                                                            <span className="mt-2 inline-flex bg-[#d8f5e1] px-3 py-1 text-xs font-extrabold text-[#168441]">

                                                                {isKgItem(item)
                                                                    ? quantityLabel
                                                                    : `x${quantity}`}

                                                            </span>

                                                        </div>

                                                        {/* ITEM TOTAL */}

                                                        <div className="min-w-[145px] border-l border-slate-200 pl-5">

                                                            <p className="text-sm font-semibold text-slate-500">
                                                                Item Total
                                                            </p>

                                                            <p className="mt-1 text-2xl font-black text-[#198f49]">
                                                                €{" "}
                                                                {itemTotal.toLocaleString(
                                                                    "de-DE"
                                                                )}
                                                            </p>

                                                        </div>

                                                    </div>

                                                    {/* PRODUCT DETAILS */}

                                                    <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">

                                                        {/* PRODUCT ID */}

                                                        <div className="min-w-0">

                                                            <p className="text-xs font-semibold text-slate-500">
                                                                Product ID
                                                            </p>

                                                            <p className="mt-1 truncate text-sm font-bold text-slate-700">
                                                                {item?.productId ||
                                                                    "N/A"}
                                                            </p>

                                                        </div>

                                                        {/* CATEGORY */}

                                                        <div className="min-w-0">

                                                            <p className="text-xs font-semibold text-slate-500">
                                                                Category
                                                            </p>

                                                            <p className="mt-1 truncate text-sm font-bold capitalize text-slate-700">
                                                                {item?.category ||
                                                                    "N/A"}
                                                            </p>

                                                        </div>

                                                        {/* SIZE */}

                                                        <div className="min-w-0">

                                                            <p className="text-xs font-semibold text-slate-500">
                                                                Size
                                                            </p>

                                                            <p className="mt-1 truncate text-sm font-bold text-slate-700">
                                                                {size}
                                                            </p>

                                                        </div>

                                                        {/* COLOR */}

                                                        <div className="min-w-0">

                                                            <p className="text-xs font-semibold text-slate-500">
                                                                Color
                                                            </p>

                                                            <div className="mt-1 flex min-w-0 items-center gap-2">

                                                                {color !== "N/A" && (
                                                                    <span
                                                                        className="h-4 w-4 shrink-0 border border-slate-300"
                                                                        style={{
                                                                            backgroundColor:
                                                                                color,
                                                                        }}
                                                                    />
                                                                )}

                                                                <p className="truncate text-sm font-bold capitalize text-slate-700">
                                                                    {color}
                                                                </p>

                                                            </div>

                                                        </div>

                                                        {/* QUANTITY */}

                                                        <div className="min-w-0">

                                                            <p className="text-xs font-semibold text-slate-500">
                                                                Quantity
                                                            </p>

                                                            <p className="mt-1 text-sm font-bold text-slate-700">
                                                                {
                                                                    quantityLabel
                                                                }
                                                            </p>

                                                        </div>

                                                        {/* UNIT PRICE */}

                                                        <div className="min-w-0">

                                                            <p className="text-xs font-semibold text-slate-500">
                                                                Unit Price
                                                            </p>

                                                            <p className="mt-1 text-sm font-bold text-slate-700">
                                                                €{" "}
                                                                {price.toLocaleString(
                                                                    "de-DE"
                                                                )}
                                                            </p>

                                                        </div>

                                                    </div>

                                                </div>

                                            </div>

                                        </div>

                                    );
                                })

                            )}

                        </div>

                    </div>

                    {/* =================================================
                        PAYMENT + ORDER STATUS
                    ================================================= */}

                   
<div className="grid grid-cols-1 gap-5 lg:grid-cols-2">

    {/* =================================================
        PAYMENT INFORMATION
    ================================================= */}

    <div className="overflow-hidden border border-[#eadde0] bg-white shadow-sm">

        {/* HEADER */}

        <div className="border-b border-[#f0dfe3] bg-gradient-to-r from-[#fff1f3] to-[#fff9fa] px-5 py-5">

            <div className="flex items-center justify-between gap-4">

                <div className="flex items-center gap-4">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#a91427] shadow-sm">
                        <FaCreditCard className="text-xl text-white" />
                    </div>

                    <div>
                        <h3 className="text-lg font-extrabold text-[#821b2b] sm:text-xl">
                            Payment Information
                        </h3>

                        <p className="mt-0.5 text-sm text-[#9d6972]">
                            Payment details & transaction
                        </p>
                    </div>

                </div>

                {/* PAYMENT STATUS */}

              
            </div>

        </div>


        {/* BODY */}

        <div className="grid grid-cols-1 gap-4 p-5 sm:grid-cols-2">

            {/* PAYMENT METHOD */}

            <div className="group border border-[#f0dfe3] bg-[#fff9fa] p-4 transition hover:border-[#e5c5ca] hover:shadow-sm">

                <div className="mb-4 flex items-center justify-between">

                    <div className="flex h-10 w-10 items-center justify-center bg-[#991b1b]">
                        <FaCreditCard className="text-base text-white" />
                    </div>

                    <span className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#c18a92]">
                        Method
                    </span>

                </div>

                <p className="text-xs font-bold uppercase tracking-wide text-[#a87980]">
                    Payment Method
                </p>

                <p className="mt-1.5 truncate text-base font-extrabold capitalize text-[#7f1d2d]">
                    {paymentMethod}
                </p>

            </div>


            {/* PAYMENT STATUS */}

            <div className="border border-slate-200 bg-slate-50 p-4">

                <div className="mb-4 flex items-center justify-between">

                    <div className="flex h-10 w-10 items-center justify-center bg-white shadow-sm">
                        <FaCheckCircle
                            className={`text-lg ${paymentStyle.icon}`}
                        />
                    </div>

                    <span className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-slate-400">
                        Status
                    </span>

                </div>

                <p className="text-xs font-bold uppercase tracking-wide text-slate-400">
                    Payment Status
                </p>

                <p className="mt-1.5 text-base font-extrabold capitalize text-slate-700">
                    {paymentStatus}
                </p>

            </div>


            {/* AMOUNT */}

            <div className="border border-[#d7ecde] bg-[#f0faf3] p-4">

                <div className="mb-4 flex items-center justify-between">

                    <div className="flex h-10 w-10 items-center justify-center bg-[#147a38] shadow-sm">
                        <FaMoneyBillWave className="text-base text-white" />
                    </div>

                    <span className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#79a188]">
                        Total
                    </span>

                </div>

                <p className="text-xs font-bold uppercase tracking-wide text-[#71907c]">
                    Amount
                </p>

                <p className="mt-1 text-2xl font-black tracking-tight text-[#147a38]">
                    €
                    {total.toLocaleString("de-DE", {
                        minimumFractionDigits: 2,
                        maximumFractionDigits: 2,
                    })}
                </p>

            </div>


            {/* TRANSACTION ID */}

            <div className="border border-[#dce7f5] bg-[#f5f8fc] p-4">

                <div className="mb-4 flex items-center justify-between">

                    <div className="flex h-10 w-10 items-center justify-center bg-[#075da8] shadow-sm">
                        <FaChartBar className="text-base text-white" />
                    </div>

                    <span className="text-[10px] font-extrabold uppercase tracking-[0.12em] text-[#7890a8]">
                        Reference
                    </span>

                </div>

                <p className="text-xs font-bold uppercase tracking-wide text-[#7890a8]">
                    Transaction ID
                </p>

                <p className="mt-1.5 truncate text-sm font-extrabold text-[#17478f]">
                    {transactionId || "N/A"}
                </p>

            </div>

        </div>

    </div>


    {/* =================================================
        ORDER STATUS
    ================================================= */}

    <div className="overflow-hidden border border-[#dce6f2] bg-white shadow-sm">

        {/* HEADER */}

        <div className="border-b border-[#dce6f2] bg-gradient-to-r from-[#edf5ff] to-[#f8fbff] px-5 py-5">

            <div className="flex items-center justify-between gap-4">

                <div className="flex items-center gap-4">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center bg-[#075da8] shadow-sm">
                        <FaTruck className="text-xl text-white" />
                    </div>

                    <div>

                        <h3 className="text-lg font-extrabold text-[#17478f] sm:text-xl">
                            Order Status
                        </h3>

                        <p className="mt-0.5 text-sm text-[#71849b]">
                            Current order progress
                        </p>

                    </div>

                </div>


                {/* HEADER STATUS */}

                <div
                    className={`border px-3.5 py-1.5 text-xs font-extrabold capitalize shadow-sm ${statusStyle.badge}`}
                >
                    {orderStatus}
                </div>

            </div>

        </div>


        {/* BODY */}

        <div className="space-y-4 p-5">

            {/* CURRENT STATUS */}

            <div className="border border-[#dce7f5] bg-[#f6f9fd] p-4 transition hover:border-[#c8d9ec] hover:shadow-sm">

                <div className="flex items-center gap-4">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#075da8] shadow-sm">
                        <StatusIcon className="text-lg text-white" />
                    </div>

                    <div className="min-w-0 flex-1">

                        <div className="flex flex-wrap items-center justify-between gap-3">

                            <div>

                                <p className="text-xs font-bold uppercase tracking-wide text-[#7890a8]">
                                    Current Order Status
                                </p>

                                <p className="mt-1 text-sm font-semibold text-slate-500">
                                    Latest order progress
                                </p>

                            </div>

                            <span
                                className={`border px-4 py-1.5 text-sm font-extrabold capitalize ${statusStyle.badge}`}
                            >
                                {orderStatus}
                            </span>

                        </div>

                    </div>

                </div>

            </div>


            {/* TRANSACTION ID */}

            <div className="border border-[#e3ddf3] bg-[#faf8ff] p-4 transition hover:border-[#d7cce9] hover:shadow-sm">

                <div className="flex items-center gap-4">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#5420b8] shadow-sm">
                        <FaChartBar className="text-lg text-white" />
                    </div>

                    <div className="min-w-0 flex-1">

                        <div className="flex flex-wrap items-center justify-between gap-2">

                            <div className="min-w-0">

                                <p className="text-xs font-bold uppercase tracking-wide text-[#8878a8]">
                                    Transaction ID
                                </p>

                                <p className="mt-1 truncate text-sm font-extrabold text-[#5420b8]">
                                    {transactionId || "N/A"}
                                </p>

                            </div>

                            <span className="bg-[#eee8ff] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide text-[#5420b8]">
                                Payment Ref
                            </span>

                        </div>

                    </div>

                </div>

            </div>


            {/* ORDER ID */}

            <div className="border border-[#d7ebdf] bg-[#f3faf6] p-4 transition hover:border-[#c2dfce] hover:shadow-sm">

                <div className="flex items-center gap-4">

                    <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#147a38] shadow-sm">
                        <FaHashtag className="text-lg text-white" />
                    </div>

                    <div className="min-w-0 flex-1">

                        <div className="flex flex-wrap items-center justify-between gap-2">

                            <div className="min-w-0">

                                <p className="text-xs font-bold uppercase tracking-wide text-[#73917e]">
                                    Order ID
                                </p>

                                <p className="mt-1 truncate text-sm font-extrabold text-[#147a38]">
                                    {orderId}
                                </p>

                            </div>

                            <span className="bg-[#dff4e6] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wide text-[#147a38]">
                                Order Ref
                            </span>

                        </div>

                    </div>

                </div>

            </div>

        </div>

    </div>

</div>


                </div>

                {/* =================================================
                    FOOTER
                ================================================= */}

                <div className="flex shrink-0 items-center justify-end border-t border-slate-200 bg-white px-5 py-4 sm:px-7">

                    <button
                        type="button"
                        onClick={onClose}
                        className="inline-flex items-center justify-center gap-3 bg-red-600 px-7 py-3 text-sm font-extrabold text-white shadow-sm transition hover:bg-red-500 active:scale-[0.98]"
                    >
                        <FaTimes className="text-white" />
                        Close
                    </button>

                </div>

            </div>

        </div>
    );
};

export default OrderDetailsModal;

