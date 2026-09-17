
import { useEffect, useMemo, useState } from "react";

import axios from "axios";
import Swal from "sweetalert2";

import {
    FaUsers,
    FaUserCheck,
    FaUserSlash,
    FaUser,
    FaSearch,
    FaSortAmountDown,
    FaTimes,
    FaArrowLeft,
    FaArrowRight,
    FaFilter 
} from "react-icons/fa";

import Table from "./Table";

// =====================================================
// USER SKELETON
// =====================================================

const UserSkeleton = () => {
    return (
        <div className="w-full animate-pulse">
            {/* =================================================
                TOP 4 CARD SKELETON
            ================================================= */}

            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {[1, 2, 3, 4].map((item) => (
                    <div
                        key={item}
                        className="rounded-xl bg-gray-200 p-5"
                    >
                        <div className="flex items-center justify-between">
                            <div className="w-full">
                                <div className="h-4 w-24 rounded bg-gray-300" />

                                <div className="mt-3 h-8 w-16 rounded bg-gray-300" />

                                <div className="mt-2 h-3 w-32 rounded bg-gray-300" />
                            </div>

                            <div className="ml-4 h-12 w-12 shrink-0 rounded-lg bg-gray-300" />
                        </div>
                    </div>
                ))}
            </div>

            {/* =================================================
                FILTER BAR SKELETON
            ================================================= */}

            <div className="mb-5 flex flex-col gap-3 rounded-xl border border-gray-200 bg-white p-3 shadow-sm lg:flex-row lg:items-center">
                <div className="h-10 w-full rounded-lg bg-gray-200 lg:flex-1" />

                <div className="h-10 w-full rounded-lg bg-gray-200 sm:w-auto lg:w-[145px]" />

                <div className="h-10 w-full rounded-lg bg-gray-200 sm:w-auto lg:w-[160px]" />

                <div className="h-5 w-14 rounded bg-gray-200" />

                <div className="h-10 w-full rounded-lg bg-gray-200 sm:w-20" />
            </div>

            {/* =================================================
                TABLE SKELETON
            ================================================= */}

            <div className="w-full overflow-x-auto rounded-xl border border-gray-200 bg-white">
                <div className="min-w-[1400px]">
                    {/* Header */}
                    <div className="grid grid-cols-10 gap-4 bg-gray-200 px-6 py-4">
                        {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(
                            (item) => (
                                <div
                                    key={item}
                                    className="mx-auto h-4 w-16 rounded bg-gray-300"
                                />
                            )
                        )}
                    </div>

                    {/* Rows */}
                    {[1, 2, 3, 4, 5, 6].map((row) => (
                        <div
                            key={row}
                            className="grid grid-cols-10 items-center gap-4 border-b border-gray-100 px-6 py-5"
                        >
                            {[1, 2, 3, 4, 5, 6, 7].map(
                                (cell) => (
                                    <div
                                        key={cell}
                                        className="mx-auto h-4 w-20 rounded bg-gray-200"
                                    />
                                )
                            )}

                            <div className="mx-auto h-6 w-16 rounded-full bg-gray-200" />

                            <div className="mx-auto h-6 w-16 rounded-full bg-gray-200" />

                            <div className="flex justify-center gap-2">
                                <div className="h-9 w-9 rounded-lg bg-gray-200" />
                                <div className="h-9 w-9 rounded-lg bg-gray-200" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            {/* =================================================
                PAGINATION SKELETON
            ================================================= */}

            <div className="mt-4 border border-gray-200 bg-white px-4 py-3 shadow-sm">
                <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="h-5 w-40 bg-gray-200" />

                    <div className="flex items-center gap-1">
                        <div className="h-9 w-9 rounded-lg bg-gray-200" />
                        <div className="h-9 w-9 rounded-lg bg-gray-200" />
                        <div className="h-9 w-9 rounded-lg bg-gray-200" />
                        <div className="h-9 w-9 rounded-lg bg-gray-200" />
                        <div className="h-9 w-9 rounded-lg bg-gray-200" />
                    </div>
                </div>
            </div>
        </div>
    );
};

// =====================================================
// MANAGE USERS
// =====================================================

const MangeUsers = () => {
    const [users, setUsers] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    // =====================================================
    // FILTER STATES
    // =====================================================

    const [search, setSearch] = useState("");

    const [statusFilter, setStatusFilter] =
        useState("all");

    const [sortBy, setSortBy] =
        useState("newest");

    // =====================================================
    // PAGINATION STATES
    // =====================================================

    const [currentPage, setCurrentPage] =
        useState(1);

    const [itemsPerPage, setItemsPerPage] =
        useState(10);

    // =====================================================
    // GET ALL USERS
    // =====================================================

    const getUsers = async () => {
        try {
            setLoading(true);

            setError("");

            const response = await axios.get(
                "https://api.kolystore.com/admin/users",
                {
                    withCredentials: true,
                }
            );

            if (response.data.success) {
                setUsers(
                    response.data.users || []
                );
            } else {
                setUsers([]);

                setError("Failed to get users");

                Swal.fire({
                    icon: "error",
                    title: "Failed",
                    text:
                        response.data.message ||
                        "Failed to get users",
                    confirmButtonColor:
                        "#498520",
                });
            }
        } catch (error) {
            console.error(
                "Get Users Error:",
                error
            );

            setUsers([]);

            if (
                error.response?.status === 401
            ) {
                setError(
                    "Please login first"
                );

                Swal.fire({
                    icon: "warning",
                    title: "Login Required",
                    text: "Please login first.",
                    confirmButtonColor:
                        "#498520",
                });
            } else if (
                error.response?.status === 403
            ) {
                setError(
                    "Only admin can access users"
                );

                Swal.fire({
                    icon: "error",
                    title: "Access Denied",
                    text:
                        "Only admin can access users.",
                    confirmButtonColor:
                        "#498520",
                });
            } else {
                const message =
                    error.response?.data
                        ?.message ||
                    "Failed to get users";

                setError(message);

                Swal.fire({
                    icon: "error",
                    title: "Something Went Wrong",
                    text: message,
                    confirmButtonColor:
                        "#498520",
                });
            }
        } finally {
            setLoading(false);
        }
    };

    // =====================================================
    // LOAD USERS
    // =====================================================

    useEffect(() => {
        getUsers();
    }, []);

    // =====================================================
    // USER STATISTICS
    // =====================================================

    const totalUsers = users.length;

    const activeUsers = users.filter(
        (user) =>
            user.status !== "blocked"
    ).length;

    const blockedUsers = users.filter(
        (user) =>
            user.status === "blocked"
    ).length;

    const customers = users.filter(
        (user) =>
            !user.role ||
            user.role.toLowerCase() ===
                "customer"
    ).length;

    // =====================================================
    // FILTER + SORT USERS
    // =====================================================

    const filteredUsers = useMemo(() => {
        let result = [...users];

        // =================================================
        // SEARCH
        // =================================================

        if (search.trim()) {
            const searchText =
                search.toLowerCase().trim();

            result = result.filter((user) => {
                const name =
                    user.name || "";

                const email =
                    user.email || "";

                const phone =
                    user.phone || "";

                const customerId =
                    user.customerId || "";

                return (
                    name
                        .toLowerCase()
                        .includes(searchText) ||
                    email
                        .toLowerCase()
                        .includes(searchText) ||
                    phone
                        .toLowerCase()
                        .includes(searchText) ||
                    customerId
                        .toLowerCase()
                        .includes(searchText)
                );
            });
        }

        // =================================================
        // STATUS FILTER
        // =================================================

        if (statusFilter !== "all") {
            result = result.filter((user) => {
                const status =
                    user.status ===
                    "blocked"
                        ? "blocked"
                        : "active";

                return (
                    status === statusFilter
                );
            });
        }

        // =================================================
        // SORT
        // =================================================

        result.sort((a, b) => {
            // Name A-Z
            if (sortBy === "name-asc") {
                return (
                    a.name || ""
                ).localeCompare(
                    b.name || ""
                );
            }

            // Name Z-A
            if (sortBy === "name-desc") {
                return (
                    b.name || ""
                ).localeCompare(
                    a.name || ""
                );
            }

            // Oldest
            if (sortBy === "oldest") {
                return (
                    new Date(
                        a.createdAt || 0
                    ) -
                    new Date(
                        b.createdAt || 0
                    )
                );
            }

            // Newest
            return (
                new Date(
                    b.createdAt || 0
                ) -
                new Date(
                    a.createdAt || 0
                )
            );
        });

        return result;
    }, [
        users,
        search,
        statusFilter,
        sortBy,
    ]);

    // =====================================================
    // PAGINATION
    // =====================================================

    const totalPages = Math.ceil(
        filteredUsers.length /
            itemsPerPage
    );

    const startIndex =
        (currentPage - 1) *
        itemsPerPage;

    const endIndex =
        startIndex + itemsPerPage;

    const paginatedUsers =
        filteredUsers.slice(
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

        for (let i of range) {
            if (l !== undefined) {
                if (i - l === 2) {
                    rangeWithDots.push(
                        l + 1
                    );
                } else if (i - l !== 1) {
                    rangeWithDots.push(
                        "..."
                    );
                }
            }

            rangeWithDots.push(i);

            l = i;
        }

        return rangeWithDots;
    };

    // =====================================================
    // RESET PAGE WHEN FILTER CHANGES
    // =====================================================

    useEffect(() => {
        setCurrentPage(1);
    }, [
        search,
        statusFilter,
        sortBy,
        itemsPerPage,
    ]);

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
    }, [
        totalPages,
        currentPage,
    ]);

    // =====================================================
    // RESET FILTERS
    // =====================================================

    const resetFilters = () => {
        setSearch("");

        setStatusFilter("all");

        setSortBy("newest");

        setCurrentPage(1);
    };

    // =====================================================
    // ACTIVE FILTER CHECK
    // =====================================================

    const hasActiveFilters =
        search.trim() !== "" ||
        statusFilter !== "all" ||
        sortBy !== "newest";

    // =====================================================
    // UI
    // =====================================================

    return (
        <div className="w-full">

            {/* =================================================
                LOADING
            ================================================= */}

            {loading ? (
                <UserSkeleton />
            ) : error ? (

                /* =================================================
                    ERROR
                ================================================= */

                <div className="flex min-h-[250px] items-center justify-center">
                    <div className="text-center">
                        <p className="text-sm font-medium text-red-500">
                            {error}
                        </p>

                        <button
                            type="button"
                            onClick={getUsers}
                            className="mt-4 rounded-lg bg-[#498520] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#3d711b]"
                        >
                            Try Again
                        </button>
                    </div>
                </div>

            ) : (

                <div className="flex min-h-screen flex-col">

                    {/* =================================================
                        MAIN CONTENT
                    ================================================= */}

                    <div className="flex-1">

                        {/* =================================================
                            TOP 4 USER CARDS
                        ================================================= */}

                        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                            {/* TOTAL USERS */}

                            <div className="rounded-xl bg-gradient-to-r from-[#a71919] to-[#ef3b3b] p-5 text-white shadow-md">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-semibold">
                                            Total Users
                                        </p>

                                        <h2 className="mt-2 text-2xl font-bold">
                                            {totalUsers}
                                        </h2>

                                        <p className="mt-1 text-xs text-white/90">
                                            Users registered
                                        </p>
                                    </div>

                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/20">
                                        <FaUsers size={20} />
                                    </div>
                                </div>
                            </div>

                            {/* ACTIVE USERS */}

                            <div className="rounded-xl bg-gradient-to-r from-[#185c2b] to-[#70c900] p-5 text-white shadow-md">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-semibold">
                                            Active Users
                                        </p>

                                        <h2 className="mt-2 text-2xl font-bold">
                                            {activeUsers}
                                        </h2>

                                        <p className="mt-1 text-xs text-white/90">
                                            Currently active users
                                        </p>
                                    </div>

                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/20">
                                        <FaUserCheck size={20} />
                                    </div>
                                </div>
                            </div>

                            {/* BLOCKED USERS */}

                            <div className="rounded-xl bg-gradient-to-r from-[#006f6a] to-[#25c99b] p-5 text-white shadow-md">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-semibold">
                                            Blocked Users
                                        </p>

                                        <h2 className="mt-2 text-2xl font-bold">
                                            {blockedUsers}
                                        </h2>

                                        <p className="mt-1 text-xs text-white/90">
                                            Users currently blocked
                                        </p>
                                    </div>

                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/20">
                                        <FaUserSlash size={20} />
                                    </div>
                                </div>
                            </div>

                            {/* CUSTOMERS */}

                            <div className="rounded-xl bg-gradient-to-r from-[#7f1d1d] to-[#ef6868] p-5 text-white shadow-md">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-semibold">
                                            Customers
                                        </p>

                                        <h2 className="mt-2 text-2xl font-bold">
                                            {customers}
                                        </h2>

                                        <p className="mt-1 text-xs text-white/90">
                                            Registered customers
                                        </p>
                                    </div>

                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/20">
                                        <FaUser size={20} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* =================================================
                            FILTER BAR
                        ================================================= */}

                      {/* =====================================================
    USER FILTERS
===================================================== */}

<div className="mb-5 border border-gray-200 bg-white shadow-sm">

    {/* HEADER */}

    <div className="flex items-center justify-between border-b border-gray-100 px-4 py-4">

        <div className="flex items-center gap-3">

            {/* FILTER ICON */}

            <div className="flex h-10 w-10 items-center justify-center bg-[#498520] text-white shadow-sm">
                <FaFilter size={15} />
            </div>

            {/* TITLE */}

            <div>
                <h3 className="text-sm font-bold text-[#18212f]">
                    User Filters
                </h3>

                <p className="mt-0.5 text-xs text-[#64748b]">
                    Search and filter users
                </p>
            </div>

        </div>


        {/* SHOWING COUNT */}

        <div className="bg-[#498520] px-4 py-2 text-xs font-bold text-white">
            Showing {filteredUsers.length} of {users.length} Users
        </div>

    </div>


    {/* =====================================================
        EXISTING FILTERS — SAME FUNCTIONALITY
    ===================================================== */}

    <div className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center">

        {/* SEARCH */}

        <div className="relative w-full lg:flex-1">

            <FaSearch
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94a3b8]"
                size={13}
            />

            <input
                type="text"
                value={search}
                onChange={(e) =>
                    setSearch(
                        e.target.value
                    )
                }
                placeholder="Search name, email, phone or customer ID..."
                className="h-11 w-full border border-[#dfe4ea] bg-[#f8fafb] pl-11 pr-10 text-sm text-gray-700 outline-none transition placeholder:text-[#94a3b8] focus:border-[#498520] focus:bg-white"
            />

            {search && (
                <button
                    type="button"
                    onClick={() =>
                        setSearch("")
                    }
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94a3b8] transition hover:text-red-500"
                >
                    <FaTimes size={11} />
                </button>
            )}

        </div>


        {/* STATUS */}

        <select
            value={statusFilter}
            onChange={(e) =>
                setStatusFilter(
                    e.target.value
                )
            }
            className="h-11 w-full cursor-pointer border border-[#dfe4ea] bg-[#f8fafb] px-4 text-sm font-semibold text-[#374151] outline-none transition focus:border-[#498520] focus:bg-white sm:w-auto lg:min-w-[145px]"
        >
            <option value="all">
                All Status
            </option>

            <option value="active">
                Active
            </option>

            <option value="blocked">
                Blocked
            </option>
        </select>


        {/* SORT */}

        <div className="relative w-full sm:w-auto">

            <FaSortAmountDown
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#498520]"
                size={12}
            />

            <select
                value={sortBy}
                onChange={(e) =>
                    setSortBy(
                        e.target.value
                    )
                }
                className="h-11 w-full cursor-pointer appearance-none border border-[#dfe4ea] bg-[#f8fafb] pl-10 pr-9 text-sm font-semibold text-[#374151] outline-none transition focus:border-[#498520] focus:bg-white sm:min-w-[160px]"
            >
                <option value="newest">
                    Newest First
                </option>

                <option value="oldest">
                    Oldest First
                </option>

                <option value="name-asc">
                    Name A → Z
                </option>

                <option value="name-desc">
                    Name Z → A
                </option>
            </select>

        </div>


        {/* RESULT COUNT */}

        <div className="whitespace-nowrap px-2 text-xs text-gray-500">

            <span className="font-semibold text-[#498520]">
                {filteredUsers.length}
            </span>

            {" "} / {users.length}

        </div>


        {/* RESET */}

        {hasActiveFilters && (
            <button
                type="button"
                onClick={resetFilters}
                className="flex h-11 items-center justify-center gap-2 border border-[#dfe4ea] bg-white px-4 text-xs font-semibold text-[#64748b] transition hover:border-red-200 hover:bg-red-50 hover:text-red-500"
            >
                <FaTimes size={10} />
                Reset
            </button>
        )}

    </div>

</div>

                        {/* =================================================
                            USERS TABLE / EMPTY STATE
                        ================================================= */}

                        {filteredUsers.length === 0 ? (
                            <div className="flex min-h-[420px] items-center justify-center rounded-xl border border-gray-200 bg-white shadow-sm">

                                <div className="flex flex-col items-center justify-center px-6 py-12 text-center">

                                    {/* EMPTY ICON */}

                                    <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
                                        <FaUsers
                                            size={26}
                                            className="text-gray-400"
                                        />
                                    </div>

                                    {/* TITLE */}

                                    <h3 className="text-lg font-semibold text-gray-800">
                                        No Users Found
                                    </h3>

                                    {/* DESCRIPTION */}

                                    <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
                                        {search.trim() ||
                                        statusFilter !==
                                            "all"
                                            ? "No users match your current search or filter. Try changing your search or filters."
                                            : "There are no users available to display right now."}
                                    </p>

                                    {/* CLEAR FILTER */}

                                    {hasActiveFilters && (
                                        <button
                                            type="button"
                                            onClick={
                                                resetFilters
                                            }
                                            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#498520] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#3d711b]"
                                        >
                                            <FaTimes
                                                size={11}
                                            />
                                            Clear Filters
                                        </button>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <Table
                                users={
                                    paginatedUsers
                                }
                                setUsers={
                                    setUsers
                                }
                            />
                        )}
                    </div>

                    {/* =================================================
                        PAGINATION
                    ================================================= */}

                    {filteredUsers.length > 0 && (
                        <div className="sticky bottom-0 z-10 mt-4 flex flex-col gap-4 border border-gray-200 bg-white px-4 py-3 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] sm:flex-row sm:items-center sm:justify-between">

                            {/* =================================================
                                LEFT - SHOWING
                            ================================================= */}

                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                <span>
                                    Showing
                                </span>

                                <select
                                    value={
                                        itemsPerPage
                                    }
                                    onChange={(
                                        e
                                    ) =>
                                        setItemsPerPage(
                                            Number(
                                                e
                                                    .target
                                                    .value
                                            )
                                        )
                                    }
                                    className="h-8 cursor-pointer rounded-md border border-gray-200 bg-gray-50 px-2 text-sm font-medium text-gray-700 outline-none focus:border-[#498520] focus:ring-1 focus:ring-[#498520]"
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
                                        {
                                            filteredUsers.length
                                        }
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
                                            currentPage ===
                                            1
                                        }
                                        onClick={() =>
                                            setCurrentPage(
                                                (
                                                    prev
                                                ) =>
                                                    Math.max(
                                                        prev -
                                                            1,
                                                        1
                                                    )
                                            )
                                        }
                                        className="flex items-center gap-2 rounded-lg bg-[#498520] px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-[#3d711b] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#498520]"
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
                                                        key={
                                                            page
                                                        }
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
                                                        {
                                                            page
                                                        }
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
                                                (
                                                    prev
                                                ) =>
                                                    Math.min(
                                                        prev +
                                                            1,
                                                        totalPages
                                                    )
                                            )
                                        }
                                        className="flex items-center gap-2 rounded-lg bg-[#498520] px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-[#3d711b] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#498520]"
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
                </div>
            )}
        </div>
    );
};

export default MangeUsers;
