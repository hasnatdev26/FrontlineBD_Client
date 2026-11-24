import { useCallback, useEffect, useState, useMemo } from "react";
import axios from "axios";
import {
    FaFilter,
    FaSearch,
    FaSortAmountDown,
    FaTimes,
    FaArrowLeft,
    FaArrowRight,
} from "react-icons/fa";
import Table from "./Table";

const ProductTableSkeleton = () => {
    const skeletonRows = Array.from({ length: 6 });

    return (
        <div className="w-full bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="w-full overflow-x-auto">
                <table className="w-full">

                    {/* Header */}
                    <thead className="bg-[#2563EB]">
                        <tr>
                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-white">
                                Product
                            </th>

                            <th className="px-6 py-4 text-center text-xs font-semibold uppercase text-white">
                                Category
                            </th>

                            <th className="px-6 py-4 text-center text-xs font-semibold uppercase text-white">
                                Quantity
                            </th>

                            <th className="px-6 py-4 text-center text-xs font-semibold uppercase text-white">
                                Price
                            </th>

                            <th className="px-6 py-4 text-center text-xs font-semibold uppercase text-white">
                                Discount
                            </th>

                            <th className="px-6 py-4 text-center text-xs font-semibold uppercase text-white">
                                Final Price
                            </th>

                            <th className="px-6 py-4 text-center text-xs font-semibold uppercase text-white">
                                Action
                            </th>
                        </tr>
                    </thead>

                    {/* Skeleton Body */}
                    <tbody className="divide-y divide-gray-200">

                        {skeletonRows.map((_, index) => (
                            <tr key={index}>

                                {/* Product */}
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">

                                        <div className="w-12 h-12 rounded-lg bg-gray-200 animate-pulse" />

                                        <div className="space-y-2">
                                            <div className="w-32 h-4 rounded bg-gray-200 animate-pulse" />
                                            <div className="w-20 h-3 rounded bg-gray-100 animate-pulse" />
                                        </div>

                                    </div>
                                </td>

                                {/* Category */}
                                <td className="px-6 py-4">
                                    <div className="flex justify-center">
                                        <div className="w-20 h-7 rounded-full bg-gray-200 animate-pulse" />
                                    </div>
                                </td>

                                {/* Quantity */}
                                <td className="px-6 py-4">
                                    <div className="flex justify-center">
                                        <div className="w-16 h-4 rounded bg-gray-200 animate-pulse" />
                                    </div>
                                </td>

                                {/* Price */}
                                <td className="px-6 py-4">
                                    <div className="flex justify-center">
                                        <div className="w-20 h-4 rounded bg-gray-200 animate-pulse" />
                                    </div>
                                </td>

                                {/* Discount */}
                                <td className="px-6 py-4">
                                    <div className="flex justify-center">
                                        <div className="w-12 h-4 rounded bg-gray-200 animate-pulse" />
                                    </div>
                                </td>

                                {/* Final Price */}
                                <td className="px-6 py-4">
                                    <div className="flex justify-center">
                                        <div className="w-20 h-4 rounded bg-gray-200 animate-pulse" />
                                    </div>
                                </td>

                                {/* Action */}
                                <td className="px-6 py-4">
                                    <div className="flex justify-center gap-2">

                                        <div className="w-9 h-9 rounded-lg bg-gray-200 animate-pulse" />

                                        <div className="w-9 h-9 rounded-lg bg-gray-200 animate-pulse" />

                                    </div>
                                </td>

                            </tr>
                        ))}

                    </tbody>

                </table>
            </div>
        </div>
    );
};

const ManageProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    // FILTER STATES
    const [search, setSearch] = useState("");
    const [categoryFilter, setCategoryFilter] = useState("all");
    const [stockFilter, setStockFilter] = useState("all");
    const [sortBy, setSortBy] = useState("newest");

    // PAGINATION STATES
    const [currentPage, setCurrentPage] = useState(1);
    const [itemsPerPage, setItemsPerPage] = useState(10);

    const fetchProducts = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await axios.get(
                "https://koly-server.vercel.app/admin/products",
                {
                    withCredentials: true,
                }
            );

            if (response.data.success) {
                setProducts(response.data.products || []);
            } else {
                setError("Failed to load products");
            }
        } catch (error) {
            console.error("Get Products Error:", error);

            if (error.response?.status === 401) {
                setError("Unauthorized access");
            } else if (error.response?.status === 403) {
                setError("Only admin can access products");
            } else {
                setError("Failed to load products");
            }
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    // FILTER AND SORT LOGIC
    const filteredProducts = useMemo(() => {
        let result = [...products];

        // Search Filter
        if (search.trim()) {
            const query = search.trim().toLowerCase();
            result = result.filter((product) => {
                const name = String(product.productName || "").toLowerCase();
                const id = String(product.productId || product._id || "").toLowerCase();
                const category = String(product.category || "").toLowerCase();
                const desc = String(product.description || "").toLowerCase();

                return (
                    name.includes(query) ||
                    id.includes(query) ||
                    category.includes(query) ||
                    desc.includes(query)
                );
            });
        }

        // Category Filter
        if (categoryFilter !== "all") {
            result = result.filter(
                (product) =>
                    String(product.category || "").trim().toLowerCase() ===
                    categoryFilter.toLowerCase()
            );
        }

        // Stock Filter
        if (stockFilter !== "all") {
            result = result.filter((product) => {
                const isOutOfStock =
                    product.stockStatus === "out-of-stock" ||
                    Number(product.quantity || 0) <= 0;
                return stockFilter === "out-of-stock" ? isOutOfStock : !isOutOfStock;
            });
        }

        // Sorting
        result.sort((a, b) => {
            if (sortBy === "oldest") {
                return new Date(a.createdAt || 0) - new Date(b.createdAt || 0);
            }
            if (sortBy === "price-low") {
                return Number(a.price || 0) - Number(b.price || 0);
            }
            if (sortBy === "price-high") {
                return Number(b.price || 0) - Number(a.price || 0);
            }
            if (sortBy === "discount-high") {
                return Number(b.discount || 0) - Number(a.discount || 0);
            }
            if (sortBy === "quantity-high") {
                return Number(b.quantity || 0) - Number(a.quantity || 0);
            }
            if (sortBy === "name-asc") {
                return String(a.productName || "").localeCompare(String(b.productName || ""));
            }
            if (sortBy === "name-desc") {
                return String(b.productName || "").localeCompare(String(a.productName || ""));
            }
            return new Date(b.createdAt || 0) - new Date(a.createdAt || 0);
        });

        return result;
    }, [products, search, categoryFilter, stockFilter, sortBy]);

    // PAGINATION LOGIC
    const totalPages = Math.ceil(filteredProducts.length / itemsPerPage);
    const startIndex = (currentPage - 1) * itemsPerPage;
    const endIndex = startIndex + itemsPerPage;
    const paginatedProducts = filteredProducts.slice(startIndex, endIndex);

    useEffect(() => {
        setCurrentPage(1);
    }, [itemsPerPage, search, categoryFilter, stockFilter, sortBy]);

    useEffect(() => {
        if (totalPages > 0 && currentPage > totalPages) {
            setCurrentPage(totalPages);
        }
    }, [totalPages, currentPage]);

    const getPageNumbers = () => {
        const delta = 1;
        const range = [];
        const rangeWithDots = [];
        let l;

        for (let i = 1; i <= totalPages; i++) {
            if (
                i === 1 ||
                i === totalPages ||
                (i >= currentPage - delta && i <= currentPage + delta)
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

    // Skeleton Loading
    if (loading) {
        return (
            <div className="w-full pt-4">
                <ProductTableSkeleton />
            </div>
        );
    }

    // Error
    if (error) {
        return (
            <div className="w-full pt-4">
                <p className="py-6 text-center font-medium text-red-500">
                    {error}
                </p>
            </div>
        );
    }

    return (
        <div className="w-full pt-4">
            {/* =====================================================
                PRODUCT FILTERS BAR
            ===================================================== */}
            <div className="mb-5 border border-gray-200 bg-white shadow-sm">
                {/* HEADER */}
                <div className="flex flex-col gap-3 border-b border-gray-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center bg-[#2563EB] text-white shadow-sm">
                            <FaFilter size={15} />
                        </div>
                        <div>
                            <h3 className="text-sm font-bold text-[#18212f]">
                                Product Filters
                            </h3>
                            <p className="mt-0.5 text-xs text-[#64748b]">
                                Search and filter store products
                            </p>
                        </div>
                    </div>

                    <div className="self-start bg-[#2563EB] px-4 py-2 text-xs font-bold text-white sm:self-auto">
                        Showing {filteredProducts.length} of {products.length} Products
                    </div>
                </div>

                {/* FILTERS AND CONTROLS */}
                <div className="flex flex-col gap-3 p-4 lg:flex-row lg:items-center">
                    {/* SEARCH INPUT */}
                    <div className="relative w-full lg:flex-1">
                        <FaSearch
                            className="absolute left-4 top-1/2 -translate-y-1/2 text-[#94a3b8]"
                            size={13}
                        />
                        <input
                            type="text"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            placeholder="Search Product Name, ID, Category..."
                            className="h-11 w-full border border-[#dfe4ea] bg-[#f8fafb] pl-11 pr-10 text-sm text-gray-700 outline-none transition placeholder:text-[#94a3b8] focus:border-[#2563EB] focus:bg-white"
                        />
                        {search && (
                            <button
                                type="button"
                                onClick={() => setSearch("")}
                                className="absolute right-3 top-1/2 -translate-y-1/2 text-[#94a3b8] transition hover:text-red-500"
                            >
                                <FaTimes size={12} />
                            </button>
                        )}
                    </div>

                    {/* CATEGORY FILTER DROPDOWN */}
                    <select
                        value={categoryFilter}
                        onChange={(e) => setCategoryFilter(e.target.value)}
                        className="h-11 w-full cursor-pointer border border-[#dfe4ea] bg-[#f8fafb] px-4 text-sm font-semibold text-[#374151] outline-none transition focus:border-[#2563EB] focus:bg-white sm:w-auto lg:min-w-[150px]"
                    >
                        <option value="all">All Categories</option>
                        <option value="Laptop">Laptop</option>
                        <option value="Desktop">Desktop</option>
                        <option value="Printer">Printer</option>
                        <option value="CCTV">CCTV</option>
                        <option value="Router">Router</option>
                        <option value="Monitor">Monitor</option>
                        <option value="Accessories">Accessories</option>
                        <option value="Gaming">Gaming</option>
                        <option value="Display">Display</option>
                        <option value="Office Equipment">Office Equipment</option>
                        <option value="Gadgets">Gadgets</option>
                    </select>

                    {/* STOCK STATUS FILTER */}
                    <select
                        value={stockFilter}
                        onChange={(e) => setStockFilter(e.target.value)}
                        className="h-11 w-full cursor-pointer border border-[#dfe4ea] bg-[#f8fafb] px-4 text-sm font-semibold text-[#374151] outline-none transition focus:border-[#2563EB] focus:bg-white sm:w-auto lg:min-w-[140px]"
                    >
                        <option value="all">All Stock</option>
                        <option value="in-stock">In Stock</option>
                        <option value="out-of-stock">Out of Stock</option>
                    </select>

                    {/* SORT BY DROPDOWN */}
                    <div className="relative w-full sm:w-auto">
                        <FaSortAmountDown
                            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-[#2563EB]"
                            size={12}
                        />
                        <select
                            value={sortBy}
                            onChange={(e) => setSortBy(e.target.value)}
                            className="h-11 w-full cursor-pointer appearance-none border border-[#dfe4ea] bg-[#f8fafb] pl-10 pr-9 text-sm font-semibold text-[#374151] outline-none transition focus:border-[#2563EB] focus:bg-white sm:min-w-[160px]"
                        >
                            <option value="newest">Newest First</option>
                            <option value="oldest">Oldest First</option>
                            <option value="price-low">Price: Low to High</option>
                            <option value="price-high">Price: High to Low</option>
                            <option value="discount-high">Discount: High to Low</option>
                            <option value="quantity-high">Quantity: High to Low</option>
                            <option value="name-asc">Name A → Z</option>
                            <option value="name-desc">Name Z → A</option>
                        </select>
                    </div>

                    {/* CLEAR FILTERS BUTTON */}
                    {(search || categoryFilter !== "all" || stockFilter !== "all" || sortBy !== "newest") && (
                        <button
                            type="button"
                            onClick={() => {
                                setSearch("");
                                setCategoryFilter("all");
                                setStockFilter("all");
                                setSortBy("newest");
                            }}
                            className="flex h-11 items-center justify-center gap-2 border border-red-200 bg-red-50 px-4 text-xs font-bold text-red-600 transition hover:bg-red-100"
                        >
                            <FaTimes size={11} />
                            Clear Filters
                        </button>
                    )}
                </div>
            </div>

            {/* TABLE */}
            <Table
                products={paginatedProducts}
                onRefresh={fetchProducts}
            />

            {/* PAGINATION */}
            {filteredProducts.length > 0 && (
                <div className="sticky bottom-0 z-10 mt-4 flex flex-col gap-4 border border-gray-200 bg-white px-4 py-3 shadow-[0_-4px_10px_rgba(0,0,0,0.05)] sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex items-center gap-2 text-sm text-gray-500">
                        <span>Showing</span>
                        <select
                            value={itemsPerPage}
                            onChange={(e) => setItemsPerPage(Number(e.target.value))}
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
                                {filteredProducts.length}
                            </span>
                        </span>
                    </div>

                    {totalPages > 1 && (
                        <div className="flex items-center gap-2">
                            <button
                                type="button"
                                disabled={currentPage === 1}
                                onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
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
                                            onClick={() => setCurrentPage(page)}
                                            className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-semibold transition ${
                                                currentPage === page
                                                    ? "bg-[#2563EB] text-white shadow-sm"
                                                    : "bg-gray-100 text-gray-700 hover:bg-gray-200"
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
                                onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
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
    );
};

export default ManageProducts;