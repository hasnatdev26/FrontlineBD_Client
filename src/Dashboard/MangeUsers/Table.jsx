
import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

import {
    FaBan,
    FaCheck,
    FaTrash,
} from "react-icons/fa";

const Table = ({ users = [], setUsers }) => {
    const [loadingId, setLoadingId] = useState(null);

    // =====================================================
    // FORMAT DATE
    // Browser / Dashboard Local Timezone
    // =====================================================

    const formatDate = (date) => {
        if (!date) return "-";

        return new Date(date).toLocaleDateString(undefined, {
            day: "2-digit",
            month: "short",
            year: "numeric",
        });
    };

    // =====================================================
    // FORMAT TIME
    // Browser / Dashboard Local Timezone
    // =====================================================

    const formatTime = (date) => {
        if (!date) return "-";

        return new Date(date).toLocaleTimeString(undefined, {
            hour: "2-digit",
            minute: "2-digit",
            hour12: true,
        });
    };

    // =====================================================
    // BLOCK / UNBLOCK USER
    // =====================================================

    const handleStatusChange = async (user) => {
        const isBlocked = user.status === "blocked";

        const newStatus = isBlocked
            ? "active"
            : "blocked";

        // =================================================
        // CONFIRMATION ALERT
        // =================================================

        const result = await Swal.fire({
            icon: isBlocked ? "question" : "warning",
            title: isBlocked
                ? "Unblock User?"
                : "Block User?",
            text: isBlocked
                ? `Are you sure you want to unblock ${user.name}?`
                : `Are you sure you want to block ${user.name}?`,
            showCancelButton: true,
            confirmButtonText: isBlocked
                ? "Yes, Unblock"
                : "Yes, Block",
            cancelButtonText: "Cancel",
            confirmButtonColor: "#498520",
            cancelButtonColor: "#6b7280",
            reverseButtons: true,
        });

        if (!result.isConfirmed) {
            return;
        }

        try {
            setLoadingId(user._id);

            // =================================================
            // API REQUEST
            // =================================================

            const response = await axios.patch(
                `http://localhost:5000/admin/users/${user._id}/status`,
                {
                    status: newStatus,
                },
                {
                    withCredentials: true,
                }
            );

            // =================================================
            // SUCCESS
            // =================================================

            if (response.data.success) {
                setUsers((prevUsers) =>
                    prevUsers.map((item) =>
                        item._id === user._id
                            ? {
                                  ...item,
                                  status: newStatus,
                                  updatedAt:
                                      new Date().toISOString(),
                              }
                            : item
                    )
                );

                await Swal.fire({
                    icon: "success",
                    title: isBlocked
                        ? "User Unblocked"
                        : "User Blocked",
                    text: isBlocked
                        ? `${user.name} has been unblocked successfully.`
                        : `${user.name} has been blocked successfully.`,
                    confirmButtonColor: "#498520",
                    timer: 1800,
                    showConfirmButton: false,
                });
            } else {
                throw new Error(
                    response.data.message ||
                        "Failed to update user status"
                );
            }
        } catch (error) {
            console.error(
                "Update User Status Error:",
                error
            );

            Swal.fire({
                icon: "error",
                title: "Update Failed",
                text:
                    error.response?.data?.message ||
                    "Failed to update user status",
                confirmButtonColor: "#498520",
            });
        } finally {
            setLoadingId(null);
        }
    };

    // =====================================================
    // DELETE USER
    // =====================================================

    const handleDelete = async (user) => {
        // =================================================
        // DELETE CONFIRMATION
        // =================================================

        const result = await Swal.fire({
            icon: "warning",
            title: "Delete User?",
            html: `
                <p>Are you sure you want to permanently delete</p>
                <strong>${user.name}</strong>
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
            setLoadingId(user._id);

            // =================================================
            // DELETE API
            // =================================================

            const response = await axios.delete(
                `http://localhost:5000/admin/users/${user._id}`,
                {
                    withCredentials: true,
                }
            );

            // =================================================
            // SUCCESS
            // =================================================

            if (response.data.success) {
                setUsers((prevUsers) =>
                    prevUsers.filter(
                        (item) =>
                            item._id !== user._id
                    )
                );

                await Swal.fire({
                    icon: "success",
                    title: "User Deleted",
                    text: `${user.name} has been deleted successfully.`,
                    confirmButtonColor: "#498520",
                    timer: 1800,
                    showConfirmButton: false,
                });
            } else {
                throw new Error(
                    response.data.message ||
                        "Failed to delete user"
                );
            }
        } catch (error) {
            console.error(
                "Delete User Error:",
                error
            );

            Swal.fire({
                icon: "error",
                title: "Delete Failed",
                text:
                    error.response?.data?.message ||
                    "Failed to delete user",
                confirmButtonColor: "#498520",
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

            <table className="w-full min-w-[1400px]">

                {/* =================================================
                    TABLE HEADER
                ================================================= */}

                <thead>
                    <tr className="border-b border-gray-200 bg-[#498520]">

                        {/* # */}

                        <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                            #
                        </th>

                        {/* Customer ID */}

                        <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                            Customer ID
                        </th>

                        {/* Name */}

                        <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                            Name
                        </th>

                        {/* Email */}

                        <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                            Email
                        </th>

                        {/* Phone */}

                        <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                            Phone
                        </th>

                        {/* Created Date */}

                        <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                            Created Date
                        </th>

                        {/* Status */}

                        <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                            Status
                        </th>

                        {/* Role */}

                        <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                            Role
                        </th>

                        {/* Action */}

                        <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                            Action
                        </th>

                    </tr>
                </thead>


                {/* =================================================
                    TABLE BODY
                ================================================= */}

                <tbody>

                    {users.length > 0 ? (

                        users.map((user, index) => {

                            const isBlocked =
                                user.status === "blocked";

                            const isLoading =
                                loadingId === user._id;

                            return (

                                <tr
                                    key={user._id}
                                    className={`border-b border-gray-100 text-center transition ${
                                        isBlocked
                                            ? "bg-red-50/40"
                                            : "hover:bg-gray-50"
                                    }`}
                                >

                                    {/* # */}

                                    <td className="px-6 py-4 text-center text-sm text-gray-600">
                                        {index + 1}
                                    </td>


                                    {/* Customer ID */}

                                    <td className="px-6 py-4 text-center text-sm font-medium text-[#498520]">
                                        {user.customerId || "-"}
                                    </td>


                                    {/* Name */}

                                    <td className="px-6 py-4 text-center text-sm font-medium text-gray-800">
                                        {user.name || "-"}
                                    </td>


                                    {/* Email */}

                                    <td className="px-6 py-4 text-center text-sm text-gray-600">
                                        {user.email || "-"}
                                    </td>


                                    {/* Phone */}

                                    <td className="px-6 py-4 text-center text-sm text-gray-600">
                                        {user.phone || "-"}
                                    </td>


                                    {/* Created Date + Time */}

                                    <td className="px-6 py-4 text-center text-sm text-gray-600">

                                        <div className="flex flex-col items-center justify-center gap-1">

                                            {/* Created Date */}

                                            <span className="font-medium text-gray-700">
                                                {formatDate(
                                                    user.createdAt
                                                )}
                                            </span>

                                            {/* Created Time */}

                                            <span className="text-xs font-medium text-gray-400">
                                                {formatTime(
                                                    user.createdAt
                                                )}
                                            </span>

                                        </div>

                                    </td>


                                    {/* Status */}

                                    <td className="px-6 py-4 text-center">

                                        <span
                                            className={`inline-flex items-center justify-center px-3 py-1 text-xs font-semibold text-white ${
                                                isBlocked
                                                    ? "bg-red-600"
                                                    : "bg-[#498520]"
                                            }`}
                                        >
                                            {isBlocked
                                                ? "Blocked"
                                                : "Active"}
                                        </span>

                                    </td>


                                    {/* Role */}

                                    <td className="px-6 py-4 text-center">

                                        <span className="inline-flex items-center justify-center bg-blue-600 px-3 py-1 text-xs font-medium capitalize text-white">
                                            {user.role ||
                                                "customer"}
                                        </span>

                                    </td>


                                    {/* =================================================
                                        ACTION BUTTONS
                                    ================================================= */}

                                    <td className="px-6 py-4 text-center">

                                        <div className="flex items-center justify-center gap-2">

                                            {/* Block / Unblock */}

                                            <button
                                                type="button"
                                                disabled={
                                                    isLoading
                                                }
                                                onClick={() =>
                                                    handleStatusChange(
                                                        user
                                                    )
                                                }
                                                title={
                                                    isBlocked
                                                        ? "Unblock User"
                                                        : "Block User"
                                                }
                                                className={`inline-flex h-9 w-9 items-center justify-center text-white transition disabled:cursor-not-allowed disabled:opacity-50 ${
                                                    isBlocked
                                                        ? "bg-[#498520] hover:bg-[#3d711b]"
                                                        : "bg-orange-500 hover:bg-orange-600"
                                                }`}
                                            >

                                                {isBlocked ? (

                                                    <FaCheck
                                                        size={14}
                                                    />

                                                ) : (

                                                    <FaBan
                                                        size={14}
                                                    />

                                                )}

                                            </button>


                                            {/* Delete */}

                                            <button
                                                type="button"
                                                disabled={
                                                    isLoading
                                                }
                                                onClick={() =>
                                                    handleDelete(
                                                        user
                                                    )
                                                }
                                                title="Delete User"
                                                className="inline-flex h-9 w-9 items-center justify-center bg-red-600 text-white transition hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                                            >

                                                <FaTrash
                                                    size={14}
                                                />

                                            </button>

                                        </div>

                                    </td>

                                </tr>

                            );

                        })

                    ) : (

                        <tr>

                            <td
                                colSpan="9"
                                className="px-6 py-10 text-center text-gray-500"
                            >
                                No users found
                            </td>

                        </tr>

                    )}

                </tbody>

            </table>

        </div>
    );
};

export default Table;

