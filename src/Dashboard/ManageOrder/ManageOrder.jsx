import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

import {
    FaBoxOpen,
    FaClock,
    FaCogs,
    FaCheckCircle,
    FaTruck,
    FaTimesCircle,
    FaClipboardCheck,
    FaArrowLeft,
    FaArrowRight,
} from "react-icons/fa";

import Table from "./Table";
import DashboardCardSkeleton from "../Dashboard_page/DashboardCardSkeleton";

const ManageOrder = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);

    // =====================================================
    // PAGINATION STATES
    // =====================================================

    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);

    // =====================================================
    // FETCH ALL ORDERS
    // =====================================================

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                setLoading(true);

                const response = await axios.get(
                    "https://koly-server-umber.vercel.app/admin/orders",
                    {
                        withCredentials: true,
                    }
                );

                if (response.data?.success) {
                    setOrders(response.data.orders || []);
                } else {
                    setOrders([]);

                    Swal.fire({
                        icon: "error",
                        title: "Failed",
                        text:
                            response.data?.message ||
                            "Failed to load orders",
                        confirmButtonColor: "#2563EB",
                    });
                }
            } catch (error) {
                console.error(
                    "GET ADMIN ORDERS ERROR:",
                    error
                );

                setOrders([]);

                Swal.fire({
                    icon: "error",
                    title: "Error",
                    text:
                        error?.response?.data?.message ||
                        "Failed to load orders",
                    confirmButtonColor: "#2563EB",
                });
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    // =====================================================
    // GET ORDER STATUS
    // =====================================================

    const getStatus = (order) => {
        return String(
            order?.orderStatus ||
                order?.status ||
                "pending"
        ).toLowerCase();
    };

    // =====================================================
    // ORDER COUNTS
    // =====================================================

    const totalOrders = orders.length;

    const deliveredOrders = orders.filter(
        (order) =>
            getStatus(order) === "delivered"
    ).length;

    const completedOrders = orders.filter(
        (order) =>
            getStatus(order) === "completed"
    ).length;

    const shippedOrders = orders.filter(
        (order) =>
            getStatus(order) === "shipped"
    ).length;

    const processingOrders = orders.filter(
        (order) =>
            getStatus(order) === "processing"
    ).length;

    const confirmedOrders = orders.filter(
        (order) =>
            getStatus(order) === "confirmed"
    ).length;

    const cancelledOrders = orders.filter(
        (order) =>
            getStatus(order) === "cancelled" ||
            getStatus(order) === "canceled"
    ).length;

    const pendingOrders = orders.filter(
        (order) =>
            getStatus(order) === "pending"
    ).length;

    // =====================================================
    // UPDATE ORDER STATUS
    // =====================================================

    const handleStatusChange = async (
        order,
        newStatus
    ) => {
        const orderDbId = order?._id;

        if (!orderDbId) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Invalid order ID",
                confirmButtonColor: "#2563EB",
            });

            return;
        }

        const currentStatus = getStatus(order);

        if (
            String(currentStatus).toLowerCase() ===
            String(newStatus).toLowerCase()
        ) {
            return;
        }

        try {
            const response = await axios.patch(
                `https://koly-server-umber.vercel.app/admin/orders/${orderDbId}/status`,
                {
                    orderStatus: newStatus,
                },
                {
                    withCredentials: true,
                }
            );

            if (response.data?.success) {
                setOrders((prevOrders) =>
                    prevOrders.map((item) =>
                        item._id === orderDbId
                            ? {
                                  ...item,
                                  orderStatus: newStatus,
                                  status: newStatus,
                                  updatedAt:
                                      response.data
                                          ?.updatedAt ||
                                      new Date().toISOString(),
                              }
                            : item
                    )
                );

                window.dispatchEvent(new Event("adminOrdersUpdated"));

                await Swal.fire({
                    icon: "success",
                    title: "Status Updated",
                    text: "Order status updated successfully.",
                    confirmButtonColor: "#2563EB",
                    timer: 1500,
                    showConfirmButton: false,
                });
            } else {
                throw new Error(
                    response.data?.message ||
                        "Failed to update order status"
                );
            }
        } catch (error) {
            console.error(
                "UPDATE ORDER STATUS ERROR:",
                error
            );

            Swal.fire({
                icon: "error",
                title: "Update Failed",
                text:
                    error?.response?.data?.message ||
                    error?.message ||
                    "Failed to update order status",
                confirmButtonColor: "#2563EB",
            });
        }
    };

    // =====================================================
    // DELETE ORDER
    // =====================================================

    const handleDelete = async (order) => {
        const orderDbId = order?._id;

        const orderId =
            order?.orderId ||
            orderDbId ||
            "this order";

        if (!orderDbId) {
            Swal.fire({
                icon: "error",
                title: "Error",
                text: "Invalid order ID",
                confirmButtonColor: "#2563EB",
            });

            return;
        }

        const result = await Swal.fire({
            icon: "warning",
            title: "Delete Order?",
            html: `
                <p>Are you sure you want to delete</p>
                <strong>${orderId}</strong>
                <p class="mt-2">
                    Product stock will be restored automatically.
                </p>
            `,
            showCancelButton: true,
            confirmButtonText: "Yes, Delete",
            cancelButtonText: "Cancel",
            confirmButtonColor: "#dc2626",
            cancelButtonColor: "#6b7280",
            reverseButtons: true,
        });

        if (!result.isConfirmed) {
            return;
        }

        try {
            const response = await axios.delete(
                `https://koly-server-umber.vercel.app/admin/orders/${orderDbId}`,
                {
                    withCredentials: true,
                }
            );

            if (response.data?.success) {
                setOrders((prevOrders) =>
                    prevOrders.filter(
                        (item) =>
                            item._id !== orderDbId
                    )
                );

                await Swal.fire({
                    icon: "success",
                    title: "Order Deleted",
                    text:
                        response.data?.message ||
                        "Order deleted and stock restored successfully.",
                    confirmButtonColor: "#2563EB",
                    timer: 1800,
                    showConfirmButton: false,
                });
            } else {
                throw new Error(
                    response.data?.message ||
                        "Failed to delete order"
                );
            }
        } catch (error) {
            console.error(
                "DELETE ORDER ERROR:",
                error
            );

            Swal.fire({
                icon: "error",
                title: "Delete Failed",
                text:
                    error?.response?.data?.message ||
                    error?.message ||
                    "Failed to delete order",
                confirmButtonColor: "#2563EB",
            });
        }
    };

    // =====================================================
    // PAGINATION
    // =====================================================

    const totalPages = Math.ceil(
        orders.length / itemsPerPage
    );

    const startIndex =
        (currentPage - 1) * itemsPerPage;

    const endIndex =
        startIndex + itemsPerPage;

    const paginatedOrders = orders.slice(
        startIndex,
        endIndex
    );

    // =====================================================
    // GET PAGE NUMBERS
    // =====================================================

    const getPageNumbers = () => {
        const delta = 1;

        const range = [];
        const rangeWithDots = [];

        let l;

        for (
            let i = 1;
            i <= totalPages;
            i++
        ) {
            if (
                i === 1 ||
                i === totalPages ||
                (i >= currentPage - delta &&
                    i <= currentPage + delta)
            ) {
                range.push(i);
            }
        }

        for (const i of range) {
            if (l !== undefined) {
                if (i - l === 2) {
                    rangeWithDots.push(l + 1);
                } else if (i - l !== 1) {
                    rangeWithDots.push("...");
                }
            }

            rangeWithDots.push(i);

            l = i;
        }

        return rangeWithDots;
    };

    // =====================================================
    // RESET PAGE WHEN ITEMS PER PAGE CHANGES
    // =====================================================

    useEffect(() => {
        setCurrentPage(1);
    }, [itemsPerPage]);

    // =====================================================
    // KEEP PAGE VALID
    // =====================================================

    useEffect(() => {
        if (
            totalPages > 0 &&
            currentPage > totalPages
        ) {
            setCurrentPage(totalPages);
        }
    }, [totalPages, currentPage]);

    // =====================================================
    // ORDER CARDS
    // =====================================================

    const cards = [
        {
            title: "Total",
            description: "All orders",
            value: totalOrders,
            icon: FaBoxOpen,
            bg: "bg-gradient-to-r from-red-700 to-red-500",
        },
        {
            title: "Delivered",
            description: "Successfully delivered",
            value: deliveredOrders,
            icon: FaCheckCircle,
            bg: "bg-gradient-to-r from-green-800 to-lime-500",
        },
        {
            title: "Completed",
            description: "Successfully completed",
            value: completedOrders,
            icon: FaCheckCircle,
            bg: "bg-gradient-to-r from-emerald-700 to-emerald-400",
        },
        {
            title: "Shipped",
            description: "Orders on the way",
            value: shippedOrders,
            icon: FaTruck,
            bg: "bg-gradient-to-r from-blue-800 to-blue-500",
        },
        {
            title: "Processing",
            description: "Currently processing",
            value: processingOrders,
            icon: FaCogs,
            bg: "bg-gradient-to-r from-purple-800 to-purple-500",
        },
        {
            title: "Confirmed",
            description: "Confirmed orders",
            value: confirmedOrders,
            icon: FaClipboardCheck,
            bg: "bg-gradient-to-r from-indigo-800 to-indigo-500",
        },
        {
            title: "Cancelled",
            description: "Cancelled orders",
            value: cancelledOrders,
            icon: FaTimesCircle,
            bg: "bg-gradient-to-r from-red-800 to-rose-500",
        },
        {
            title: "Pending",
            description: "Waiting for confirmation",
            value: pendingOrders,
            icon: FaClock,
            bg: "bg-gradient-to-r from-amber-700 to-yellow-500",
        },
    ];

    // =====================================================
    // UI
    // =====================================================

    return (
        <section className="w-full">

            {/* =====================================================
                ORDER SUMMARY CARDS
            ===================================================== */}

            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                {loading ? (
                    Array.from({ length: 8 }).map((_, i) => (
                        <DashboardCardSkeleton key={`order-card-skel-${i}`} />
                    ))
                ) : (
                    cards.map((card) => {
                        const Icon = card.icon;

                        return (
                            <div
                                key={card.title}
                                className={`group relative overflow-hidden  p-5 text-white shadow-md transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${card.bg}`}
                            >
                                {/* Decorative Circle */}

                                <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-white/10 transition-transform duration-300 group-hover:scale-125" />

                                <div className="relative flex items-center justify-between">

                                    {/* CARD CONTENT */}

                                    <div>
                                        <p className="text-sm font-semibold text-white">
                                            {card.title} Orders
                                        </p>

                                        <h3 className="mt-1 text-2xl font-bold text-white">
                                            {card.value.toLocaleString()}
                                        </h3>

                                        <p className="mt-1 text-xs text-white/90">
                                            {card.description}
                                        </p>
                                    </div>

                                    {/* CARD ICON */}

                                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-white/20 backdrop-blur-sm transition-all duration-300 group-hover:bg-white/25">
                                        <Icon className="text-xl text-white" />
                                    </div>
                                </div>
                            </div>
                        );
                    })
                )}
            </div>



            {/* =====================================================
                ORDERS TABLE
            ===================================================== */}

            <Table
                orders={paginatedOrders}
                loading={loading}
                onStatusChange={handleStatusChange}
                onDelete={handleDelete}
            />

            {/* =====================================================
                PAGINATION
            ===================================================== */}

            {!loading && orders.length > 0 && (
                <div className="sticky bottom-0 z-10 mt-4 flex flex-col gap-4 border border-gray-200 bg-white px-4 py-3 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] sm:flex-row sm:items-center sm:justify-between">

                    {/* =================================================
                        LEFT - SHOWING
                    ================================================= */}

                    <div className="flex items-center gap-2 text-sm text-gray-500">

                        <span>
                            Showing
                        </span>

                        <select
                            value={itemsPerPage}
                            onChange={(e) =>
                                setItemsPerPage(
                                    Number(
                                        e.target.value
                                    )
                                )
                            }
                            className="h-8 cursor-pointer rounded-md border border-gray-200 bg-gray-50 px-2 text-sm font-medium text-gray-700 outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                        >
                            <option value={5}>
                                5
                            </option>

                            <option value={10}>
                                10
                            </option>

                            <option value={20}>
                                20
                            </option>

                            <option value={50}>
                                50
                            </option>
                        </select>

                        <span>
                            Out of{" "}
                            <span className="font-semibold text-gray-800">
                                {orders.length}
                            </span>
                        </span>
                    </div>

                    {/* =================================================
                        RIGHT - PAGINATION
                    ================================================= */}

                    {totalPages > 1 && (
                        <div className="flex items-center gap-2">

                            {/* PREVIOUS */}

                            <button
                                type="button"
                                disabled={
                                    currentPage === 1
                                }
                                onClick={() =>
                                    setCurrentPage(
                                        (prev) =>
                                            Math.max(
                                                prev - 1,
                                                1
                                            )
                                    )
                                }
                                className="flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#2563EB]"
                            >
                                <FaArrowLeft
                                    size={12}
                                />

                                Previous
                            </button>

                            {/* PAGE NUMBERS */}

                            <div className="flex items-center gap-1">

                                {getPageNumbers().map(
                                    (
                                        page,
                                        index
                                    ) =>
                                        page ===
                                        "..." ? (
                                            <span
                                                key={`dots-${index}`}
                                                className="flex h-9 w-9 items-center justify-center text-sm font-medium text-gray-400"
                                            >
                                                ...
                                            </span>
                                        ) : (
                                            <button
                                                key={page}
                                                type="button"
                                                onClick={() =>
                                                    setCurrentPage(
                                                        page
                                                    )
                                                }
                                                className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-semibold transition ${
                                                    currentPage ===
                                                    page
                                                        ? "border border-gray-800 bg-white text-gray-900 shadow-sm"
                                                        : "text-gray-300 hover:text-gray-500"
                                                }`}
                                            >
                                                {page}
                                            </button>
                                        )
                                )}

                            </div>

                            {/* NEXT */}

                            <button
                                type="button"
                                disabled={
                                    currentPage ===
                                    totalPages
                                }
                                onClick={() =>
                                    setCurrentPage(
                                        (prev) =>
                                            Math.min(
                                                prev + 1,
                                                totalPages
                                            )
                                    )
                                }
                                className="flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#2563EB]"
                            >
                                Next

                                <FaArrowRight
                                    size={12}
                                />
                            </button>

                        </div>
                    )}

                </div>
            )}

        </section>
    );
};

export default ManageOrder;