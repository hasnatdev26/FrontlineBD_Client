
import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

import {
    FaBan,
    FaCheck,
    FaTrash,
    FaTimes,
    FaUser,
    FaSearchPlus,
} from "react-icons/fa";

import { useAdminLocale } from "../context/AdminLocaleContext";

const getUserPhotoUrl = (user) => {
    if (!user) return "";
    const rawPhoto =
        user.profileImage ||
        user.photoURL ||
        user.photo ||
        user.image ||
        user.avatar ||
        "";

    if (!rawPhoto) return "";

    if (
        rawPhoto.startsWith("http://") ||
        rawPhoto.startsWith("https://") ||
        rawPhoto.startsWith("data:") ||
        rawPhoto.startsWith("blob:")
    ) {
        return rawPhoto;
    }

    const apiBase =
        typeof window !== "undefined" && window.location.hostname === "localhost"
            ? "https://koly-server-umber.vercel.app"
            : (import.meta.env.VITE_API_URL || "https://koly-server-umber.vercel.app");

    const cleanPath = rawPhoto.startsWith("/") ? rawPhoto : `/${rawPhoto}`;
    return `${apiBase}${cleanPath}`;
};

const Table = ({ users = [], setUsers }) => {
    const [loadingId, setLoadingId] = useState(null);
    const [selectedUserPhoto, setSelectedUserPhoto] = useState(null);
    const { formatDate, formatTime } = useAdminLocale();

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
            confirmButtonColor: "#2563EB",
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
                `https://koly-server-umber.vercel.app/admin/users/${user._id}/status`,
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
                    confirmButtonColor: "#2563EB",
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
                confirmButtonColor: "#2563EB",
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
                `https://koly-server-umber.vercel.app/admin/users/${user._id}`,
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
                    confirmButtonColor: "#2563EB",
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

            <table className="w-full min-w-[1400px]">

                {/* =================================================
                    TABLE HEADER
                ================================================= */}

                <thead>
                    <tr className="border-b border-gray-200 bg-[#2563EB]">

                        {/* # */}

                        <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                            #
                        </th>

                        {/* Photo */}

                        <th className="px-6 py-4 text-center text-sm font-semibold text-white">
                            Photo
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

                            const userPhotoUrl = getUserPhotoUrl(user);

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

                                    {/* Photo */}
                                    <td className="px-6 py-4 text-center">
                                        <div className="flex items-center justify-center">
                                            {userPhotoUrl ? (
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setSelectedUserPhoto({
                                                            url: userPhotoUrl,
                                                            name: user.name || "User",
                                                            email: user.email || "",
                                                            customerId: user.customerId || "",
                                                        })
                                                    }
                                                    title="Click to view photo"
                                                    className="group relative flex h-10 w-10 shrink-0 overflow-hidden rounded-full border-2 border-[#2563EB] shadow-sm transition-transform duration-200 hover:scale-110"
                                                >
                                                    <img
                                                        src={userPhotoUrl}
                                                        alt={user.name || "User"}
                                                        className="h-full w-full object-cover"
                                                    />
                                                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                                                        <FaSearchPlus className="text-xs text-white" />
                                                    </div>
                                                </button>
                                            ) : (
                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setSelectedUserPhoto({
                                                            url: null,
                                                            name: user.name || "User",
                                                            email: user.email || "",
                                                            customerId: user.customerId || "",
                                                        })
                                                    }
                                                    title="Click to view avatar"
                                                    className="group relative flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#2563EB] text-sm font-bold text-white shadow-md transition-transform duration-200 hover:scale-110 hover:bg-[#1D4ED8] hover:shadow-lg"
                                                >
                                                    {user.name ? (
                                                        user.name.charAt(0).toUpperCase()
                                                    ) : (
                                                        <FaUser className="text-xs text-white" />
                                                    )}
                                                </button>
                                            )}
                                        </div>
                                    </td>


                                    {/* Customer ID */}

                                    <td className="px-6 py-4 text-center text-sm font-medium text-[#2563EB]">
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
                                                    : "bg-[#2563EB]"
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
                                                        ? "bg-[#2563EB] hover:bg-[#1D4ED8]"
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
                                colSpan="10"
                                className="px-6 py-10 text-center text-gray-500"
                            >
                                No users found
                            </td>

                        </tr>

                    )}

                </tbody>

            </table>

            {/* =========================================================
                PHOTO LIGHTBOX MODAL
            ========================================================= */}
            {selectedUserPhoto && (
                <div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
                    onClick={() => setSelectedUserPhoto(null)}
                >
                    <div
                        className="relative w-full max-w-md overflow-hidden rounded-2xl bg-white p-6 shadow-2xl transition-all"
                        onClick={(e) => e.stopPropagation()}
                    >
                        {/* Close Button */}
                        <button
                            type="button"
                            onClick={() => setSelectedUserPhoto(null)}
                            className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition hover:bg-red-100 hover:text-red-600"
                        >
                            <FaTimes size={16} />
                        </button>

                        {/* Modal Header */}
                        <div className="mb-4 text-center">
                            <h3 className="text-lg font-bold text-gray-800">
                                {selectedUserPhoto.name}
                            </h3>
                            {selectedUserPhoto.email && (
                                <p className="text-xs text-gray-500">
                                    {selectedUserPhoto.email}
                                </p>
                            )}
                            {selectedUserPhoto.customerId && (
                                <span className="mt-2 inline-block rounded-full bg-[#2563EB]/10 px-3 py-0.5 text-xs font-semibold text-[#2563EB]">
                                    ID: {selectedUserPhoto.customerId}
                                </span>
                            )}
                        </div>

                        {/* Photo Display */}
                        <div className="flex items-center justify-center overflow-hidden rounded-xl border border-gray-200 bg-gray-50 p-3">
                            {selectedUserPhoto.url ? (
                                <img
                                    src={selectedUserPhoto.url}
                                    alt={selectedUserPhoto.name}
                                    className="max-h-[380px] w-full rounded-lg object-contain shadow-md"
                                />
                            ) : (
                                <div className="flex h-48 w-48 flex-col items-center justify-center rounded-full bg-[#2563EB] text-white shadow-xl border-4 border-[#1D4ED8]/40">
                                    <FaUser size={56} className="text-white drop-shadow-md" />
                                    <span className="mt-2 text-xs font-semibold text-white/90">
                                        No Custom Photo
                                    </span>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            )}

        </div>
    );
};

export default Table;

