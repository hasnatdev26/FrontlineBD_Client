import { useEffect, useState, useRef } from "react";
import {
    FiMenu,
    FiBell,
    FiUser,
    FiPackage,
    FiCheckCircle,
} from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useAdminLocale } from "../context/AdminLocaleContext";

const API_BASE =
    typeof window !== "undefined" && window.location.hostname === "localhost"
        ? "https://koly-server.vercel.app"
        : "https://koly-server.vercel.app";

const DashBoardNav = ({ setMenuOpen }) => {
    const { liveDateTime, timeZone } = useAdminLocale();
    const navigate = useNavigate();

    const [orders, setOrders] = useState([]);
    const [notifOpen, setNotifOpen] = useState(false);
    const dropdownRef = useRef(null);

    // =========================================================
    // FETCH ADMIN ORDERS FOR NOTIFICATION
    // =========================================================
    const fetchOrders = async () => {
        try {
            const token =
                localStorage.getItem("access-token") ||
                localStorage.getItem("token");

            const headers = token ? { Authorization: `Bearer ${token}` } : {};

            const response = await axios.get(`${API_BASE}/admin/orders`, {
                withCredentials: true,
                headers,
            });

            if (response.data?.success) {
                setOrders(response.data.orders || []);
            }
        } catch (error) {
            console.error("Fetch Admin Orders Error in Nav:", error);
        }
    };

    useEffect(() => {
        fetchOrders();

        // Poll every 10 seconds for real-time new order notifications
        const interval = setInterval(fetchOrders, 10000);

        const handleOrdersUpdated = () => {
            fetchOrders();
        };
        window.addEventListener("adminOrdersUpdated", handleOrdersUpdated);

        return () => {
            clearInterval(interval);
            window.removeEventListener("adminOrdersUpdated", handleOrdersUpdated);
        };
    }, []);

    // =========================================================
    // CLOSE DROPDOWN ON CLICK OUTSIDE
    // =========================================================
    useEffect(() => {
        const handleClickOutside = (event) => {
            if (
                dropdownRef.current &&
                !dropdownRef.current.contains(event.target)
            ) {
                setNotifOpen(false);
            }
        };

        document.addEventListener("mousedown", handleClickOutside);
        return () => {
            document.removeEventListener("mousedown", handleClickOutside);
        };
    }, []);

    // =========================================================
    // PENDING ORDERS FILTER
    // =========================================================
    const pendingOrders = orders.filter((order) => {
        const status = String(
            order?.orderStatus || order?.status || "pending"
        ).toLowerCase();

        return status === "pending";
    });

    const pendingCount = pendingOrders.length;

    // =========================================================
    // TIME FORMATTER
    // =========================================================
    const formatTimeAgo = (dateStr) => {
        if (!dateStr) return "";
        const date = new Date(dateStr);
        if (isNaN(date.getTime())) return "";

        const seconds = Math.floor((new Date() - date) / 1000);
        if (seconds < 60) return "Just now";
        const minutes = Math.floor(seconds / 60);
        if (minutes < 60) return `${minutes}m ago`;
        const hours = Math.floor(minutes / 60);
        if (hours < 24) return `${hours}h ago`;
        const days = Math.floor(hours / 24);
        return `${days}d ago`;
    };

    return (
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6">

            {/* Left */}
            <div className="flex items-center gap-3">

                {/* Mobile Menu */}
                <button
                    type="button"
                    onClick={() => setMenuOpen(true)}
                    className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 lg:hidden"
                >
                    <FiMenu className="text-2xl" />
                </button>

            </div>

            {/* Right */}
            <div className="flex items-center gap-2 sm:gap-4">

                <div className="hidden text-right leading-tight sm:block">
                    <p className="tabular-nums text-xs font-medium text-gray-800">
                        {liveDateTime}
                    </p>
                    <p className="text-[11px] text-gray-400">
                        {timeZone}
                    </p>
                </div>

                {/* Notification Bell */}
                <div className="relative" ref={dropdownRef}>
                    <button
                        type="button"
                        onClick={() => setNotifOpen(!notifOpen)}
                        className="relative rounded-lg p-2 text-gray-600 transition hover:bg-gray-100 focus:outline-none"
                        title="Order Notifications"
                    >
                        <FiBell className="text-xl" />

                        {pendingCount > 0 && (
                            <span className="absolute -right-1 -top-1 flex h-5 min-w-[20px] animate-pulse items-center justify-center rounded-full bg-red-500 px-1 text-[10px] font-bold text-white shadow-sm">
                                {pendingCount > 99 ? "99+" : pendingCount}
                            </span>
                        )}
                    </button>

                    {/* Notification Dropdown */}
                    {notifOpen && (
                        <div className="absolute right-0 z-50 mt-2 w-80 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl sm:w-96">
                            
                            {/* Header */}
                            <div className="flex items-center justify-between border-b border-gray-100 bg-gray-50/90 px-4 py-3">
                                <div className="flex items-center gap-2">
                                    <h4 className="text-sm font-bold text-gray-800">
                                        Order Notifications
                                    </h4>
                                    {pendingCount > 0 && (
                                        <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-semibold text-red-600">
                                            {pendingCount} Pending
                                        </span>
                                    )}
                                </div>

                                <button
                                    type="button"
                                    onClick={() => {
                                        setNotifOpen(false);
                                        navigate("/Control_Panel/0398736/manage-order");
                                    }}
                                    className="text-xs font-semibold text-[#2563EB] hover:underline"
                                >
                                    View All
                                </button>
                            </div>

                            {/* List */}
                            <div className="max-h-80 overflow-y-auto divide-y divide-gray-100">
                                {pendingOrders.length > 0 ? (
                                    pendingOrders.map((order) => {
                                        const orderIdDisplay =
                                            order?.orderId ||
                                            (order?._id
                                                ? `#${String(order._id).slice(-8)}`
                                                : "#N/A");

                                        const customerName =
                                            order?.user?.name ||
                                            order?.customer?.name ||
                                            order?.name ||
                                            "Customer";

                                        const amount = Number(
                                            order?.total || 0
                                        ).toFixed(2);

                                        return (
                                            <div
                                                key={order._id || order.orderId}
                                                onClick={() => {
                                                    setNotifOpen(false);
                                                    navigate("/Control_Panel/0398736/manage-order");
                                                }}
                                                className="flex cursor-pointer items-start gap-3 p-3.5 transition hover:bg-gray-50"
                                            >
                                                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#2563EB]/10 text-[#2563EB]">
                                                    <FiPackage size={17} />
                                                </div>

                                                <div className="min-w-0 flex-1">
                                                    <div className="flex items-center justify-between gap-1">
                                                        <p className="truncate text-xs font-bold text-gray-900">
                                                            Order {orderIdDisplay}
                                                        </p>
                                                        <span className="shrink-0 text-[10px] text-gray-400">
                                                            {formatTimeAgo(order?.createdAt)}
                                                        </span>
                                                    </div>

                                                    <p className="mt-0.5 truncate text-xs text-gray-600">
                                                        {customerName} • <span className="font-semibold text-gray-800">৳{amount}</span>
                                                    </p>

                                                    <div className="mt-1 flex items-center gap-1.5">
                                                        <span className="inline-flex items-center rounded bg-amber-100 px-1.5 py-0.5 text-[10px] font-medium text-amber-700">
                                                            Pending Action
                                                        </span>
                                                    </div>
                                                </div>
                                            </div>
                                        );
                                    })
                                ) : (
                                    <div className="p-6 text-center text-gray-500">
                                        <FiCheckCircle className="mx-auto mb-2 text-2xl text-gray-300" />
                                        <p className="text-xs font-medium">No pending order notifications</p>
                                        <p className="mt-0.5 text-[11px] text-gray-400">All orders have been updated</p>
                                    </div>
                                )}
                            </div>

                            {/* Footer */}
                            <div className="border-t border-gray-100 bg-gray-50 px-4 py-2.5 text-center">
                                <button
                                    type="button"
                                    onClick={() => {
                                        setNotifOpen(false);
                                        navigate("/Control_Panel/0398736/manage-order");
                                    }}
                                    className="text-xs font-semibold text-gray-700 transition hover:text-[#2563EB]"
                                >
                                    Go to Manage Orders →
                                </button>
                            </div>

                        </div>
                    )}
                </div>

                {/* Admin */}
                <div className="flex items-center gap-2">

                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2563EB] text-white">
                        <FiUser />
                    </div>

                    <div className="hidden md:block">
                        <p className="text-sm font-medium">
                            Admin
                        </p>

                        <p className="text-xs text-gray-400">
                            Administrator
                        </p>
                    </div>

                </div>

            </div>

        </header>
    );
};

export default DashBoardNav;