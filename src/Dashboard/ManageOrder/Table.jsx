
import { useMemo, useState } from "react";

import {
    FaBoxOpen,
    FaCalendarAlt,
    FaEye,
    FaSearch,
    FaFilter,
    FaRedoAlt,
    FaTrash,
    FaUser,
} from "react-icons/fa";

import OrderDetailsModal from "./OrderDetailsModal";

// =====================================================
// ORDER STATUS OPTIONS
// =====================================================
const ORDER_STATUS_OPTIONS = [
    "pending",
    "confirmed",
    "processing",
    "shipped",
    "delivered",
    "completed",
    "cancelled",
];

// =====================================================
// TABLE COMPONENT
// =====================================================
const Table = ({
    orders,
    loading,
    onDelete,
    onStatusChange,
}) => {
    const [selectedOrder, setSelectedOrder] = useState(null);
    const [updatingStatusId, setUpdatingStatusId] =
        useState(null);

    // =====================================================
    // FILTER STATES
    // =====================================================
    const [searchTerm, setSearchTerm] = useState("");
    const [statusFilter, setStatusFilter] = useState("all");
    const [dateFilter, setDateFilter] = useState("");

    // =====================================================
    // FORMAT LOCAL DATE + TIME
    // ADMIN PANEL USER'S LOCAL TIMEZONE
    // =====================================================
    const formatDateTime = (date) => {
        if (!date) {
            return {
                date: "N/A",
                time: "N/A",
            };
        }

        const formattedDate = new Date(date);

        if (Number.isNaN(formattedDate.getTime())) {
            return {
                date: "N/A",
                time: "N/A",
            };
        }

        const datePart =
            formattedDate.toLocaleDateString(undefined, {
                day: "2-digit",
                month: "2-digit",
                year: "numeric",
            });

        const timePart =
            formattedDate.toLocaleTimeString(undefined, {
                hour: "2-digit",
                minute: "2-digit",
                second: "2-digit",
                hour12: false,
            });

        return {
            date: datePart,
            time: timePart,
        };
    };

    // =====================================================
    // FORMAT EURO TOTAL
    // =====================================================
    const formatTotal = (total) => {
        const amount = Number(total);

        if (Number.isNaN(amount)) {
            return "0,00 €";
        }

        return (
            amount.toLocaleString("de-DE", {
                minimumFractionDigits: 2,
                maximumFractionDigits: 2,
            }) + " €"
        );
    };

    // =====================================================
    // CUSTOMER NAME
    // =====================================================
    const getCustomerName = (order) => {
        return (
            order?.customer?.name ||
            order?.user?.name ||
            order?.customerName ||
            "Guest Customer"
        );
    };

    // =====================================================
    // CUSTOMER EMAIL
    // =====================================================
    const getCustomerEmail = (order) => {
        return (
            order?.customer?.email ||
            order?.user?.email ||
            order?.email ||
            "N/A"
        );
    };

    // =====================================================
    // TOTAL
    // =====================================================
    const getTotal = (order) => {
        return (
            order?.total ??
            order?.totalAmount ??
            order?.grandTotal ??
            order?.amount ??
            0
        );
    };

    // =====================================================
    // STATUS
    // =====================================================
    const getStatus = (order) => {
        return (
            order?.orderStatus ||
            order?.status ||
            "pending"
        );
    };

    // =====================================================
    // ITEMS
    // =====================================================
    const getItems = (order) => {
        if (Array.isArray(order?.items)) {
            return order.items;
        }

        if (Array.isArray(order?.products)) {
            return order.products;
        }

        return [];
    };

    // =====================================================
    // TOTAL QUANTITY
    // =====================================================
    const getItemsCount = (order) => {
        const items = getItems(order);

        return items.reduce(
            (total, item) =>
                total + (Number(item?.quantity) || 1),
            0
        );
    };

    // =====================================================
    // STATUS STYLE
    // =====================================================
    const getStatusStyle = (status) => {
        const value = String(status).toLowerCase();

        if (value === "delivered") {
            return "bg-emerald-600 text-white border-emerald-600";
        }

        if (value === "completed") {
            return "bg-green-600 text-white border-green-600";
        }

        if (value === "shipped") {
            return "bg-blue-600 text-white border-blue-600";
        }

        if (value === "processing") {
            return "bg-purple-600 text-white border-purple-600";
        }

        if (value === "confirmed") {
            return "bg-indigo-600 text-white border-indigo-600";
        }

        if (
            value === "cancelled" ||
            value === "canceled"
        ) {
            return "bg-red-600 text-white border-red-600";
        }

        if (value === "pending") {
            return "bg-amber-600 text-white border-amber-600";
        }

        return "bg-gray-600 text-white border-gray-600";
    };

    // =====================================================
    // STATUS CHANGE
    // =====================================================
    const handleStatusChange = async (
        order,
        newStatus
    ) => {
        if (typeof onStatusChange !== "function") {
            return;
        }

        const orderDbId = order?._id;

        try {
            setUpdatingStatusId(orderDbId);

            await onStatusChange(order, newStatus);
        } finally {
            setUpdatingStatusId(null);
        }
    };

    // =====================================================
    // RESET FILTERS
    // =====================================================
    const resetFilters = () => {
        setSearchTerm("");
        setStatusFilter("all");
        setDateFilter("");
    };

    // =====================================================
    // ACTIVE FILTER CHECK
    // =====================================================
    const hasActiveFilters =
        searchTerm.trim() !== "" ||
        statusFilter !== "all" ||
        dateFilter !== "";

    // =====================================================
    // FILTER ORDERS
    // =====================================================
    const filteredOrders = useMemo(() => {
        if (!Array.isArray(orders)) {
            return [];
        }

        const search = searchTerm
            .trim()
            .toLowerCase();

        return orders.filter((order) => {
            // ---------------------------------------------
            // ORDER ID
            // ---------------------------------------------
            const orderId = String(
                order?.orderId ||
                    order?._id ||
                    ""
            ).toLowerCase();

            // ---------------------------------------------
            // CUSTOMER NAME
            // ---------------------------------------------
            const customerName =
                getCustomerName(order).toLowerCase();

            // ---------------------------------------------
            // CUSTOMER EMAIL
            // ---------------------------------------------
            const customerEmail =
                getCustomerEmail(order).toLowerCase();

            // ---------------------------------------------
            // SEARCH
            // ---------------------------------------------
            const matchesSearch =
                !search ||
                orderId.includes(search) ||
                customerName.includes(search) ||
                customerEmail.includes(search);

            // ---------------------------------------------
            // ORDER STATUS
            // ---------------------------------------------
            const orderStatus = String(
                getStatus(order)
            ).toLowerCase();

            const matchesStatus =
                statusFilter === "all" ||
                orderStatus ===
                    statusFilter.toLowerCase();

            // ---------------------------------------------
            // DATE
            // ---------------------------------------------
            let matchesDate = true;

            if (dateFilter) {
                const orderDate = new Date(
                    order?.createdAt
                );

                if (
                    Number.isNaN(
                        orderDate.getTime()
                    )
                ) {
                    matchesDate = false;
                } else {
                    const year =
                        orderDate.getFullYear();

                    const month = String(
                        orderDate.getMonth() + 1
                    ).padStart(2, "0");

                    const day = String(
                        orderDate.getDate()
                    ).padStart(2, "0");

                    const formattedOrderDate =
                        `${year}-${month}-${day}`;

                    matchesDate =
                        formattedOrderDate ===
                        dateFilter;
                }
            }

            return (
                matchesSearch &&
                matchesStatus &&
                matchesDate
            );
        });
    }, [
        orders,
        searchTerm,
        statusFilter,
        dateFilter,
    ]);

    // =====================================================
    // LOADING
    // =====================================================
    if (loading) {
        return (
            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm">
                {/* FILTER SKELETON */}
                <div className="border-b border-gray-200 bg-white p-4">
                    <div className="mb-4 h-5 w-32 animate-pulse rounded bg-gray-200" />

                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                        {[...Array(3)].map(
                            (_, index) => (
                                <div
                                    key={index}
                                    className="h-11 animate-pulse rounded-xl bg-gray-100"
                                />
                            )
                        )}
                    </div>
                </div>

                {/* TABLE SKELETON */}
                <div className="overflow-x-auto">
                    <table className="w-full min-w-[1100px]">
                        <thead>
                            <tr className="border-b border-gray-200 bg-gray-50">
                                {[
                                    "Order",
                                    "Customer",
                                    "Items",
                                    "Total",
                                    "Status",
                                    "Date",
                                    "Action",
                                ].map((heading) => (
                                    <th
                                        key={heading}
                                        className="px-5 py-4 text-center text-xs font-semibold uppercase tracking-wider text-gray-500"
                                    >
                                        {heading}
                                    </th>
                                ))}
                            </tr>
                        </thead>

                        <tbody>
                            {[...Array(6)].map(
                                (_, index) => (
                                    <tr
                                        key={index}
                                        className="animate-pulse border-b border-gray-100"
                                    >
                                        {[...Array(7)].map(
                                            (_, cell) => (
                                                <td
                                                    key={cell}
                                                    className="px-5 py-5"
                                                >
                                                    <div className="mx-auto h-4 w-20 rounded bg-gray-200" />
                                                </td>
                                            )
                                        )}
                                    </tr>
                                )
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        );
    }

    // =====================================================
    // EMPTY ORIGINAL ORDERS
    // =====================================================
    if (!orders || orders.length === 0) {
        return (
            <div className="flex min-h-[400px] flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white px-6 text-center shadow-sm">
                <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
                    <FaBoxOpen className="text-3xl text-gray-400" />
                </div>

                <h3 className="text-lg font-semibold text-gray-800">
                    No Orders Found
                </h3>

                <p className="mt-1 text-sm text-gray-500">
                    There are currently no customer
                    orders to display.
                </p>
            </div>
        );
    }

    return (
        <>
            {/* =====================================================
                FILTER SECTION
            ===================================================== */}
            <div className="mb-5 overflow-hidden  border border-gray-200 bg-white shadow-sm">
                {/* FILTER HEADER */}
                <div className="flex flex-col gap-3 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-white px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center bg-[#498520] shadow-sm">
                            <FaFilter className="text-white" />
                        </div>

                        <div>
                            <h3 className="text-base font-bold text-gray-800">
                                Order Filters
                            </h3>

                            <p className="text-xs text-gray-500">
                                Search and filter orders
                            </p>
                        </div>
                    </div>

                    <div className="flex items-center gap-3">
                        <span className=" bg-[#498520] px-3 py-1.5 text-xs font-semibold text-white">
                            Showing{" "}
                            {filteredOrders.length} of{" "}
                            {orders.length} Orders
                        </span>

                        {hasActiveFilters && (
                            <button
                                type="button"
                                onClick={resetFilters}
                                className="inline-flex items-center gap-2  border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-600 transition hover:border-red-200 hover:bg-red-50 hover:text-red-600"
                            >
                                <FaRedoAlt />
                                Reset
                            </button>
                        )}
                    </div>
                </div>

                {/* FILTER CONTROLS */}
                <div className="p-4">
                    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
                        {/* SEARCH */}
                        <div className="relative">
                            <FaSearch className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-gray-400" />

                            <input
                                type="text"
                                value={searchTerm}
                                onChange={(event) =>
                                    setSearchTerm(
                                        event.target.value
                                    )
                                }
                                placeholder="Search order, customer..."
                                className="h-11 w-full  border border-gray-200 bg-gray-50 pl-11 pr-4 text-sm text-gray-700 outline-none transition placeholder:text-gray-400 focus:border-[#498520] focus:bg-white focus:ring-2 focus:ring-[#498520]/10"
                            />
                        </div>

                        {/* ORDER STATUS */}
                        <div className="relative">
                            <FaBoxOpen className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-[#498520]" />

                            <select
                                value={statusFilter}
                                onChange={(event) =>
                                    setStatusFilter(
                                        event.target.value
                                    )
                                }
                                className="h-11 w-full appearance-none border border-gray-200 bg-gray-50 px-10 pr-9 text-sm font-medium capitalize text-gray-700 outline-none transition focus:border-[#498520] focus:bg-white focus:ring-2 focus:ring-[#498520]/10"
                            >
                                <option value="all">
                                    All Order Status
                                </option>

                                {ORDER_STATUS_OPTIONS.map(
                                    (status) => (
                                        <option
                                            key={status}
                                            value={status}
                                        >
                                            {status
                                                .charAt(0)
                                                .toUpperCase() +
                                                status.slice(
                                                    1
                                                )}
                                        </option>
                                    )
                                )}
                            </select>

                            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-xs text-gray-400">
                                ▼
                            </span>
                        </div>

                        {/* DATE */}
                        <div className="relative">
                            <FaCalendarAlt className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm text-[#498520]" />

                            <input
                                type="date"
                                value={dateFilter}
                                onChange={(event) =>
                                    setDateFilter(
                                        event.target.value
                                    )
                                }
                                className="h-11 w-full  border border-gray-200 bg-gray-50 px-10 pr-4 text-sm font-medium text-gray-700 outline-none transition focus:border-[#498520] focus:bg-white focus:ring-2 focus:ring-[#498520]/10"
                            />
                        </div>
                    </div>

                    {/* ACTIVE FILTERS */}
                    {hasActiveFilters && (
                        <div className="mt-3 flex flex-wrap items-center gap-2">
                            <span className="text-xs font-semibold text-gray-500">
                                Active:
                            </span>

                            {searchTerm.trim() && (
                                <span className=" bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
                                    Search: {searchTerm}
                                </span>
                            )}

                            {statusFilter !== "all" && (
                                <span className=" bg-purple-50 px-3 py-1 text-xs font-medium capitalize text-purple-700">
                                    Status: {statusFilter}
                                </span>
                            )}

                            {dateFilter && (
                                <span className=" bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
                                    Date: {dateFilter}
                                </span>
                            )}
                        </div>
                    )}
                </div>
            </div>

            {/* =====================================================
                NO FILTER RESULT
            ===================================================== */}
            {filteredOrders.length === 0 ? (
                <div className="flex min-h-[350px] flex-col items-center justify-center rounded-2xl border border-gray-200 bg-white px-6 text-center shadow-sm">
                    <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
                        <FaFilter className="text-2xl text-gray-400" />
                    </div>

                    <h3 className="text-lg font-semibold text-gray-800">
                        No Matching Orders
                    </h3>

                    <p className="mt-1 max-w-md text-sm text-gray-500">
                        No orders match your selected
                        filters. Try changing the search
                        or filter options.
                    </p>

                    <button
                        type="button"
                        onClick={resetFilters}
                        className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#498520] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3d711b]"
                    >
                        <FaRedoAlt />
                        Reset Filters
                    </button>
                </div>
            ) : (
                /* =====================================================
                    TABLE
                ===================================================== */
                <div className="overflow-hidden border border-gray-200 bg-white shadow-sm">
                    <div className="overflow-x-auto">
                        <table className="w-full min-w-[1100px]">
                            <thead>
                                <tr className="border-b border-gray-200 bg-[#498520] text-white">
                                    {/* ORDER */}
                                    <th className="px-5 py-4 text-center text-xs font-semibold uppercase tracking-wider">
                                        Order
                                    </th>

                                    {/* CUSTOMER */}
                                    <th className="px-5 py-4 text-center text-xs font-semibold uppercase tracking-wider">
                                        Customer
                                    </th>

                                    {/* ITEMS */}
                                    <th className="px-5 py-4 text-center text-xs font-semibold uppercase tracking-wider">
                                        Items
                                    </th>

                                    {/* TOTAL */}
                                    <th className="px-5 py-4 text-center text-xs font-semibold uppercase tracking-wider">
                                        Total
                                    </th>

                                    {/* STATUS */}
                                    <th className="px-5 py-4 text-center text-xs font-semibold uppercase tracking-wider">
                                        Status
                                    </th>

                                    {/* DATE */}
                                    <th className="px-5 py-4 text-center text-xs font-semibold uppercase tracking-wider">
                                        Date
                                    </th>

                                    {/* ACTION */}
                                    <th className="px-5 py-4 text-center text-xs font-semibold uppercase tracking-wider">
                                        Action
                                    </th>
                                </tr>
                            </thead>

                            <tbody>
                                {filteredOrders.map(
                                    (
                                        order,
                                        index
                                    ) => {
                                        const items =
                                            getItems(
                                                order
                                            );

                                        const customerName =
                                            getCustomerName(
                                                order
                                            );

                                        const customerEmail =
                                            getCustomerEmail(
                                                order
                                            );

                                        const status =
                                            getStatus(
                                                order
                                            );

                                        const itemsCount =
                                            getItemsCount(
                                                order
                                            );

                                        const total =
                                            getTotal(
                                                order
                                            );

                                        const dateTime =
                                            formatDateTime(
                                                order?.createdAt
                                            );

                                        const orderId =
                                            order?.orderId ||
                                            order?._id ||
                                            `ORDER-${
                                                index + 1
                                            }`;

                                        return (
                                            <tr
                                                key={
                                                    order?._id ||
                                                    order?.orderId ||
                                                    index
                                                }
                                                className="border-b border-gray-100 transition hover:bg-gray-50"
                                            >
                                                {/* ORDER */}
                                                <td className="px-5 py-5 text-center">
                                                    <div className="flex items-center justify-center gap-3">
                                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#498520]">
                                                            <FaBoxOpen className="text-white" />
                                                        </div>

                                                        <div className="text-left">
                                                            <p className="font-semibold text-gray-800">
                                                                {
                                                                    orderId
                                                                }
                                                            </p>

                                                            <p className="text-xs text-gray-400">
                                                                Order
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>

                                                {/* CUSTOMER */}
                                                <td className="px-5 py-5">
                                                    <div className="flex items-center justify-center gap-3">
                                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-blue-600">
                                                            <FaUser className="text-sm text-white" />
                                                        </div>

                                                        <div className="min-w-0 text-left">
                                                            <p className="max-w-[180px] truncate font-medium text-gray-800">
                                                                {
                                                                    customerName
                                                                }
                                                            </p>

                                                            <p className="max-w-[180px] truncate text-xs text-gray-500">
                                                                {
                                                                    customerEmail
                                                                }
                                                            </p>
                                                        </div>
                                                    </div>
                                                </td>

                                                {/* ITEMS */}
                                                <td className="px-5 py-5 text-center">
                                                    <span className="inline-flex bg-[#498520] px-3 py-1.5 text-sm font-semibold text-white">
                                                        {
                                                            itemsCount
                                                        }{" "}
                                                        {itemsCount ===
                                                        1
                                                            ? "Item"
                                                            : "Items"}
                                                    </span>

                                                    {items.length >
                                                        1 && (
                                                        <p className="mt-1 text-xs text-gray-400">
                                                            {
                                                                items.length
                                                            }{" "}
                                                            Products
                                                        </p>
                                                    )}
                                                </td>

                                                {/* TOTAL */}
                                                <td className="px-5 py-5 text-center">
                                                    <span className="font-semibold text-gray-800">
                                                        {formatTotal(
                                                            total
                                                        )}
                                                    </span>
                                                </td>

                                                {/* STATUS */}
                                                <td className="px-5 py-5 text-center">
                                                    <select
                                                        value={String(
                                                            status
                                                        ).toLowerCase()}
                                                        onChange={(
                                                            event
                                                        ) =>
                                                            handleStatusChange(
                                                                order,
                                                                event
                                                                    .target
                                                                    .value
                                                            )
                                                        }
                                                        disabled={
                                                            updatingStatusId ===
                                                            order?._id
                                                        }
                                                        className={`inline-flex min-w-[130px] cursor-pointer border px-3 py-1.5 text-xs font-semibold capitalize outline-none transition disabled:cursor-not-allowed disabled:opacity-60 ${getStatusStyle(
                                                            status
                                                        )}`}
                                                        title="Update order status"
                                                    >
                                                        {ORDER_STATUS_OPTIONS.map(
                                                            (
                                                                option
                                                            ) => (
                                                                <option
                                                                    key={
                                                                        option
                                                                    }
                                                                    value={
                                                                        option
                                                                    }
                                                                    className="bg-white capitalize text-gray-800"
                                                                >
                                                                    {
                                                                        option
                                                                    }
                                                                </option>
                                                            )
                                                        )}
                                                    </select>
                                                </td>

                                                {/* DATE + TIME */}
                                                <td className="px-5 py-5 text-center">
                                                    <div className="flex flex-col items-center justify-center">
                                                        <div className="flex items-center gap-2 text-sm font-medium text-gray-700">
                                                            <FaCalendarAlt className="text-[#498520]" />

                                                            <span>
                                                                {
                                                                    dateTime.date
                                                                }
                                                            </span>
                                                        </div>

                                                        <span className="mt-1 text-xs text-gray-400">
                                                            {
                                                                dateTime.time
                                                            }
                                                        </span>
                                                    </div>
                                                </td>

                                                {/* ACTION */}
                                                <td className="px-5 py-5 text-center">
                                                    <div className="flex items-center justify-center gap-2">
                                                        {/* VIEW */}
                                                        <button
                                                            type="button"
                                                            onClick={() =>
                                                                setSelectedOrder(
                                                                    order
                                                                )
                                                            }
                                                            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-gray-200 bg-blue-600 text-white transition-all duration-200 hover:border-blue-700 hover:bg-blue-700"
                                                            title="View Order Details"
                                                        >
                                                            <FaEye />
                                                        </button>

                                                        {/* DELETE */}
                                                        <button
                                                            type="button"
                                                            onClick={() => {
                                                                if (
                                                                    typeof onDelete ===
                                                                    "function"
                                                                ) {
                                                                    onDelete(
                                                                        order
                                                                    );
                                                                }
                                                            }}
                                                            className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-red-200 bg-red-600 text-white transition-all duration-200 hover:border-red-500 hover:bg-red-500"
                                                            title="Delete Order"
                                                        >
                                                            <FaTrash />
                                                        </button>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    }
                                )}
                            </tbody>
                        </table>
                    </div>
                </div>
            )}

            {/* =====================================================
                ORDER DETAILS MODAL
            ===================================================== */}
            {selectedOrder && (
                <OrderDetailsModal
                    order={selectedOrder}
                    onClose={() =>
                        setSelectedOrder(null)
                    }
                />
            )}
        </>
    );
};

export default Table;
