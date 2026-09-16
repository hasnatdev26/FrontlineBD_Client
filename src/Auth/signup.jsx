import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import { Link } from "react-router-dom";
import {
    FaUser,
    FaEnvelope,
    FaPhone,
    FaLock,
    FaArrowRight,
    FaEye,
    FaEyeSlash,
} from "react-icons/fa";
import useUser from "../Hooks/useUser";
import logo from "../../src/assets/Logo/logo.png";

const Signup = () => {
    const navigate = useNavigate();
    const { setUser } = useUser();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        password: "",
        confirmPassword: "",
    });

    const [loading, setLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

    // =====================================================
    // HANDLE INPUT
    // =====================================================

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    // =====================================================
    // HANDLE SIGNUP
    // =====================================================

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (loading) return;

        // ===================================================
        // NAME VALIDATION
        // ===================================================

        if (!formData.name.trim()) {
            await Swal.fire({
                icon: "warning",
                title: "Name Required",
                text: "Please enter your full name.",
                confirmButtonColor: "#498520",
            });

            return;
        }

        // ===================================================
        // EMAIL VALIDATION
        // ===================================================

        if (!formData.email.trim()) {
            await Swal.fire({
                icon: "warning",
                title: "Email Required",
                text: "Please enter your email address.",
                confirmButtonColor: "#498520",
            });

            return;
        }

        // ===================================================
        // PHONE VALIDATION
        // ===================================================

        if (!formData.phone.trim()) {
            await Swal.fire({
                icon: "warning",
                title: "Phone Number Required",
                text: "Please enter your phone number.",
                confirmButtonColor: "#498520",
            });

            return;
        }

        // ===================================================
        // PHONE FORMAT VALIDATION
        // ===================================================

        const phoneRegex = /^[0-9+\-\s()]{7,20}$/;

        if (!phoneRegex.test(formData.phone.trim())) {
            await Swal.fire({
                icon: "warning",
                title: "Invalid Phone Number",
                text: "Please enter a valid phone number.",
                confirmButtonColor: "#498520",
            });

            return;
        }

        // ===================================================
        // PASSWORD VALIDATION
        // ===================================================

        if (!formData.password) {
            await Swal.fire({
                icon: "warning",
                title: "Password Required",
                text: "Please enter a password.",
                confirmButtonColor: "#498520",
            });

            return;
        }

        // ===================================================
        // PASSWORD LENGTH
        // ===================================================

        if (formData.password.length < 6) {
            await Swal.fire({
                icon: "warning",
                title: "Weak Password",
                text: "Password must be at least 6 characters.",
                confirmButtonColor: "#498520",
            });

            return;
        }

        // ===================================================
        // CONFIRM PASSWORD
        // ===================================================

        if (!formData.confirmPassword) {
            await Swal.fire({
                icon: "warning",
                title: "Confirm Password",
                text: "Please confirm your password.",
                confirmButtonColor: "#498520",
            });

            return;
        }

        // ===================================================
        // PASSWORD MATCH
        // ===================================================

        if (formData.password !== formData.confirmPassword) {
            await Swal.fire({
                icon: "error",
                title: "Password Mismatch",
                text: "Passwords do not match.",
                confirmButtonColor: "#498520",
            });

            return;
        }

        // ===================================================
        // START LOADING
        // ===================================================

        setLoading(true);

        try {
            // =================================================
            // API REQUEST
            // =================================================

            const response = await fetch(
                "http://localhost:5000/signup",
                {
                    method: "POST",
                    headers: {
                        "Content-Type": "application/json",
                    },
                    credentials: "include",
                    body: JSON.stringify(formData),
                }
            );

            const contentType =
                response.headers.get("content-type") || "";

            let data = {};

            if (contentType.includes("application/json")) {
                data = await response.json();
            } else {
                const text = await response.text();

                data = {
                    message:
                        text || "Unexpected server response.",
                };
            }

            // =================================================
            // API ERROR
            // =================================================

            if (!response.ok) {
                await Swal.fire({
                    icon: "error",
                    title: "Signup Failed",
                    text:
                        data.message ||
                        "Something went wrong. Please try again.",
                    confirmButtonColor: "#498520",
                });

                return;
            }

            // =================================================
            // SUCCESS
            // =================================================

            await Swal.fire({
                icon: "success",
                title: "Account Created!",
                text: "Your account has been created successfully.",
                confirmButtonColor: "#498520",
                confirmButtonText: "Continue",
            });

            if (data.token) {
                localStorage.setItem("access-token", data.token);
                localStorage.setItem("token", data.token);
            }
            setUser(data.user);
            if (data.user?.role?.toLowerCase() === "admin") {
                navigate("/Control_Panel/0398736");
            } else {
                navigate("/");
            }

            // =================================================
            // CLEAR FORM
            // =================================================

            setFormData({
                name: "",
                email: "",
                phone: "",
                password: "",
                confirmPassword: "",
            });
        } catch (error) {
            console.error("Signup Error:", error);

            await Swal.fire({
                icon: "error",
                title: "Server Error",
                text:
                    "Unable to connect to the server. Please make sure the server is running.",
                confirmButtonColor: "#498520",
            });
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#f5f9f2] via-white to-[#eef6e9] flex items-center justify-center px-4 py-8 sm:px-6 lg:px-8">

            <div className="w-full max-w-5xl">

                {/* Main Card */}
                <div className="bg-white shadow-[0_20px_60px_rgba(73,133,32,0.12)] overflow-hidden border border-gray-100">

                    <div className="grid grid-cols-1 lg:grid-cols-2">

                        {/* ================================================= */}
                        {/* LEFT SIDE - DESKTOP ONLY */}
                        {/* NO LOGO ON PC */}
                        {/* ================================================= */}

                        <div className="hidden lg:flex relative bg-[#498520] min-h-[680px] items-center justify-center overflow-hidden">

                            {/* Decorative Elements */}

                            <div className="absolute -top-24 -left-24 w-72 h-72 bg-white/10"></div>

                            <div className="absolute -bottom-28 -right-28 w-96 h-96 bg-white/10"></div>

                            <div className="absolute top-1/3 -right-16 w-36 h-36 bg-white/5"></div>

                            {/* Content */}

                            <div className="relative z-10 text-white px-12 xl:px-16 w-full">

                                <h2 className="text-4xl xl:text-5xl font-bold leading-tight">
                                    Create
                                    <br />
                                    your account
                                </h2>

                                <p className="mt-6 text-white/80 text-base xl:text-lg leading-7 max-w-md">
                                    Join us today and get access to
                                    everything you need. Creating your
                                    account is quick, simple and secure.
                                </p>

                                {/* Features */}

                                <div className="mt-10 space-y-5">

                                    {/* Feature 1 */}

                                    <div className="flex items-center gap-4">

                                        <div className="w-10 h-10 bg-white/15 flex items-center justify-center shrink-0">
                                            <FaUser className="text-sm" />
                                        </div>

                                        <div>
                                            <p className="font-semibold text-white">
                                                Personal Account
                                            </p>

                                            <p className="text-xs text-white/65 mt-0.5">
                                                Manage your profile easily
                                            </p>
                                        </div>

                                    </div>

                                    {/* Feature 2 */}

                                    <div className="flex items-center gap-4">

                                        <div className="w-10 h-10 bg-white/15 flex items-center justify-center shrink-0">
                                            <FaLock className="text-sm" />
                                        </div>

                                        <div>
                                            <p className="font-semibold text-white">
                                                Secure & Protected
                                            </p>

                                            <p className="text-xs text-white/65 mt-0.5">
                                                Your information stays safe
                                            </p>
                                        </div>

                                    </div>

                                    {/* Feature 3 */}

                                    <div className="flex items-center gap-4">

                                        <div className="w-10 h-10 bg-white/15 flex items-center justify-center shrink-0">
                                            <FaArrowRight className="text-sm" />
                                        </div>

                                        <div>
                                            <p className="font-semibold text-white">
                                                Quick Access
                                            </p>

                                            <p className="text-xs text-white/65 mt-0.5">
                                                Start using your account instantly
                                            </p>
                                        </div>

                                    </div>

                                </div>

                            </div>
                        </div>

                        {/* ================================================= */}
                        {/* RIGHT SIDE - SIGNUP */}
                        {/* ================================================= */}

                        <div className="px-5 py-8 sm:px-10 sm:py-10 md:px-14 lg:px-12 xl:px-16 lg:py-10">

                            {/* ================================================= */}
                            {/* MOBILE / TABLET LOGO */}
                            {/* HIDDEN ON PC */}
                            {/* ================================================= */}

                            <div className="flex lg:hidden justify-center mb-7">

                                <img
                                    src={logo}
                                    alt="Logo"
                                    className="w-auto h-11 sm:h-13 max-w-[190px] object-contain"
                                />

                            </div>

                            {/* ================================================= */}
                            {/* HEADER */}
                            {/* ================================================= */}

                            <div className="text-center lg:text-left mb-7">

                                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                                    Create your account
                                </h1>

                                <p className="text-gray-500 mt-2 text-sm sm:text-base">
                                    Join Koly Store today
                                </p>

                            </div>

                            {/* ================================================= */}
                            {/* FORM */}
                            {/* ================================================= */}

                            <form
                                onSubmit={handleSubmit}
                                className="space-y-4"
                            >

                                {/* ================================================= */}
                                {/* NAME */}
                                {/* ================================================= */}

                                <div>

                                    <label
                                        htmlFor="name"
                                        className="block text-sm font-semibold text-gray-700 mb-2"
                                    >
                                        Full Name
                                    </label>

                                    <div className="relative">

                                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                                            <FaUser className="text-gray-400 text-sm" />
                                        </div>

                                        <input
                                            id="name"
                                            type="text"
                                            name="name"
                                            required
                                            autoComplete="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="John Doe"
                                            className="w-full h-12 pl-11 pr-4 bg-gray-50 border border-gray-200 text-sm sm:text-base text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-200 focus:bg-white focus:border-[#498520] focus:ring-2 focus:ring-[#498520]/10 hover:border-gray-300"
                                        />

                                    </div>

                                </div>

                                {/* ================================================= */}
                                {/* EMAIL */}
                                {/* ================================================= */}

                                <div>

                                    <label
                                        htmlFor="email"
                                        className="block text-sm font-semibold text-gray-700 mb-2"
                                    >
                                        Email Address
                                    </label>

                                    <div className="relative">

                                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                                            <FaEnvelope className="text-gray-400 text-sm" />
                                        </div>

                                        <input
                                            id="email"
                                            type="email"
                                            name="email"
                                            required
                                            autoComplete="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="you@example.com"
                                            className="w-full h-12 pl-11 pr-4 bg-gray-50 border border-gray-200 text-sm sm:text-base text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-200 focus:bg-white focus:border-[#498520] focus:ring-2 focus:ring-[#498520]/10 hover:border-gray-300"
                                        />

                                    </div>

                                </div>

                                {/* ================================================= */}
                                {/* PHONE */}
                                {/* ================================================= */}

                                <div>

                                    <label
                                        htmlFor="phone"
                                        className="block text-sm font-semibold text-gray-700 mb-2"
                                    >
                                        Phone Number
                                    </label>

                                    <div className="relative">

                                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                                            <FaPhone className="text-gray-400 text-sm" />
                                        </div>

                                        <input
                                            id="phone"
                                            type="tel"
                                            name="phone"
                                            required
                                            autoComplete="tel"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="+49 151 23456789"
                                            className="w-full h-12 pl-11 pr-4 bg-gray-50 border border-gray-200 text-sm sm:text-base text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-200 focus:bg-white focus:border-[#498520] focus:ring-2 focus:ring-[#498520]/10 hover:border-gray-300"
                                        />

                                    </div>

                                    <p className="mt-1.5 text-[11px] text-gray-400">
                                        Example: +49 151 23456789
                                    </p>

                                </div>

                                {/* ================================================= */}
                                {/* PASSWORD */}
                                {/* ================================================= */}

                                <div>

                                    <label
                                        htmlFor="password"
                                        className="block text-sm font-semibold text-gray-700 mb-2"
                                    >
                                        Password
                                    </label>

                                    <div className="relative">

                                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                                            <FaLock className="text-gray-400 text-sm" />
                                        </div>

                                        <input
                                            id="password"
                                            type={
                                                showPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            name="password"
                                            required
                                            autoComplete="new-password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            placeholder="Minimum 6 characters"
                                            className="w-full h-12 pl-11 pr-14 bg-gray-50 border border-gray-200 text-sm sm:text-base text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-200 focus:bg-white focus:border-[#498520] focus:ring-2 focus:ring-[#498520]/10 hover:border-gray-300"
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowPassword(
                                                    !showPassword
                                                )
                                            }
                                            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-[#498520] transition"
                                            aria-label={
                                                showPassword
                                                    ? "Hide password"
                                                    : "Show password"
                                            }
                                        >
                                            {showPassword ? (
                                                <FaEyeSlash className="text-sm" />
                                            ) : (
                                                <FaEye className="text-sm" />
                                            )}
                                        </button>

                                    </div>

                                </div>

                                {/* ================================================= */}
                                {/* CONFIRM PASSWORD */}
                                {/* ================================================= */}

                                <div>

                                    <label
                                        htmlFor="confirmPassword"
                                        className="block text-sm font-semibold text-gray-700 mb-2"
                                    >
                                        Confirm Password
                                    </label>

                                    <div className="relative">

                                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                                            <FaLock className="text-gray-400 text-sm" />
                                        </div>

                                        <input
                                            id="confirmPassword"
                                            type={
                                                showConfirmPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            name="confirmPassword"
                                            required
                                            autoComplete="new-password"
                                            value={
                                                formData.confirmPassword
                                            }
                                            onChange={handleChange}
                                            placeholder="Re-enter your password"
                                            className="w-full h-12 pl-11 pr-14 bg-gray-50 border border-gray-200 text-sm sm:text-base text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-200 focus:bg-white focus:border-[#498520] focus:ring-2 focus:ring-[#498520]/10 hover:border-gray-300"
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowConfirmPassword(
                                                    !showConfirmPassword
                                                )
                                            }
                                            className="absolute right-3 top-1/2 -translate-y-1/2 w-8 h-8 flex items-center justify-center text-gray-400 hover:text-[#498520] transition"
                                            aria-label={
                                                showConfirmPassword
                                                    ? "Hide password"
                                                    : "Show password"
                                            }
                                        >
                                            {showConfirmPassword ? (
                                                <FaEyeSlash className="text-sm" />
                                            ) : (
                                                <FaEye className="text-sm" />
                                            )}
                                        </button>

                                    </div>

                                </div>

                                {/* ================================================= */}
                                {/* SIGNUP BUTTON */}
                                {/* ================================================= */}

                                <button
                                    type="submit"
                                    disabled={loading}
                                    className="group w-full h-12 sm:h-[52px] mt-2 bg-[#498520] hover:bg-[#3d701b] active:bg-[#315d16] disabled:bg-gray-400 disabled:cursor-not-allowed text-white font-semibold text-sm sm:text-base transition-all duration-200 shadow-md shadow-[#498520]/20 hover:shadow-lg hover:shadow-[#498520]/25 flex items-center justify-center gap-2"
                                >

                                    {loading ? (
                                        <>
                                            <svg
                                                className="animate-spin h-5 w-5"
                                                xmlns="http://www.w3.org/2000/svg"
                                                fill="none"
                                                viewBox="0 0 24 24"
                                            >
                                                <circle
                                                    className="opacity-25"
                                                    cx="12"
                                                    cy="12"
                                                    r="10"
                                                    stroke="currentColor"
                                                    strokeWidth="4"
                                                />

                                                <path
                                                    className="opacity-75"
                                                    fill="currentColor"
                                                    d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                                                />
                                            </svg>

                                            <span>
                                                Creating Account...
                                            </span>
                                        </>
                                    ) : (
                                        <>
                                            <span>
                                                Create Account
                                            </span>

                                            <FaArrowRight className="text-sm transition-transform duration-200 group-hover:translate-x-1" />
                                        </>
                                    )}

                                </button>

                            </form>

                            {/* ================================================= */}
                            {/* DIVIDER */}
                            {/* ================================================= */}

                            <div className="relative my-6">

                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-gray-200"></div>
                                </div>

                                <div className="relative flex justify-center">
                                    <span className="bg-white px-4 text-xs text-gray-400">
                                        Already registered?
                                    </span>
                                </div>

                            </div>

                            {/* ================================================= */}
                            {/* LOGIN BUTTON */}
                            {/* ================================================= */}

                          <Link
    to="/login"
    className="inline-flex items-center justify-center w-full h-11 sm:h-12 border border-gray-200 hover:border-[#498520] hover:bg-[#498520]/5 text-gray-700 hover:text-[#498520] font-semibold text-sm transition-all duration-200"
>
    Log in to your account
</Link>

                            {/* Footer */}

                            <p className="text-center text-xs text-gray-400 mt-6 leading-5">
                                By creating an account, you agree to our
                                terms and privacy policy.
                            </p>

                        </div>
                    </div>
                </div>

                {/* Copyright */}

                <p className="text-center text-xs text-gray-400 mt-5 px-4">
                    © {new Date().getFullYear()} All rights reserved.
                </p>

            </div>
        </div>
    );
};

export default Signup;