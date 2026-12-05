
import { useEffect, useRef, useState } from "react";
import {
    FaUser,
    FaCalendarAlt,
    FaShieldAlt,
    FaPhoneAlt,
    FaEnvelope,
    FaIdCard,
    FaLock,
    FaSignOutAlt,
    FaEye,
    FaEyeSlash,
    FaTimes,
    FaCamera,
    FaMapMarkerAlt,
    FaHistory,
} from "react-icons/fa";
import { Link } from "react-router-dom";
import useUser from "../../Hooks/useUser";
import Swal from "sweetalert2";

const API = "https://koly-server-umber.vercel.app";

const getAuthHeaders = () => {
    const token = localStorage.getItem("access-token") || localStorage.getItem("token");
    return token ? { Authorization: `Bearer ${token}` } : {};
};

const Profile = () => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");
    const [loggingOut, setLoggingOut] = useState(false);

    const { logout, setUser: setAuthUser } = useUser();

    // Image
    const [profileImage, setProfileImage] = useState("");
    const fileInputRef = useRef(null);

    // Address
    const [address, setAddress] = useState("");
    const [editingAddress, setEditingAddress] = useState(false);
    const [savingAddress, setSavingAddress] = useState(false);
    const [uploadingPhoto, setUploadingPhoto] = useState(false);
    const [profileNotice, setProfileNotice] = useState("");

    // Password
    const [passwordModal, setPasswordModal] = useState(false);
    const [updatingPassword, setUpdatingPassword] = useState(false);
    const [passwordError, setPasswordError] = useState("");

    const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    const [passwordData, setPasswordData] = useState({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
    });

    // =====================================================
    // LOGOUT
    // =====================================================
    const handleLogout = async () => {
        if (loggingOut) return;

        try {
            setLoggingOut(true);

            // Call logout function from useUser
            await logout();

            // Clear local profile state
            setUser(null);

            // Redirect to login page
            window.location.replace("/login");
        } catch (error) {
            console.error("Logout Error:", error);

            setLoggingOut(false);

            // Even if local logout function fails,
            // try backend logout directly.
            try {
                await fetch("https://koly-server-umber.vercel.app/logout", {
                    method: "POST",
                    credentials: "include",
                });
            } catch (backendError) {
                console.error(
                    "Backend Logout Error:",
                    backendError
                );
            }

            // Redirect to login
            window.location.replace("/login");
        }
    };

    // =====================================================
    // GET PROFILE
    // =====================================================
    useEffect(() => {
        const getProfile = async () => {
            try {
                setLoading(true);
                setError("");

                const response = await fetch(
                    `${API}/profile`,
                    {
                        method: "GET",
                        credentials: "include",
                        headers: getAuthHeaders(),
                    }
                );

                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(
                        data.message || "Failed to load profile"
                    );
                }

                setUser(data.user);

                // Existing image
                const savedImage =
                    data.user?.profileImage ||
                        data.user?.photoURL ||
                        data.user?.photo ||
                        data.user?.image ||
                        "";
                setProfileImage(
                    savedImage && !savedImage.startsWith("http")
                        ? `https://koly-server-umber.vercel.app${savedImage}`
                        : savedImage
                );

                // Existing address
                setAddress(
                    data.user?.address?.street ||
                        data.user?.address ||
                        data.user?.street ||
                        ""
                );
            } catch (err) {
                console.error("Profile Error:", err);

                setError(
                    err.message || "Failed to load profile"
                );
            } finally {
                setLoading(false);
            }
        };

        getProfile();
    }, []);

    // =====================================================
    // INITIALS
    // =====================================================
    const getInitials = () => {
        if (!user?.name) return "U";

        return user.name
            .split(" ")
            .map((name) => name.charAt(0))
            .join("")
            .slice(0, 2)
            .toUpperCase();
    };

    // =====================================================
    // DATE
    // =====================================================
    const formatDate = (date) => {
        if (!date) return "Not available";

        const formatted = new Date(date);

        if (isNaN(formatted.getTime())) {
            return "Not available";
        }

        return formatted.toLocaleDateString("en-GB", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            timeZone: "Asia/Dhaka",
        });
    };

    // =====================================================
    // IMAGE CHANGE
    // =====================================================
    const handleImageChange = async (event) => {
        const file = event.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/") || file.size > 5 * 1024 * 1024) {
            setProfileNotice("Please choose an image smaller than 5 MB.");
            return;
        }

        const previewUrl = URL.createObjectURL(file);
        setProfileImage(previewUrl);
        setUploadingPhoto(true);
        setProfileNotice("");

        try {
            const formData = new FormData();
            formData.append("profileImage", file);
            const response = await fetch(`${API}/profile/photo`, {
                method: "POST", credentials: "include", headers: getAuthHeaders(), body: formData,
            });
            const data = await response.json();
            if (!response.ok || !data.success) throw new Error(data.message || "Unable to save profile photo");

            const newImg = data.user?.profileImage;
            setProfileImage(newImg ? (newImg.startsWith("http") ? newImg : `https://koly-server-umber.vercel.app${newImg}`) : "");
            setUser(data.user);
            setAuthUser(data.user);
            setProfileNotice("Profile photo saved.");
        } catch (uploadError) {
            console.error("Profile image upload error:", uploadError);
            const prevImg = user?.profileImage;
            setProfileImage(prevImg ? (prevImg.startsWith("http") ? prevImg : `https://koly-server-umber.vercel.app${prevImg}`) : "");
            setProfileNotice(uploadError.message || "Unable to save profile photo.");
        } finally {
            URL.revokeObjectURL(previewUrl);
            setUploadingPhoto(false);
            event.target.value = "";
        }
    };

    // =====================================================
    // ADDRESS CHANGE
    // =====================================================
    const handleAddressChange = (event) => {
        setAddress(event.target.value);
    };

    const saveAddress = async () => {
        const cleanAddress = address.trim();
        if (!cleanAddress) {
            setProfileNotice("Please enter your delivery address.");
            return;
        }

        setSavingAddress(true);
        setProfileNotice("");
        try {
            const response = await fetch(`${API}/profile`, {
                method: "PATCH",
                credentials: "include",
                headers: { "Content-Type": "application/json", ...getAuthHeaders() },
                body: JSON.stringify({ address: cleanAddress }),
            });
            const data = await response.json();
            if (!response.ok || !data.success) throw new Error(data.message || "Unable to save address");

            setAddress(data.user.address);
            setUser(data.user);
            setAuthUser(data.user);
            setEditingAddress(false);
            setProfileNotice("Address saved to your profile.");
        } catch (saveError) {
            console.error("Profile address save error:", saveError);
            setProfileNotice(saveError.message || "Unable to save address.");
        } finally {
            setSavingAddress(false);
        }
    };

    // =====================================================
    // PASSWORD CHANGE
    // =====================================================
    const handlePasswordChange = (event) => {
        const { name, value } = event.target;
        setPasswordError("");

        setPasswordData((previous) => ({
            ...previous,
            [name]: value,
        }));
    };

    const handleSavePassword = async (e) => {
        if (e) e.preventDefault();
        if (updatingPassword) return;

        const { currentPassword, newPassword, confirmPassword } = passwordData;

        if (!currentPassword) {
            setPasswordError("Please enter your current password.");
            return;
        }

        if (!newPassword) {
            setPasswordError("Please enter a new password.");
            return;
        }

        if (newPassword.length < 6) {
            setPasswordError("New password must be at least 6 characters long.");
            return;
        }

        if (!confirmPassword) {
            setPasswordError("Please confirm your new password.");
            return;
        }

        if (newPassword !== confirmPassword) {
            setPasswordError("New password and confirm password do not match.");
            return;
        }

        try {
            setUpdatingPassword(true);
            setPasswordError("");

            const response = await fetch(`${API}/change-password`, {
                method: "POST",
                credentials: "include",
                headers: {
                    "Content-Type": "application/json",
                    ...getAuthHeaders(),
                },
                body: JSON.stringify({
                    currentPassword,
                    newPassword,
                    confirmPassword,
                }),
            });

            const data = await response.json();

            if (!response.ok || !data.success) {
                throw new Error(data.message || "Failed to update password");
            }

            setPasswordModal(false);
            setPasswordData({
                currentPassword: "",
                newPassword: "",
                confirmPassword: "",
            });
            setShowCurrentPassword(false);
            setShowNewPassword(false);
            setShowConfirmPassword(false);

            await Swal.fire({
                icon: "success",
                title: "Password Updated",
                text: data.message || "Your password has been changed successfully.",
                confirmButtonColor: "#2563EB",
            });
        } catch (err) {
            console.error("Change Password Error:", err);
            setPasswordError(err.message || "Unable to update password.");
        } finally {
            setUpdatingPassword(false);
        }
    };

    // =====================================================
    // LOADING
    // =====================================================
    if (loading) {
        return (
            <div className="min-h-screen bg-[#F8FAFC] px-4 py-6 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl animate-pulse">
                    <div className="mb-3 h-8 w-48 bg-gray-200" />

                    <div className="mb-6 h-4 w-80 bg-gray-200" />

                    <div className="h-[650px] bg-white shadow-sm" />
                </div>
            </div>
        );
    }

    // =====================================================
    // ERROR
    // =====================================================
    if (error) {
        return (
            <div className="min-h-screen bg-[#F8FAFC] px-4 py-10 sm:px-6 lg:px-8">
                <div className="mx-auto max-w-7xl">
                    <div className="border border-red-200 bg-red-50 p-5">
                        <p className="font-medium text-red-600">
                            {error}
                        </p>
                    </div>
                </div>
            </div>
        );
    }

    // =====================================================
    // NO USER
    // =====================================================
    if (!user) {
        return (
            <div className="min-h-screen bg-[#F8FAFC] px-4 py-10">
                <p className="text-gray-500">
                    Profile not found.
                </p>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-[#F8FAFC] px-4 py-6 sm:px-6 lg:px-8">
            <div className="mx-auto max-w-7xl">

                {/* =================================================
                    PAGE HEADER
                ================================================== */}
                <div className="mb-5">
                    <h1 className="text-2xl font-bold text-gray-900 sm:text-3xl">
                        My Profile
                    </h1>

                    <p className="mt-1 text-sm text-gray-500">
                        Manage your personal information and account settings.
                    </p>
                </div>

                {profileNotice && (
                    <div className="mb-5 border border-[#2563EB]/30 bg-[#2563EB]/5 px-4 py-3 text-sm text-[#1E40AF]">
                        {profileNotice}
                    </div>
                )}

                {/* =================================================
                    MAIN CARD
                ================================================== */}
                <div className="overflow-hidden border border-gray-200 bg-white shadow-sm">
                    <div className="grid grid-cols-1 lg:grid-cols-[225px_1fr]">

                        {/* =================================================
                            LEFT PROFILE
                        ================================================== */}
                        <div className="border-b border-gray-200 p-6 lg:border-b-0 lg:border-r">

                            <div className="flex flex-col items-center text-center">

                                {/* PROFILE IMAGE */}
                                <div className="relative">

                                    {profileImage ? (
                                        <img
                                            src={profileImage}
                                            alt="Profile"
                                            className="h-28 w-28 rounded-full object-cover shadow-sm"
                                        />
                                    ) : (
                                        <div className="flex h-28 w-28 items-center justify-center rounded-full bg-[#2563EB] text-3xl font-bold text-white shadow-sm">
                                            {getInitials()}
                                        </div>
                                    )}

                                    {/* CAMERA */}
                                    <button
                                        type="button"
                                        onClick={() =>
                                            fileInputRef.current?.click()
                                        }
                                        className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full border-4 border-white bg-[#2563EB] text-white transition hover:bg-[#1D4ED8]"
                                        title="Change profile photo"
                                    >
                                        <FaCamera size={13} />
                                    </button>

                                    <input
                                        ref={fileInputRef}
                                        type="file"
                                        accept="image/*"
                                        onChange={handleImageChange}
                                        className="hidden"
                                    />
                                </div>

                                {/* CHANGE PHOTO */}
                                <button
                                    type="button"
                                    onClick={() =>
                                        fileInputRef.current?.click()
                                    }
                                    className="mt-3 text-xs font-semibold text-[#2563EB] hover:underline"
                                    disabled={uploadingPhoto}
                                >
                                    {uploadingPhoto ? "Uploading..." : "Change Photo"}
                                </button>

                                {/* NAME */}
                                <h2 className="mt-3 text-lg font-bold text-gray-800">
                                    {user.name || "User"}
                                </h2>

                                {/* EMAIL */}
                                <p className="mt-1 max-w-[190px] break-all text-xs text-gray-500">
                                    {user.email || "No email"}
                                </p>
                            </div>

                            <div className="my-5 border-t border-gray-200" />

                            {/* MEMBER SINCE */}
                            <div className="mb-5 flex items-start gap-3">
                                <div className="mt-0.5 text-gray-500">
                                    <FaCalendarAlt size={15} />
                                </div>

                                <div>
                                    <p className="text-[11px] text-gray-400">
                                        Member since
                                    </p>

                                    <p className="mt-1 text-sm font-semibold text-gray-700">
                                        {formatDate(user.createdAt)}
                                    </p>
                                </div>
                            </div>

                            {/* STATUS */}
                            <div className="mb-5 flex items-start gap-3">
                                <div className="mt-0.5 text-gray-500">
                                    <FaShieldAlt size={16} />
                                </div>

                                <div>
                                    <p className="text-[11px] text-gray-400">
                                        Account status
                                    </p>

                                    <span className="mt-1 inline-flex bg-blue-50 px-2.5 py-1 text-xs font-medium text-[#2563EB]">
                                        Active
                                    </span>
                                </div>
                            </div>

                            {/* ACCOUNT TYPE */}
                            <div className="flex items-start gap-3">
                                <div className="mt-0.5 text-gray-500">
                                    <FaUser size={15} />
                                </div>

                                <div>
                                    <p className="text-[11px] text-gray-400">
                                        Account type
                                    </p>

                                    <p className="mt-1 text-sm font-semibold capitalize text-gray-700">
                                        {user.role || "Customer"}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* =================================================
                            RIGHT CONTENT
                        ================================================== */}
                        <div className="p-5 sm:p-6">

                            {/* =================================================
                                PERSONAL INFORMATION
                            ================================================== */}
                            <div className="mb-8">

                                <div className="mb-4 flex items-center gap-3">
                                    <div className="flex h-8 w-8 items-center justify-center text-[#2563EB]">
                                        <FaUser size={18} />
                                    </div>

                                    <h3 className="text-base font-bold text-gray-800">
                                        Personal Information
                                    </h3>
                                </div>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                                    {/* NAME */}
                                    <div>
                                        <label className="mb-1.5 block text-xs font-medium text-gray-700">
                                            Full Name
                                        </label>

                                        <div className="flex h-10 items-center border border-gray-200 bg-white px-3 text-sm text-gray-700">
                                            {user.name || "Not available"}
                                        </div>
                                    </div>

                                    {/* EMAIL */}
                                    <div>
                                        <label className="mb-1.5 block text-xs font-medium text-gray-700">
                                            Email Address
                                        </label>

                                        <div className="flex min-h-10 items-center gap-2 border border-gray-200 bg-gray-50 px-3 py-2 text-sm text-gray-600">
                                            <FaEnvelope
                                                className="shrink-0 text-gray-400"
                                                size={13}
                                            />

                                            <span className="break-all">
                                                {user.email ||
                                                    "Not available"}
                                            </span>
                                        </div>
                                    </div>

                                    {/* PHONE */}
                                    <div>
                                        <label className="mb-1.5 block text-xs font-medium text-gray-700">
                                            Phone Number
                                        </label>

                                        <div className="flex h-10 items-center gap-2 border border-gray-200 bg-white px-3 text-sm text-gray-700">
                                            <FaPhoneAlt
                                                className="shrink-0 text-gray-400"
                                                size={13}
                                            />

                                            <span>
                                                {user.phone ||
                                                    "Not available"}
                                            </span>
                                        </div>
                                    </div>

                                    {/* CUSTOMER ID */}
                                    <div>
                                        <label className="mb-1.5 block text-xs font-medium text-gray-700">
                                            Customer ID
                                        </label>

                                        <div className="flex h-10 items-center gap-2 border border-gray-200 bg-gray-50 px-3 text-sm text-gray-600">
                                            <FaIdCard
                                                className="shrink-0 text-gray-400"
                                                size={14}
                                            />

                                            <span>
                                                {user.customerId ||
                                                    user.customerNumber ||
                                                    "Not available"}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* =================================================
                                ADDRESS
                            ================================================== */}
                            <div className="mb-8 border-t border-gray-200 pt-6">

                                <div className="mb-4 flex items-center justify-between">

                                    <div className="flex items-center gap-3">
                                        <div className="flex h-8 w-8 items-center justify-center text-[#2563EB]">
                                            <FaMapMarkerAlt size={18} />
                                        </div>

                                        <div>
                                            <h3 className="text-base font-bold text-gray-800">
                                                Address
                                            </h3>

                                            <p className="text-xs text-gray-500">
                                                Your delivery address
                                            </p>
                                        </div>
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setEditingAddress(true)
                                        }
                                        className="text-xs font-semibold text-[#2563EB] hover:underline"
                                    >
                                        {address
                                            ? "Edit Address"
                                            : "Add Address"}
                                    </button>
                                </div>

                                {editingAddress ? (
                                    <div>

                                        <textarea
                                            value={address}
                                            onChange={handleAddressChange}
                                            rows={3}
                                            placeholder="Enter your full address"
                                            className="w-full resize-none border border-gray-200 bg-white px-3 py-3 text-sm text-gray-700 outline-none transition focus:border-[#2563EB]"
                                        />

                                        <div className="mt-3 flex gap-3">

                                            <button
                                                type="button"
                                                onClick={() => {
                                                    setAddress(String(user?.address || ""));
                                                    setEditingAddress(false);
                                                    setProfileNotice("");
                                                }}
                                                className="h-10 border border-gray-200 px-5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
                                            >
                                                Cancel
                                            </button>

                                            <button
                                                type="button"
                                                onClick={saveAddress}
                                                disabled={savingAddress}
                                                className="h-10 bg-[#2563EB] px-5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
                                            >
                                                {savingAddress ? "Saving..." : "Save Address"}
                                            </button>

                                        </div>
                                    </div>
                                ) : (
                                    <div className="border border-gray-200 bg-gray-50 px-4 py-4">

                                        {address ? (
                                            <div className="flex items-start gap-3">

                                                <FaMapMarkerAlt
                                                    className="mt-1 shrink-0 text-[#2563EB]"
                                                    size={15}
                                                />

                                                <p className="text-sm leading-6 text-gray-700">
                                                    {address}
                                                </p>

                                            </div>
                                        ) : (
                                            <div className="py-3 text-center">

                                                <FaMapMarkerAlt
                                                    className="mx-auto mb-2 text-gray-300"
                                                    size={20}
                                                />

                                                <p className="text-sm text-gray-500">
                                                    No address added yet.
                                                </p>

                                                <button
                                                    type="button"
                                                    onClick={() =>
                                                        setEditingAddress(true)
                                                    }
                                                    className="mt-2 text-xs font-semibold text-[#2563EB] hover:underline"
                                                >
                                                    Add Address
                                                </button>

                                            </div>
                                        )}
                                    </div>
                                )}
                            </div>

                            {/* =================================================
                                ACCOUNT INFORMATION
                            ================================================== */}
                            <div className="mb-8 border-t border-gray-200 pt-6">

                                <div className="mb-4 flex items-center gap-3">
                                    <div className="flex h-8 w-8 items-center justify-center text-[#2563EB]">
                                        <FaShieldAlt size={18} />
                                    </div>

                                    <h3 className="text-base font-bold text-gray-800">
                                        Account Information
                                    </h3>
                                </div>

                                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">

                                    {/* ACCOUNT TYPE */}
                                    <div>
                                        <label className="mb-1.5 block text-xs font-medium text-gray-700">
                                            Account Type
                                        </label>

                                        <div className="flex h-10 items-center border border-gray-200 bg-white px-3 text-sm font-medium capitalize text-gray-700">
                                            {user.role || "Customer"}
                                        </div>
                                    </div>

                                    {/* MEMBER SINCE */}
                                    <div>
                                        <label className="mb-1.5 block text-xs font-medium text-gray-700">
                                            Member Since
                                        </label>

                                        <div className="flex h-10 items-center gap-2 border border-gray-200 bg-white px-3 text-sm text-gray-700">
                                            <FaCalendarAlt
                                                className="text-gray-400"
                                                size={13}
                                            />

                                            {formatDate(user.createdAt)}
                                        </div>
                                    </div>

                                    {/* CUSTOMER NUMBER */}
                                    <div>
                                        <label className="mb-1.5 block text-xs font-medium text-gray-700">
                                            Customer Number
                                        </label>

                                        <div className="flex h-10 items-center border border-gray-200 bg-white px-3 text-sm text-gray-700">
                                            {user.customerNumber ||
                                                "Not available"}
                                        </div>
                                    </div>

                                    {/* USER ID */}
                                    <div>
                                        <label className="mb-1.5 block text-xs font-medium text-gray-700">
                                            User ID
                                        </label>

                                        <div className="flex h-10 items-center border border-gray-200 bg-gray-50 px-3 text-xs text-gray-500">
                                            {user._id ||
                                                "Not available"}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* =================================================
                                SECURITY
                            ================================================== */}
                            <div className="border-t border-gray-200 pt-6">

                                <div className="mb-4 flex items-center gap-3">

                                    <div className="flex h-8 w-8 items-center justify-center text-[#2563EB]">
                                        <FaLock size={17} />
                                    </div>

                                    <div>
                                        <h3 className="text-base font-bold text-gray-800">
                                            Security
                                        </h3>

                                        <p className="text-xs text-gray-500">
                                            Manage your account security
                                        </p>
                                    </div>
                                </div>

                                {/* BUTTONS */}
                             <div className="flex flex-col gap-3 sm:flex-row">

    {/* PURCHASE HISTORY */}
    <Link
        to="/purchase-history"
        className="flex h-10 items-center justify-center gap-2 border border-gray-200 bg-white px-5 text-sm font-semibold text-gray-700 transition hover:border-[#2563EB] hover:bg-[#2563EB] hover:text-white"
    >
        <FaHistory size={13} />
        Purchase History
    </Link>

    {/* CHANGE PASSWORD */}
    <button
        type="button"
        onClick={() => {
            setPasswordError("");
            setPasswordModal(true);
        }}
        className="flex h-10 items-center justify-center gap-2 border border-[#2563EB] bg-[#2563EB] px-5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
    >
        <FaLock size={13} />
        Change Password
    </button>

    {/* LOGOUT */}
    <button
        type="button"
        onClick={handleLogout}
        disabled={loggingOut}
        className={`flex h-10 items-center justify-center gap-2 border px-5 text-sm font-semibold transition ${
            loggingOut
                ? "cursor-not-allowed border-red-200 bg-red-300 text-white"
                : "border-red-600 bg-red-600 text-white hover:bg-red-700"
        }`}
    >
        <FaSignOutAlt size={14} />

        {loggingOut ? "Logging out..." : "Logout"}
    </button>

</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* =============================================================
                CHANGE PASSWORD MODAL
            ============================================================= */}
            {passwordModal && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 px-4">

                    <div className="max-h-[90vh] w-full max-w-md overflow-y-auto border border-gray-200 bg-white shadow-xl">

                        {/* HEADER */}
                        <div className="flex items-center justify-between border-b border-gray-200 px-5 py-4">

                            <div>
                                <h3 className="text-lg font-bold text-gray-800">
                                    Change Password
                                </h3>

                                <p className="mt-0.5 text-xs text-gray-500">
                                    Update your account password
                                </p>
                            </div>

                            <button
                                type="button"
                                onClick={() =>
                                    setPasswordModal(false)
                                }
                                className="flex h-8 w-8 items-center justify-center text-gray-400 transition hover:bg-gray-100 hover:text-gray-700"
                            >
                                <FaTimes size={15} />
                            </button>
                        </div>

                        {/* BODY */}
                        <form onSubmit={handleSavePassword} className="space-y-4 p-5">

                            {passwordError && (
                                <div className="border border-red-200 bg-red-50 p-3 text-xs font-medium text-red-600">
                                    {passwordError}
                                </div>
                            )}

                            {/* CURRENT PASSWORD */}
                            <div>
                                <label className="mb-1.5 block text-xs font-medium text-gray-700">
                                    Current Password
                                </label>

                                <div className="relative">

                                    <input
                                        type={
                                            showCurrentPassword
                                                ? "text"
                                                : "password"
                                        }
                                        name="currentPassword"
                                        value={
                                            passwordData.currentPassword
                                        }
                                        onChange={
                                            handlePasswordChange
                                        }
                                        placeholder="Enter current password"
                                        className="h-11 w-full border border-gray-200 px-3 pr-10 text-sm outline-none transition focus:border-[#2563EB]"
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowCurrentPassword(
                                                !showCurrentPassword
                                            )
                                        }
                                        className="absolute right-0 top-0 flex h-11 w-10 items-center justify-center text-gray-400 hover:text-gray-600"
                                    >
                                        {showCurrentPassword ? (
                                            <FaEyeSlash size={15} />
                                        ) : (
                                            <FaEye size={15} />
                                        )}
                                    </button>

                                </div>
                            </div>

                            {/* NEW PASSWORD */}
                            <div>
                                <label className="mb-1.5 block text-xs font-medium text-gray-700">
                                    New Password
                                </label>

                                <div className="relative">

                                    <input
                                        type={
                                            showNewPassword
                                                ? "text"
                                                : "password"
                                        }
                                        name="newPassword"
                                        value={
                                            passwordData.newPassword
                                        }
                                        onChange={
                                            handlePasswordChange
                                        }
                                        placeholder="Enter new password"
                                        className="h-11 w-full border border-gray-200 px-3 pr-10 text-sm outline-none transition focus:border-[#2563EB]"
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowNewPassword(
                                                !showNewPassword
                                            )
                                        }
                                        className="absolute right-0 top-0 flex h-11 w-10 items-center justify-center text-gray-400 hover:text-gray-600"
                                    >
                                        {showNewPassword ? (
                                            <FaEyeSlash size={15} />
                                        ) : (
                                            <FaEye size={15} />
                                        )}
                                    </button>

                                </div>
                            </div>

                            {/* CONFIRM PASSWORD */}
                            <div>
                                <label className="mb-1.5 block text-xs font-medium text-gray-700">
                                    Confirm New Password
                                </label>

                                <div className="relative">

                                    <input
                                        type={
                                            showConfirmPassword
                                                ? "text"
                                                : "password"
                                        }
                                        name="confirmPassword"
                                        value={
                                            passwordData.confirmPassword
                                        }
                                        onChange={
                                            handlePasswordChange
                                        }
                                        placeholder="Confirm new password"
                                        className="h-11 w-full border border-gray-200 px-3 pr-10 text-sm outline-none transition focus:border-[#2563EB]"
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            setShowConfirmPassword(
                                                !showConfirmPassword
                                            )
                                        }
                                        className="absolute right-0 top-0 flex h-11 w-10 items-center justify-center text-gray-400 hover:text-gray-600"
                                    >
                                        {showConfirmPassword ? (
                                            <FaEyeSlash size={15} />
                                        ) : (
                                            <FaEye size={15} />
                                        )}
                                    </button>

                                </div>
                            </div>

                            {/* BUTTONS */}
                            <div className="flex justify-end gap-3 border-t border-gray-100 pt-5">

                                <button
                                    type="button"
                                    onClick={() =>
                                        setPasswordModal(false)
                                    }
                                    className="h-10 border border-gray-200 px-5 text-sm font-medium text-gray-600 transition hover:bg-gray-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={updatingPassword}
                                    className="h-10 bg-[#2563EB] px-5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8] disabled:opacity-50"
                                >
                                    {updatingPassword ? "Updating..." : "Update Password"}
                                </button>

                            </div>
                        </form>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Profile;

