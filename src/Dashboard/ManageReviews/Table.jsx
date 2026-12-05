import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

import {
    FaStar,
    FaEye,
    FaEyeSlash,
    FaTrash,
    FaUser,
} from "react-icons/fa";

import { useAdminLocale } from "../context/AdminLocaleContext";

const renderStars = (rating) => {
    const value = Math.round(Number(rating) || 0);

    return (
        <div className="flex items-center justify-center gap-0.5">
            {[1, 2, 3, 4, 5].map((star) => (
                <FaStar
                    key={star}
                    size={12}
                    className={
                        star <= value
                            ? "text-amber-400"
                            : "text-gray-300"
                    }
                />
            ))}
        </div>
    );
};

const Table = ({ reviews = [], setReviews }) => {
    const [loadingId, setLoadingId] = useState(null);
    const { formatDate, formatTime } = useAdminLocale();

    // =====================================================
    // HIDE / SHOW REVIEW
    // =====================================================

    const handleVisibilityChange = async (review) => {
        const isHidden = review.hidden === true;

        const result = await Swal.fire({
            icon: isHidden ? "question" : "warning",
            title: isHidden ? "Show Review?" : "Hide Review?",
            text: isHidden
                ? `This review by ${review.userName || "the customer"} will appear on the product page again.`
                : `This review by ${review.userName || "the customer"} will be hidden from the product page.`,
            showCancelButton: true,
            confirmButtonText: isHidden
                ? "Yes, Show"
                : "Yes, Hide",
            cancelButtonText: "Cancel",
            confirmButtonColor: "#2563EB",
            cancelButtonColor: "#6b7280",
            reverseButtons: true,
        });

        if (!result.isConfirmed) {
            return;
        }

        try {
            setLoadingId(review._id);

            const response = await axios.patch(
                `https://koly-server-umber.vercel.app/admin/reviews/${review._id}/visibility`,
                {
                    hidden: !isHidden,
                },
                {
                    withCredentials: true,
                }
            );

            if (response.data.success) {
                setReviews((prevReviews) =>
                    prevReviews.map((item) =>
                        item._id === review._id
                            ? {
                                  ...item,
                                  hidden: !isHidden,
                                  updatedAt: new Date().toISOString(),
                              }
                            : item
                    )
                );

                await Swal.fire({
                    icon: "success",
                    title: isHidden
                        ? "Review Shown"
                        : "Review Hidden",
                    text: isHidden
                        ? "The review is visible on the product page again."
                        : "The review has been hidden from the product page.",
                    confirmButtonColor: "#2563EB",
                    timer: 1800,
                    showConfirmButton: false,
                });
            } else {
                throw new Error(
                    response.data.message ||
                        "Failed to update review visibility"
                );
            }
        } catch (error) {
            console.error("Update Review Visibility Error:", error);

            Swal.fire({
                icon: "error",
                title: "Update Failed",
                text:
                    error.response?.data?.message ||
                    "Failed to update review visibility",
                confirmButtonColor: "#2563EB",
            });
        } finally {
            setLoadingId(null);
        }
    };

    // =====================================================
    // DELETE REVIEW
    // =====================================================

    const handleDelete = async (review) => {
        const result = await Swal.fire({
            icon: "warning",
            title: "Delete Review?",
            html: `
                <p>Are you sure you want to permanently delete this review by</p>
                <strong>${review.userName || "Customer"}</strong>
                <p class="mt-2">This action cannot be undone.</p>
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
            setLoadingId(review._id);

            const response = await axios.delete(
                `https://koly-server-umber.vercel.app/admin/reviews/${review._id}`,
                {
                    withCredentials: true,
                }
            );

            if (response.data.success) {
                setReviews((prevReviews) =>
                    prevReviews.filter(
                        (item) => item._id !== review._id
                    )
                );

                await Swal.fire({
                    icon: "success",
                    title: "Review Deleted",
                    text: "The review has been deleted successfully.",
                    confirmButtonColor: "#2563EB",
                    timer: 1800,
                    showConfirmButton: false,
                });
            } else {
                throw new Error(
                    response.data.message ||
                        "Failed to delete review"
                );
            }
        } catch (error) {
            console.error("Delete Review Error:", error);

            Swal.fire({
                icon: "error",
                title: "Delete Failed",
                text:
                    error.response?.data?.message ||
                    "Failed to delete review",
                confirmButtonColor: "#2563EB",
            });
        } finally {
            setLoadingId(null);
        }
    };

    // =====================================================
    // TABLE
    // =====================================================

    return (
        <div className="w-full overflow-x-auto border border-gray-200 bg-white">

            <table className="w-full min-w-[1200px]">

                <thead>
                    <tr className="border-b border-gray-200 bg-[#2563EB]">

                        <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                            #
                        </th>

                        <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                            Product
                        </th>

                        <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                            Customer
                        </th>

                        <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                            Rating
                        </th>

                        <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                            Review
                        </th>

                        <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                            Date
                        </th>

                        <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                            Status
                        </th>

                        <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                            Action
                        </th>
                    </tr>
                </thead>

                <tbody>

                    {reviews.length > 0 ? (
                        reviews.map((review, index) => {
                            const isHidden = review.hidden === true;

                            const isLoading = loadingId === review._id;

                            return (
                                <tr
                                    key={review._id}
                                    className={`border-b border-gray-100 text-center transition ${
                                        isHidden
                                            ? "bg-orange-50/40"
                                            : "hover:bg-gray-50"
                                    }`}
                                >

                                    {/* # */}

                                    <td className="px-6 py-4 text-center text-sm text-gray-600">
                                        {index + 1}
                                    </td>

                                    {/* Product */}

                                    <td className="px-6 py-4 text-center">
                                        <p
                                            className="mx-auto max-w-[220px] truncate text-sm font-medium text-gray-800"
                                            title={review.productName || ""}
                                        >
                                            {review.productName || "-"}
                                        </p>

                                        {review.productId && (
                                            <p className="mt-0.5 text-xs text-gray-400">
                                                {String(review.productId).slice(-8)}
                                            </p>
                                        )}
                                    </td>

                                    {/* Customer */}

                                    <td className="px-6 py-4 text-center">
                                        <div className="flex items-center justify-center gap-2">

                                            <div className="flex h-9 w-9 shrink-0 items-center justify-center overflow-hidden rounded-full bg-[#2563EB] text-xs font-bold text-white">
                                                {review.userImage ? (
                                                    <img
                                                        src={review.userImage}
                                                        alt={review.userName || "Customer"}
                                                        className="h-full w-full object-cover"
                                                    />
                                                ) : review.userName ? (
                                                    review.userName
                                                        .charAt(0)
                                                        .toUpperCase()
                                                ) : (
                                                    <FaUser className="text-xs" />
                                                )}
                                            </div>

                                            <div className="text-left">
                                                <p className="text-sm font-medium text-gray-800">
                                                    {review.userName || "-"}
                                                </p>

                                                {review.userEmail && (
                                                    <p className="text-xs text-gray-400">
                                                        {review.userEmail}
                                                    </p>
                                                )}
                                            </div>
                                        </div>
                                    </td>

                                    {/* Rating */}

                                    <td className="px-6 py-4 text-center">
                                        {renderStars(review.rating)}

                                        <p className="mt-1 text-xs font-semibold text-gray-600">
                                            {Number(review.rating) || 0} / 5
                                        </p>
                                    </td>

                                    {/* Review */}

                                    <td className="px-6 py-4 text-center">
                                        <p
                                            className="mx-auto line-clamp-3 max-w-[320px] whitespace-pre-line break-words text-left text-sm leading-6 text-gray-600"
                                            title={review.comment || ""}
                                        >
                                            {review.comment || "-"}
                                        </p>
                                    </td>

                                    {/* Date */}

                                    <td className="px-6 py-4 text-center text-sm text-gray-600">
                                        <div className="flex flex-col items-center justify-center gap-1">

                                            <span className="font-medium text-gray-700">
                                                {formatDate(review.createdAt)}
                                            </span>

                                            <span className="text-xs font-medium text-gray-400">
                                                {formatTime(review.createdAt)}
                                            </span>
                                        </div>
                                    </td>

                                    {/* Status */}

                                    <td className="px-6 py-4 text-center">
                                        <span
                                            className={`inline-flex items-center justify-center px-3 py-1 text-xs font-semibold text-white ${
                                                isHidden
                                                    ? "bg-orange-500"
                                                    : "bg-[#2563EB]"
                                            }`}
                                        >
                                            {isHidden ? "Hidden" : "Visible"}
                                        </span>
                                    </td>

                                    {/* Action */}

                                    <td className="px-6 py-4 text-center">
                                        <div className="flex items-center justify-center gap-2">

                                            {/* Hide / Show */}

                                            <button
                                                type="button"
                                                disabled={isLoading}
                                                onClick={() =>
                                                    handleVisibilityChange(review)
                                                }
                                                title={
                                                    isHidden
                                                        ? "Show Review"
                                                        : "Hide Review"
                                                }
                                                className={`inline-flex h-9 w-9 items-center justify-center text-white transition disabled:cursor-not-allowed disabled:opacity-50 ${
                                                    isHidden
                                                        ? "bg-[#2563EB] hover:bg-[#1D4ED8]"
                                                        : "bg-orange-500 hover:bg-orange-600"
                                                }`}
                                            >
                                                {isHidden ? (
                                                    <FaEye size={14} />
                                                ) : (
                                                    <FaEyeSlash size={14} />
                                                )}
                                            </button>

                                            {/* Delete */}

                                            <button
                                                type="button"
                                                disabled={isLoading}
                                                onClick={() =>
                                                    handleDelete(review)
                                                }
                                                title="Delete Review"
                                                className="inline-flex h-9 w-9 items-center justify-center bg-red-600 text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                <FaTrash size={14} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            );
                        })
                    ) : (
                        <tr>
                            <td
                                colSpan="8"
                                className="px-6 py-10 text-center text-gray-500"
                            >
                                No reviews found
                            </td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>
    );
};

export default Table;
