import { Link } from "react-router-dom";
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Swal from 'sweetalert2';
import {
    FaEnvelope,
    FaLock,
    FaArrowRight,
    FaKey,
    FaTimes,
    FaArrowLeft,
} from 'react-icons/fa';
import useUser from '../Hooks/useUser';
import logo from '../../src/assets/Logo/logo.png';

const Login = () => {
    const navigate = useNavigate();
    const { setUser } = useUser();

    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });

    const [isLoading, setIsLoading] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    // Forgot Password Modal States
    const [showForgotModal, setShowForgotModal] = useState(false);
    const [forgotStep, setForgotStep] = useState(1); // 1: email, 2: OTP, 3: new password
    const [forgotEmail, setForgotEmail] = useState('');
    const [forgotOtp, setForgotOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [forgotLoading, setForgotLoading] = useState(false);
    const [showForgotNewPassword, setShowForgotNewPassword] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (isLoading) return;

        // Empty field check
        if (!formData.email.trim() && !formData.password.trim()) {
            await Swal.fire({
                icon: 'warning',
                title: 'Missing Information',
                text: 'Please enter both your email address and password.',
                confirmButtonColor: '#2563EB',
                confirmButtonText: 'OK',
            });
            return;
        }

        if (!formData.email.trim()) {
            await Swal.fire({
                icon: 'warning',
                title: 'Missing Email',
                text: 'Please enter your email address.',
                confirmButtonColor: '#2563EB',
                confirmButtonText: 'OK',
            });
            return;
        }

        if (!formData.password.trim()) {
            await Swal.fire({
                icon: 'warning',
                title: 'Missing Password',
                text: 'Please enter your password.',
                confirmButtonColor: '#2563EB',
                confirmButtonText: 'OK',
            });
            return;
        }

        setIsLoading(true);

        try {
            const response = await fetch(
                'https://koly-server-umber.vercel.app/login',
                {
                    method: 'POST',
                    headers: {
                        'Content-Type': 'application/json',
                    },
                    credentials: 'include',
                    body: JSON.stringify(formData),
                }
            );

            // Safely read response
            const contentType =
                response.headers.get('content-type') || '';

            let data = {};

            if (contentType.includes('application/json')) {
                data = await response.json();
            } else {
                const text = await response.text();

                data = {
                    message: text || 'Unexpected server response.',
                };
            }

            // Login failed
            if (!response.ok) {
                await Swal.fire({
                    icon: 'error',
                    title: 'Login Failed',
                    text:
                        data.message ||
                        'Incorrect email or password. Please try again.',
                    confirmButtonColor: '#2563EB',
                    confirmButtonText: 'Try Again',
                });

                return;
            }

            // Successful login
            if (data.token) {
                localStorage.setItem("access-token", data.token);
                localStorage.setItem("token", data.token);
            }
            setUser(data.user);

            await Swal.fire({
                icon: 'success',
                title: 'Login Successful',
                text: 'Welcome back! Redirecting...',
                confirmButtonColor: '#2563EB',
                confirmButtonText: 'Continue',
                timer: 1500,
                timerProgressBar: true,
            });

            const from = location.state?.from || "/";
            if (data.user?.role?.toLowerCase() === "admin") {
                navigate('/Control_Panel/0398736');
            } else {
                navigate(from);
            }

        } catch (error) {
            console.error('Login Error:', error);

            await Swal.fire({
                icon: 'error',
                title: 'Connection Error',
                text:
                    'Unable to connect to the server. Please make sure the server is running.',
                confirmButtonColor: '#2563EB',
                confirmButtonText: 'OK',
            });

        } finally {
            setIsLoading(false);
        }
    };

    // =====================================================
    // FORGOT PASSWORD MODAL HANDLERS
    // =====================================================

    const handleSendOtp = async (e) => {
        if (e) e.preventDefault();
        if (!forgotEmail.trim()) {
            await Swal.fire({
                icon: 'warning',
                title: 'Email Required',
                text: 'Please enter your registered email address.',
                confirmButtonColor: '#2563EB',
            });
            return;
        }

        setForgotLoading(true);
        try {
            const res = await fetch('https://koly-server-umber.vercel.app/forgot-password/send-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: forgotEmail.trim() }),
            });
            const data = await res.json();

            if (!res.ok) {
                await Swal.fire({
                    icon: 'error',
                    title: 'Email Check Failed',
                    text: data.message || 'Email address not found.',
                    confirmButtonColor: '#2563EB',
                });
                return;
            }

            await Swal.fire({
                icon: 'success',
                title: 'OTP Sent!',
                text: 'A 6-digit OTP has been sent to your email address.',
                confirmButtonColor: '#2563EB',
                timer: 2000,
                showConfirmButton: false,
            });
            setForgotStep(2);
        } catch (err) {
            console.error('Send OTP Error:', err);
            await Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Failed to send OTP. Please check server connection.',
                confirmButtonColor: '#2563EB',
            });
        } finally {
            setForgotLoading(false);
        }
    };

    const handleVerifyOtp = async (e) => {
        if (e) e.preventDefault();
        if (!forgotOtp.trim()) {
            await Swal.fire({
                icon: 'warning',
                title: 'OTP Required',
                text: 'Please enter the 6-digit OTP sent to your email.',
                confirmButtonColor: '#2563EB',
            });
            return;
        }

        setForgotLoading(true);
        try {
            const res = await fetch('https://koly-server-umber.vercel.app/forgot-password/verify-otp', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ email: forgotEmail.trim(), otp: forgotOtp.trim() }),
            });
            const data = await res.json();

            if (!res.ok) {
                await Swal.fire({
                    icon: 'error',
                    title: 'Verification Failed',
                    text: data.message || 'Invalid OTP.',
                    confirmButtonColor: '#2563EB',
                });
                return;
            }

            setForgotStep(3);
        } catch (err) {
            console.error('Verify OTP Error:', err);
            await Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Failed to verify OTP. Please try again.',
                confirmButtonColor: '#2563EB',
            });
        } finally {
            setForgotLoading(false);
        }
    };

    const handleResetPassword = async (e) => {
        if (e) e.preventDefault();
        if (!newPassword || newPassword.length < 6) {
            await Swal.fire({
                icon: 'warning',
                title: 'Invalid Password',
                text: 'New password must be at least 6 characters long.',
                confirmButtonColor: '#2563EB',
            });
            return;
        }
        if (newPassword !== confirmPassword) {
            await Swal.fire({
                icon: 'warning',
                title: 'Password Mismatch',
                text: 'New password and confirm password do not match.',
                confirmButtonColor: '#2563EB',
            });
            return;
        }

        setForgotLoading(true);
        try {
            const res = await fetch('https://koly-server-umber.vercel.app/forgot-password/reset-password', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    email: forgotEmail.trim(),
                    otp: forgotOtp.trim(),
                    newPassword: newPassword,
                }),
            });
            const data = await res.json();

            if (!res.ok) {
                await Swal.fire({
                    icon: 'error',
                    title: 'Reset Failed',
                    text: data.message || 'Failed to reset password.',
                    confirmButtonColor: '#2563EB',
                });
                return;
            }

            await Swal.fire({
                icon: 'success',
                title: 'Password Reset Successful!',
                text: 'Your password has been reset successfully. You can now log in.',
                confirmButtonColor: '#2563EB',
            });

            setFormData((prev) => ({ ...prev, email: forgotEmail }));
            resetForgotModal();
        } catch (err) {
            console.error('Reset Password Error:', err);
            await Swal.fire({
                icon: 'error',
                title: 'Error',
                text: 'Failed to reset password. Please try again.',
                confirmButtonColor: '#2563EB',
            });
        } finally {
            setForgotLoading(false);
        }
    };

    const resetForgotModal = () => {
        setShowForgotModal(false);
        setForgotStep(1);
        setForgotEmail('');
        setForgotOtp('');
        setNewPassword('');
        setConfirmPassword('');
        setForgotLoading(false);
    };

    return (
        <div className="min-h-screen bg-gradient-to-br from-[#EFF6FF] via-white to-[#DBEAFE] flex items-center justify-center px-4 py-8 sm:px-6 lg:px-8">

            <div className="w-full max-w-5xl">

                <div className="bg-white shadow-[0_20px_60px_rgba(37,99,235,0.12)] overflow-hidden border border-gray-100">

                    <div className="grid grid-cols-1 lg:grid-cols-2">

                        {/* ================================================= */}
                        {/* LEFT SIDE - DESKTOP */}
                        {/* ================================================= */}

                        <div className="hidden lg:flex relative bg-[#2563EB] min-h-[620px] items-center justify-center overflow-hidden">

                            {/* Decorative Shapes */}
                            <div className="absolute -top-24 -left-24 w-72 h-72 bg-white/10"></div>

                            <div className="absolute -bottom-28 -right-28 w-96 h-96 bg-white/10"></div>

                            <div className="absolute top-1/2 -right-20 w-40 h-40 bg-white/5"></div>

                            <div className="relative z-10 text-white px-12 xl:px-16 w-full">

                                <h2 className="text-4xl xl:text-5xl font-bold leading-tight">
                                    Welcome
                                    <br />
                                    <span className="text-white/90">
                                        back!
                                    </span>
                                </h2>

                                <p className="mt-6 text-white/80 text-base xl:text-lg leading-7 max-w-md">
                                    Sign in to your account and continue
                                    where you left off. Your account and
                                    information are securely protected.
                                </p>

                                {/* Features */}
                                <div className="mt-10 space-y-4">

                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 bg-white/15 flex items-center justify-center">
                                            <span className="text-sm">
                                                ✓
                                            </span>
                                        </div>

                                        <span className="text-white/90">
                                            Secure account access
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 bg-white/15 flex items-center justify-center">
                                            <span className="text-sm">
                                                ✓
                                            </span>
                                        </div>

                                        <span className="text-white/90">
                                            Fast and simple login
                                        </span>
                                    </div>

                                    <div className="flex items-center gap-3">
                                        <div className="w-9 h-9 bg-white/15 flex items-center justify-center">
                                            <span className="text-sm">
                                                ✓
                                            </span>
                                        </div>

                                        <span className="text-white/90">
                                            Access your account anytime
                                        </span>
                                    </div>

                                </div>
                            </div>
                        </div>

                        {/* ================================================= */}
                        {/* RIGHT SIDE - LOGIN */}
                        {/* ================================================= */}

                        <div className="px-5 py-8 sm:px-10 sm:py-10 md:px-14 lg:px-12 xl:px-16 lg:py-14">

                            {/* Mobile / Tablet Logo */}
                            <div className="flex lg:hidden justify-center mb-8">
                                <img
                                    src={logo}
                                    alt="Logo"
                                    className="w-auto h-12 sm:h-14 max-w-[190px] object-contain"
                                />
                            </div>

                            {/* Heading */}
                            <div className="text-center lg:text-left mb-8">

                                <h1 className="text-2xl sm:text-3xl font-bold text-gray-900">
                                    Log in to your account
                                </h1>

                                <p className="mt-2.5 text-sm sm:text-base text-gray-500">
                                    Enter your details to continue
                                </p>

                            </div>

                            {/* Login Form */}
                            <form
                                onSubmit={handleSubmit}
                                className="space-y-5"
                            >

                                {/* Email */}
                                <div>

                                    <label
                                        htmlFor="email"
                                        className="block text-sm font-semibold text-gray-700 mb-2"
                                    >
                                        Email address
                                    </label>

                                    <div className="relative">

                                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                                            <FaEnvelope className="text-gray-400 text-sm" />
                                        </div>

                                        <input
                                            id="email"
                                            name="email"
                                            type="email"
                                            required
                                            autoComplete="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="you@example.com"
                                            className="w-full h-12 sm:h-[52px] pl-11 pr-4 bg-gray-50 border border-gray-200 text-sm sm:text-base text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-200 focus:bg-white focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 hover:border-gray-300"
                                        />

                                    </div>
                                </div>

                                {/* Password */}
                                <div>

                                    <div className="flex items-center justify-between mb-2">

                                        <label
                                            htmlFor="password"
                                            className="block text-sm font-semibold text-gray-700"
                                        >
                                            Password
                                        </label>

                                        <button
                                            type="button"
                                            onClick={() => {
                                                setForgotEmail(formData.email || '');
                                                setForgotStep(1);
                                                setShowForgotModal(true);
                                            }}
                                            className="text-xs sm:text-sm font-medium text-[#2563EB] hover:text-[#1D4ED8] hover:underline transition cursor-pointer"
                                        >
                                            Forgot password?
                                        </button>

                                    </div>

                                    <div className="relative">

                                        <div className="absolute inset-y-0 left-0 flex items-center pl-4 pointer-events-none">
                                            <FaLock className="text-gray-400 text-sm" />
                                        </div>

                                        <input
                                            id="password"
                                            name="password"
                                            type={
                                                showPassword
                                                    ? 'text'
                                                    : 'password'
                                            }
                                            required
                                            autoComplete="current-password"
                                            value={formData.password}
                                            onChange={handleChange}
                                            placeholder="Enter your password"
                                            className="w-full h-12 sm:h-[52px] pl-11 pr-16 bg-gray-50 border border-gray-200 text-sm sm:text-base text-gray-900 placeholder:text-gray-400 outline-none transition-all duration-200 focus:bg-white focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10 hover:border-gray-300"
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                setShowPassword(
                                                    !showPassword
                                                )
                                            }
                                            className="absolute right-3 top-1/2 -translate-y-1/2 px-2 py-1 text-xs font-medium text-gray-500 hover:text-[#2563EB] transition"
                                        >
                                            {showPassword
                                                ? 'Hide'
                                                : 'Show'}
                                        </button>

                                    </div>
                                </div>

                                {/* Remember Me */}
                                <div className="flex items-center gap-2">

                                    <input
                                        id="remember"
                                        type="checkbox"
                                        className="w-4 h-4 accent-[#2563EB] border-gray-300 cursor-pointer"
                                    />

                                    <label
                                        htmlFor="remember"
                                        className="text-sm text-gray-500 cursor-pointer select-none"
                                    >
                                        Remember me
                                    </label>

                                </div>

                                {/* Login Button */}
                                <button
                                    type="submit"
                                    disabled={isLoading}
                                    className="group w-full h-12 sm:h-[52px] bg-[#2563EB] hover:bg-[#1D4ED8] active:bg-[#1E40AF] disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold transition-all duration-200 shadow-md shadow-[#2563EB]/20 hover:shadow-lg hover:shadow-[#2563EB]/25 flex items-center justify-center gap-2"
                                >

                                    {isLoading ? (
                                        <>
                                            <svg
                                                className="animate-spin h-5 w-5 text-white"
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
                                                Signing in...
                                            </span>
                                        </>
                                    ) : (
                                        <>
                                            <span>
                                                Log in
                                            </span>

                                            <FaArrowRight className="text-sm transition-transform duration-200 group-hover:translate-x-1" />
                                        </>
                                    )}

                                </button>

                            </form>

                            {/* Divider */}
                            <div className="relative my-7">

                                <div className="absolute inset-0 flex items-center">
                                    <div className="w-full border-t border-gray-200"></div>
                                </div>

                                <div className="relative flex justify-center">
                                    <span className="bg-white px-4 text-xs text-gray-400">
                                        New here?
                                    </span>
                                </div>

                            </div>

                            {/* Signup */}
                            <div className="text-center">

                                <Link
                                    to="/signup"
                                    className="inline-flex items-center justify-center w-full h-11 sm:h-12 border border-gray-200 hover:border-[#2563EB] hover:bg-[#2563EB]/5 text-gray-700 hover:text-[#2563EB] font-semibold text-sm transition-all duration-200"
                                >
                                    Create a new account
                                </Link>
                            </div>

                            {/* Footer */}
                            <p className="text-center text-xs text-gray-400 mt-7 leading-5">
                                By continuing, you agree to our terms and
                                privacy policy.
                            </p>

                        </div>
                    </div>
                </div>

            </div>

            {/* ===================================================== */}
            {/* FORGOT PASSWORD MODAL */}
            {/* ===================================================== */}
            {showForgotModal && (
                <div className="fixed inset-0 z-[9990] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fadeIn">

                    <div className="relative w-full max-w-md bg-white shadow-2xl overflow-hidden border border-gray-200">

                        {/* Header */}
                        <div className="bg-[#2563EB] px-5 sm:px-6 py-4 text-white flex items-center justify-between">

                            <div className="flex items-center gap-3">

                                {forgotStep > 1 && (
                                    <button
                                        type="button"
                                        onClick={() =>
                                            setForgotStep((prev) => prev - 1)
                                        }
                                        className="w-8 h-8 flex items-center justify-center text-white/90 hover:text-white hover:bg-white/15 transition"
                                        aria-label="Go back"
                                    >
                                        <FaArrowLeft className="text-sm" />
                                    </button>
                                )}

                                <div>
                                    <h3 className="font-bold text-base sm:text-lg">
                                        Reset Password
                                    </h3>

                                    <p className="text-xs text-white/70 mt-0.5">
                                        Secure account recovery
                                    </p>
                                </div>

                            </div>

                            <button
                                type="button"
                                onClick={resetForgotModal}
                                className="w-8 h-8 flex items-center justify-center text-white/80 hover:text-white hover:bg-white/15 transition"
                                aria-label="Close"
                            >
                                <FaTimes className="text-lg" />
                            </button>

                        </div>

                        {/* Step Progress */}
                        <div className="border-b border-gray-200 bg-gray-50 px-5 sm:px-6 py-3">

                            <div className="flex items-center justify-between gap-2 text-[11px] sm:text-xs font-semibold">

                                <div
                                    className={`flex items-center gap-1.5 ${forgotStep === 1
                                            ? 'text-[#2563EB]'
                                            : 'text-gray-400'
                                        }`}
                                >
                                    <span
                                        className={`w-5 h-5 flex items-center justify-center border ${forgotStep === 1
                                                ? 'border-[#2563EB] bg-[#2563EB] text-white'
                                                : 'border-gray-300 text-gray-400'
                                            }`}
                                    >
                                        1
                                    </span>

                                    <span className="hidden xs:inline">
                                        Email
                                    </span>
                                </div>

                                <div className="flex-1 h-px bg-gray-200"></div>

                                <div
                                    className={`flex items-center gap-1.5 ${forgotStep === 2
                                            ? 'text-[#2563EB]'
                                            : 'text-gray-400'
                                        }`}
                                >
                                    <span
                                        className={`w-5 h-5 flex items-center justify-center border ${forgotStep === 2
                                                ? 'border-[#2563EB] bg-[#2563EB] text-white'
                                                : 'border-gray-300 text-gray-400'
                                            }`}
                                    >
                                        2
                                    </span>

                                    <span className="hidden xs:inline">
                                        OTP
                                    </span>
                                </div>

                                <div className="flex-1 h-px bg-gray-200"></div>

                                <div
                                    className={`flex items-center gap-1.5 ${forgotStep === 3
                                            ? 'text-[#2563EB]'
                                            : 'text-gray-400'
                                        }`}
                                >
                                    <span
                                        className={`w-5 h-5 flex items-center justify-center border ${forgotStep === 3
                                                ? 'border-[#2563EB] bg-[#2563EB] text-white'
                                                : 'border-gray-300 text-gray-400'
                                            }`}
                                    >
                                        3
                                    </span>

                                    <span className="hidden xs:inline">
                                        Password
                                    </span>
                                </div>

                            </div>

                        </div>

                        {/* Content */}
                        <div className="p-5 sm:p-6">

                            {/* ============================================ */}
                            {/* STEP 1 - EMAIL */}
                            {/* ============================================ */}

                            {forgotStep === 1 && (
                                <form
                                    onSubmit={handleSendOtp}
                                    className="space-y-5"
                                >

                                    <div>
                                        <h4 className="text-lg font-bold text-gray-900">
                                            Verify your email
                                        </h4>

                                        <p className="mt-1.5 text-sm text-gray-500 leading-6">
                                            Enter your registered email address.
                                            We will send you a 6-digit OTP code.
                                        </p>
                                    </div>

                                    <div>

                                        <label className="block text-xs font-semibold text-gray-700 mb-2">
                                            Email Address
                                        </label>

                                        <div className="relative">

                                            <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                                                <FaEnvelope className="text-gray-400 text-sm" />
                                            </div>

                                            <input
                                                type="email"
                                                required
                                                value={forgotEmail}
                                                onChange={(e) =>
                                                    setForgotEmail(e.target.value)
                                                }
                                                placeholder="Enter your registered email"
                                                className="w-full h-12 pl-10 pr-4 bg-gray-50 border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:bg-white focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10"
                                            />

                                        </div>

                                    </div>

                                    <button
                                        type="submit"
                                        disabled={forgotLoading}
                                        className="w-full h-12 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold text-sm transition flex items-center justify-center gap-2 shadow-sm"
                                    >

                                        {forgotLoading ? (
                                            <>
                                                <svg
                                                    className="animate-spin h-4 w-4"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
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
                                                    Checking & Sending OTP...
                                                </span>
                                            </>
                                        ) : (
                                            <>
                                                <span>
                                                    Send OTP Code
                                                </span>

                                                <FaArrowRight className="text-xs" />
                                            </>
                                        )}

                                    </button>

                                </form>
                            )}

                            {/* ============================================ */}
                            {/* STEP 2 - OTP */}
                            {/* ============================================ */}

                            {forgotStep === 2 && (
                                <form
                                    onSubmit={handleVerifyOtp}
                                    className="space-y-5"
                                >

                                    <div>
                                        <h4 className="text-lg font-bold text-gray-900">
                                            Verify OTP
                                        </h4>

                                        <p className="mt-1.5 text-sm text-gray-500 leading-6">
                                            A 6-digit OTP has been sent to
                                            <strong className="text-gray-900">
                                                {' '}{forgotEmail}
                                            </strong>
                                            . Enter the code below.
                                        </p>
                                    </div>

                                    <div>

                                        <label className="block text-xs font-semibold text-gray-700 mb-2">
                                            6-Digit OTP Code
                                        </label>

                                        <div className="relative">

                                            <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                                                <FaKey className="text-gray-400 text-sm" />
                                            </div>

                                            <input
                                                type="text"
                                                inputMode="numeric"
                                                required
                                                maxLength={6}
                                                value={forgotOtp}
                                                onChange={(e) =>
                                                    setForgotOtp(
                                                        e.target.value.replace(
                                                            /\D/g,
                                                            ''
                                                        )
                                                    )
                                                }
                                                placeholder="123456"
                                                className="w-full h-13 pl-10 pr-4 tracking-[0.35em] font-mono text-center text-xl font-bold bg-gray-50 border border-gray-200 text-gray-900 placeholder:text-gray-400 outline-none transition focus:bg-white focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10"
                                            />

                                        </div>

                                    </div>

                                    <div className="flex items-center justify-between gap-3 text-xs">

                                        <span className="text-gray-400">
                                            Didn't receive the OTP?
                                        </span>

                                        <button
                                            type="button"
                                            onClick={handleSendOtp}
                                            disabled={forgotLoading}
                                            className="font-semibold text-[#2563EB] hover:text-[#1D4ED8] hover:underline disabled:opacity-50"
                                        >
                                            Resend OTP
                                        </button>

                                    </div>

                                    <button
                                        type="submit"
                                        disabled={forgotLoading}
                                        className="w-full h-12 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold text-sm transition flex items-center justify-center gap-2 shadow-sm"
                                    >

                                        {forgotLoading ? (
                                            <>
                                                <svg
                                                    className="animate-spin h-4 w-4"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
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
                                                    Verifying OTP...
                                                </span>
                                            </>
                                        ) : (
                                            <>
                                                <span>
                                                    Verify OTP
                                                </span>

                                                <FaArrowRight className="text-xs" />
                                            </>
                                        )}

                                    </button>

                                </form>
                            )}

                            {/* ============================================ */}
                            {/* STEP 3 - NEW PASSWORD */}
                            {/* ============================================ */}

                            {forgotStep === 3 && (
                                <form
                                    onSubmit={handleResetPassword}
                                    className="space-y-5"
                                >

                                    <div>
                                        <h4 className="text-lg font-bold text-gray-900">
                                            Create new password
                                        </h4>

                                        <p className="mt-1.5 text-sm text-gray-500 leading-6">
                                            OTP verified successfully. Enter your
                                            new password below.
                                        </p>
                                    </div>

                                    {/* New Password */}
                                    <div>

                                        <label className="block text-xs font-semibold text-gray-700 mb-2">
                                            New Password
                                        </label>

                                        <div className="relative">

                                            <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                                                <FaLock className="text-gray-400 text-sm" />
                                            </div>

                                            <input
                                                type={
                                                    showForgotNewPassword
                                                        ? 'text'
                                                        : 'password'
                                                }
                                                required
                                                minLength={6}
                                                value={newPassword}
                                                onChange={(e) =>
                                                    setNewPassword(e.target.value)
                                                }
                                                placeholder="Minimum 6 characters"
                                                className="w-full h-12 pl-10 pr-14 bg-gray-50 border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:bg-white focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10"
                                            />

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setShowForgotNewPassword(
                                                        !showForgotNewPassword
                                                    )
                                                }
                                                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-gray-500 font-medium hover:text-[#2563EB]"
                                            >
                                                {showForgotNewPassword
                                                    ? 'Hide'
                                                    : 'Show'}
                                            </button>

                                        </div>

                                    </div>

                                    {/* Confirm Password */}
                                    <div>

                                        <label className="block text-xs font-semibold text-gray-700 mb-2">
                                            Confirm New Password
                                        </label>

                                        <div className="relative">

                                            <div className="absolute inset-y-0 left-0 flex items-center pl-3.5 pointer-events-none">
                                                <FaLock className="text-gray-400 text-sm" />
                                            </div>

                                            <input
                                                type={
                                                    showForgotNewPassword
                                                        ? 'text'
                                                        : 'password'
                                                }
                                                required
                                                minLength={6}
                                                value={confirmPassword}
                                                onChange={(e) =>
                                                    setConfirmPassword(
                                                        e.target.value
                                                    )
                                                }
                                                placeholder="Re-enter new password"
                                                className="w-full h-12 pl-10 pr-4 bg-gray-50 border border-gray-200 text-sm text-gray-900 placeholder:text-gray-400 outline-none transition focus:bg-white focus:border-[#2563EB] focus:ring-2 focus:ring-[#2563EB]/10"
                                            />

                                        </div>

                                    </div>

                                    <button
                                        type="submit"
                                        disabled={forgotLoading}
                                        className="w-full h-12 bg-[#2563EB] hover:bg-[#1D4ED8] disabled:opacity-70 disabled:cursor-not-allowed text-white font-semibold text-sm transition flex items-center justify-center gap-2 shadow-sm"
                                    >

                                        {forgotLoading ? (
                                            <>
                                                <svg
                                                    className="animate-spin h-4 w-4"
                                                    viewBox="0 0 24 24"
                                                    fill="none"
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
                                                    Resetting Password...
                                                </span>
                                            </>
                                        ) : (
                                            <>
                                                <span>
                                                    Reset Password
                                                </span>

                                                <FaArrowRight className="text-xs" />
                                            </>
                                        )}

                                    </button>

                                </form>
                            )}

                        </div>

                    </div>
                </div>
            )}
        </div>
    );
};

export default Login;

