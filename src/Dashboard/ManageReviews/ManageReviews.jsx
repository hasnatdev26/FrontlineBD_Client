import { useEffect, useMemo, useState } from "react";

import axios from "axios";
import Swal from "sweetalert2";

import {
    FaStar,
    FaRegStar,
    FaEye,
    FaEyeSlash,
    FaSearch,
    FaSortAmountDown,
    FaTimes,
    FaArrowLeft,
    FaArrowRight,
    FaFilter,
} from "react-icons/fa";

import Table from "./Table";
import DashboardCardSkeleton from "../Dashboard_page/DashboardCardSkeleton";

// =====================================================
// REVIEW SKELETON
// =====================================================

const ReviewSkeleton = () => {
    return (
        <div className="w-full animate-pulse">
            <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
                {Array.from({ length: 4 }).map((_, i) => (
                    <DashboardCardSkeleton key={`review-card-skel-${i}`} />
                ))}
            </div>

            <div className="mb-5 flex flex-col gap-3 border border-gray-200 bg-white p-4 shadow-sm lg:flex-row lg:items-center">
                <div className="h-11 w-full bg-gray-200 lg:flex-1" />

                <div className="h-11 w-full bg-gray-200 sm:w-auto lg:w-[145px]" />

                <div className="h-11 w-full bg-gray-200 sm:w-auto lg:w-[160px]" />

                <div className="h-11 w-full bg-gray-200 sm:w-20" />
            </div>

            <div className="w-full overflow-x-auto border border-gray-200 bg-white">
                <div className="min-w-[1200px]">
                    <div className="grid grid-cols-8 gap-4 bg-gray-200 px-6 py-4">
                        {[1, 2, 3, 4, 5, 6, 7, 8].map((item) => (
                            <div
                                key={item}
                                className="mx-auto h-4 w-20 bg-gray-300"
                            />
                        ))}
                    </div>

                    {[1, 2, 3, 4, 5].map((row) => (
                        <div
                            key={row}
                            className="grid grid-cols-8 items-center gap-4 border-b border-gray-100 px-6 py-5"
                        >
                            {[1, 2, 3, 4, 5, 6].map((cell) => (
                                <div
                                    key={cell}
                                    className="mx-auto h-4 w-24 bg-gray-200"
                                />
                            ))}

                            <div className="mx-auto h-6 w-16 bg-gray-200" />

                            <div className="mx-auto h-9 w-20 bg-gray-200" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

// =====================================================
// MANAGE REVIEWS
// =====================================================

const ManageReviews = () => {
    const [reviews, setReviews] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    // =====================================================
    // FILTER STATES
    // =====================================================

    const [search, setSearch] = useState("");

    const [statusFilter, setStatusFilter] = useState("all");

    const [sortBy, setSortBy] = useState("newest");

    // =====================================================
    // PAGINATION STATES
    // =====================================================

    const [currentPage, setCurrentPage] = useState(1);

    const [itemsPerPage, setItemsPerPage] = useState(10);

    // =====================================================
    // GET ALL REVIEWS
    // =====================================================

    const getReviews = async () => {
        try {
            setLoading(true);

            setError("");

            const response = await axios.get(
                "https://koly-server-umber.vercel.app/admin/reviews",
                {
                    withCredentials: true,
                }
            );

            if (response.data.success) {
                setReviews(response.data.reviews || []);
            } else {
                setReviews([]);

                setError("Failed to get reviews");

                Swal.fire({
                    icon: "error",
                    title: "Failed",
                    text:
                        response.data.message ||
                        "Failed to get reviews",
                    confirmButtonColor: "#2563EB",
                });
            }
        } catch (error) {
            console.error("Get Reviews Error:", error);

            setReviews([]);

            if (error.response?.status === 401) {
                setError("Please login first");

                Swal.fire({
                    icon: "warning",
                    title: "Login Required",
                    text: "Please login first.",
                    confirmButtonColor: "#2563EB",
                });
            } else if (error.response?.status === 403) {
                setError("Only admin can access reviews");

                Swal.fire({
                    icon: "error",
                    title: "Access Denied",
                    text: "Only admin can access reviews.",
                    confirmButtonColor: "#2563EB",
                });
            } else {
                const message =
                    error.response?.data?.message ||
                    "Failed to get reviews";

                setError(message);

                Swal.fire({
                    icon: "error",
                    title: "Something Went Wrong",
                    text: message,
                    confirmButtonColor: "#2563EB",
                });
            }
        } finally {
            setLoading(false);
        }
    };

    // =====================================================
    // LOAD REVIEWS
    // =====================================================

    useEffect(() => {
        getReviews();
    }, []);

    // =====================================================
    // REVIEW STATISTICS
    // =====================================================

    const totalReviews = reviews.length;

    const hiddenReviews = reviews.filter(
        (review) => review.hidden === true
    ).length;

    const visibleReviews = totalReviews - hiddenReviews;

    const averageRating = useMemo(() => {
        const visible = reviews.filter(
            (review) => review.hidden !== true
        );

        if (!visible.length) return "0.0";

        const sum = visible.reduce(
            (acc, review) => acc + (Number(review.rating) || 0),
            0
        );

        return (sum / visible.length).toFixed(1);
    }, [reviews]);

    // =====================================================
    // FILTER + SORT REVIEWS
    // =====================================================

    const filteredReviews = useMemo(() => {
        let result = [...reviews];

        // =================================================
        // SEARCH
        // =================================================

        if (search.trim()) {
            const searchText = search.toLowerCase().trim();

            result = result.filter((review) => {
                const productName = review.productName || "";

                const userName = review.userName || "";

                const userEmail = review.userEmail || "";

                const comment = review.comment || "";

                return (
                    productName.toLowerCase().includes(searchText) ||
                    userName.toLowerCase().includes(searchText) ||
                    userEmail.toLowerCase().includes(searchText) ||
                    comment.toLowerCase().includes(searchText)
                );
            });
        }

        // =================================================
        // STATUS FILTER
        // =================================================

        if (statusFilter !== "all") {
            result = result.filter((review) => {
                const status =
                    review.hidden === true ? "hidden" : "visible";

                return status === statusFilter;
            });
        }

        // =================================================
        // SORT
        // =================================================

        result.sort((a, b) => {
            if (sortBy === "oldest") {
                return (
                    new Date(a.createdAt || 0) -
                    new Date(b.createdAt || 0)
                );
            }

            if (sortBy === "rating-high") {
                return (
                    (Number(b.rating) || 0) -
                    (Number(a.rating) || 0)
                );
            }

            if (sortBy === "rating-low") {
                return (
                    (Number(a.rating) || 0) -
                    (Number(b.rating) || 0)
                );
            }

            return (
                new Date(b.createdAt || 0) -
                new Date(a.createdAt || 0)
            );
        });

        return result;
    }, [reviews, search, statusFilter, sortBy]);

    // =====================================================
    // PAGINATION
    // =====================================================

    const totalPages = Math.ceil(
        filteredReviews.length / itemsPerPage
    );

    const startIndex = (currentPage - 1) * itemsPerPage;

    const endIndex = startIndex + itemsPerPage;

    const paginatedReviews = filteredReviews.slice(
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

        for (let i = 1; i <= totalPages; i++) {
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
    // RESET PAGE WHEN FILTER CHANGES
    // =====================================================

    useEffect(() => {
        setCurrentPage(1);
    }, [search, statusFilter, sortBy, itemsPerPage]);

    // =====================================================
    // KEEP PAGE VALID
    // =====================================================

    useEffect(() => {
        if (totalPages > 0 && currentPage > totalPages) {
            setCurrentPage(totalPages);
        }
    }, [totalPages, currentPage]);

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

            {loading ? (
                <ReviewSkeleton />
            ) : error ? (
                <div className="flex min-h-[250px] items-center justify-center">
                    <div className="text-center">
                        <p className="text-sm font-medium text-red-500">
                            {error}
                        </p>

                        <button
                            type="button"
                            onClick={getReviews}
                            className="mt-4 rounded-lg bg-[#2563EB] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
                        >
                            Try Again
                        </button>
                    </div>
                </div>
            ) : (
                <div className="flex min-h-screen flex-col">

                    <div className="flex-1">

                        {/* =================================================
                            TOP 4 REVIEW CARDS
                        ================================================== */}

                        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">

                            {/* TOTAL REVIEWS */}

                            <div className="bg-gradient-to-r from-[#a71919] to-[#ef3b3b] p-5 text-white shadow-md">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-semibold">
                                            Total Reviews
                                        </p>

                                        <h2 className="mt-2 text-2xl font-bold">
                                            {totalReviews}
                                        </h2>

                                        <p className="mt-1 text-xs text-white/90">
                                            Reviews submitted
                                        </p>
                                    </div>

                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/20">
                                        <FaStar size={20} />
                                    </div>
                                </div>
                            </div>

                            {/* VISIBLE REVIEWS */}

                            <div className="bg-gradient-to-r from-[#185c2b] to-[#70c900] p-5 text-white shadow-md">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-semibold">
                                            Visible Reviews
                                        </p>

                                        <h2 className="mt-2 text-2xl font-bold">
                                            {visibleReviews}
                                        </h2>

                                        <p className="mt-1 text-xs text-white/90">
                                            Shown on product pages
                                        </p>
                                    </div>

                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/20">
                                        <FaEye size={20} />
                                    </div>
                                </div>
                            </div>

                            {/* HIDDEN REVIEWS */}

                            <div className="bg-gradient-to-r from-[#7c2d12] to-[#f97316] p-5 text-white shadow-md">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-semibold">
                                            Hidden Reviews
                                        </p>

                                        <h2 className="mt-2 text-2xl font-bold">
                                            {hiddenReviews}
                                        </h2>

                                        <p className="mt-1 text-xs text-white/90">
                                            Hidden by admin
                                        </p>
                                    </div>

                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/20">
                                        <FaEyeSlash size={20} />
                                    </div>
                                </div>
                            </div>

                            {/* AVERAGE RATING */}

                            <div className="bg-gradient-to-r from-[#006f6a] to-[#25c99b] p-5 text-white shadow-md">
                                <div className="flex items-center justify-between">
                                    <div>
                                        <p className="text-sm font-semibold">
                                            Average Rating
                                        </p>

                                        <h2 className="mt-2 text-2xl font-bold">
                                            {averageRating}
                                        </h2>

                                        <p className="mt-1 text-xs text-white/90">
                                            From visible reviews
                                        </p>
                                    </div>

                                    <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/20">
                                        <FaRegStar size={20} />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* =================================================
                            REVIEW FILTERS
                        ================================================== */}

                        <div className="mb-5 border border-gray-200 bg-white shadow-sm">

                            <div className="flex items-center justify-between border-b border-gray-100 px-4 py-4">

                                <div className="flex items-center gap-3">

                                    <div className="flex h-10 w-10 items-center justify-center bg-[#2563EB] text-white shadow-sm">
                                        <FaFilter size={15} />
                                    </div>

                                    <div>
                                        <h3 className="text-sm font-bold text-[#18212f]">
                                            Review Filters
                                        </h3>

                                        <p className="mt-0.5 text-xs text-[#64748b]">
                                            Search and manage customer reviews
                                        </p>
                                    </div>
                                </div>

                                <div className="bg-[#2563EB] px-4 py-2 text-xs font-bold text-white">
                                    Showing {filteredReviews.length} of{" "}
                                    {reviews.length} Reviews
                                </div>
                            </div>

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
                                            setSearch(e.target.value)
                                        }
                                        placeholder="Search product, customer, email or review..."
                                        className="h-11 w-full border border-[#dfe4ea] bg-[#f8fafb] pl-11 pr-10 text-sm text-gray-700 outline-none transition placeholder:text-[#94a3b8] focus:border-[#2563EB] focus:bg-white"
                                    />

                                    {search && (
                                        <button
                                            type="button"
                                            onClick={() => setSearch("")}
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
                                        setStatusFilter(e.target.value)
                                    }
                                    className="h-11 w-full cursor-pointer border border-[#dfe4ea] bg-[#f8fafb] px-4 text-sm font-semibold text-[#374151] outline-none transition focus:border-[#2563EB] focus:bg-white sm:w-auto lg:min-w-[145px]"
                                >
                                    <option value="all">All Status</option>

                                    <option value="visible">Visible</option>

                                    <option value="hidden">Hidden</option>
                                </select>

                                {/* SORT */}

                                <div className="relative w-full sm:w-auto">

                                    <FaSortAmountDown
                                        className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#2563EB]"
                                        size={12}
                                    />

                                    <select
                                        value={sortBy}
                                        onChange={(e) =>
                                            setSortBy(e.target.value)
                                        }
                                        className="h-11 w-full cursor-pointer appearance-none border border-[#dfe4ea] bg-[#f8fafb] pl-10 pr-9 text-sm font-semibold text-[#374151] outline-none transition focus:border-[#2563EB] focus:bg-white sm:min-w-[160px]"
                                    >
                                        <option value="newest">Newest First</option>

                                        <option value="oldest">Oldest First</option>

                                        <option value="rating-high">
                                            Rating High → Low
                                        </option>

                                        <option value="rating-low">
                                            Rating Low → High
                                        </option>
                                    </select>
                                </div>

                                {/* RESULT COUNT */}

                                <div className="whitespace-nowrap px-2 text-xs text-gray-500">
                                    <span className="font-semibold text-[#2563EB]">
                                        {filteredReviews.length}
                                    </span>{" "}
                                    / {reviews.length}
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
                            REVIEWS TABLE / EMPTY STATE
                        ================================================== */}

                        {filteredReviews.length === 0 ? (
                            <div className="flex min-h-[420px] items-center justify-center border border-gray-200 bg-white shadow-sm">

                                <div className="flex flex-col items-center justify-center px-6 py-12 text-center">

                                    <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-gray-100">
                                        <FaStar
                                            size={26}
                                            className="text-gray-400"
                                        />
                                    </div>

                                    <h3 className="text-lg font-semibold text-gray-800">
                                        No Reviews Found
                                    </h3>

                                    <p className="mt-2 max-w-md text-sm leading-6 text-gray-500">
                                        {hasActiveFilters
                                            ? "No reviews match your current search or filter. Try changing your search or filters."
                                            : "There are no customer reviews to display right now."}
                                    </p>

                                    {hasActiveFilters && (
                                        <button
                                            type="button"
                                            onClick={resetFilters}
                                            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-[#1D4ED8]"
                                        >
                                            <FaTimes size={11} />
                                            Clear Filters
                                        </button>
                                    )}
                                </div>
                            </div>
                        ) : (
                            <Table
                                reviews={paginatedReviews}
                                setReviews={setReviews}
                            />
                        )}
                    </div>

                    {/* =================================================
                        PAGINATION
                    ================================================== */}

                    {filteredReviews.length > 0 && (
                        <div className="sticky bottom-0 z-10 mt-4 flex flex-col gap-4 border border-gray-200 bg-white px-4 py-3 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] sm:flex-row sm:items-center sm:justify-between">

                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                <span>Showing</span>

                                <select
                                    value={itemsPerPage}
                                    onChange={(e) =>
                                        setItemsPerPage(
                                            Number(e.target.value)
                                        )
                                    }
                                    className="h-8 cursor-pointer rounded-md border border-gray-200 bg-gray-50 px-2 text-sm font-medium text-gray-700 outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                                >
                                    <option value={5}>5</option>

                                    <option value={10}>10</option>

                                    <option value={20}>20</option>

                                    <option value={50}>50</option>
                                </select>

                                <span>
                                    Out of{" "}
                                    <span className="font-semibold text-gray-800">
                                        {filteredReviews.length}
                                    </span>
                                </span>
                            </div>

                            {totalPages > 1 && (
                                <div className="flex items-center gap-2">

                                    <button
                                        type="button"
                                        disabled={currentPage === 1}
                                        onClick={() =>
                                            setCurrentPage((prev) =>
                                                Math.max(prev - 1, 1)
                                            )
                                        }
                                        className="flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#2563EB]"
                                    >
                                        <FaArrowLeft size={12} />

                                        Previous
                                    </button>

                                    <div className="flex items-center gap-1">
                                        {getPageNumbers().map((page, index) =>
                                            page === "..." ? (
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
                                                        setCurrentPage(page)
                                                    }
                                                    className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-semibold transition ${
                                                        currentPage === page
                                                            ? "border border-gray-800 bg-white text-gray-900 shadow-sm"
                                                            : "text-gray-300 hover:text-gray-500"
                                                    }`}
                                                >
                                                    {page}
                                                </button>
                                            )
                                        )}
                                    </div>

                                    <button
                                        type="button"
                                        disabled={currentPage === totalPages}
                                        onClick={() =>
                                            setCurrentPage((prev) =>
                                                Math.min(
                                                    prev + 1,
                                                    totalPages
                                                )
                                            )
                                        }
                                        className="flex items-center gap-2 rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-medium text-white shadow-sm transition hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:bg-[#2563EB]"
                                    >
                                        Next

                                        <FaArrowRight size={12} />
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

export default ManageReviews;
