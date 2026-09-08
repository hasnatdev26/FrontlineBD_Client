
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";
import useUser from "../Hooks/useUser";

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

    // ===================================================
    // NAME VALIDATION
    // ===================================================

    if (!formData.name.trim()) {
      Swal.fire({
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
      Swal.fire({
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
      Swal.fire({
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
      Swal.fire({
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
      Swal.fire({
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
      Swal.fire({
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
      Swal.fire({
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

    if (
      formData.password !==
      formData.confirmPassword
    ) {
      Swal.fire({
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

      const data = await response.json();

      // =================================================
      // API ERROR
      // =================================================

      if (!response.ok) {
        Swal.fire({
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
      });

      setUser(data.user);
      navigate("/");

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

      // =================================================
      // SERVER CONNECTION ERROR
      // =================================================

      Swal.fire({
        icon: "error",
        title: "Server Error",
        text: "Unable to connect to the server.",
        confirmButtonColor: "#498520",
      });

    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4 py-12">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">

        {/* ================================================= */}
        {/* HEADER */}
        {/* ================================================= */}

        <div className="text-center mb-8">

          <h1 className="text-2xl font-bold text-gray-900">
            Create your account
          </h1>

          <p className="text-gray-500 mt-2 text-sm">
            Join Koly Store today
          </p>

        </div>

        {/* ================================================= */}
        {/* FORM */}
        {/* ================================================= */}

        <form
          onSubmit={handleSubmit}
          className="space-y-5"
        >

          {/* ================================================= */}
          {/* NAME */}
          {/* ================================================= */}

          <div>

            <label
              htmlFor="name"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Full Name
            </label>

            <input
              id="name"
              type="text"
              name="name"
              required
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#498520] focus:border-[#498520] outline-none transition"
            />

          </div>

          {/* ================================================= */}
          {/* EMAIL */}
          {/* ================================================= */}

          <div>

            <label
              htmlFor="email"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Email Address
            </label>

            <input
              id="email"
              type="email"
              name="email"
              required
              value={formData.email}
              onChange={handleChange}
              placeholder="you@example.com"
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#498520] focus:border-[#498520] outline-none transition"
            />

          </div>

          {/* ================================================= */}
          {/* PHONE */}
          {/* ================================================= */}

          <div>

            <label
              htmlFor="phone"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Phone Number
            </label>

            <input
              id="phone"
              type="tel"
              name="phone"
              required
              value={formData.phone}
              onChange={handleChange}
              placeholder="+880 1712345678"
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#498520] focus:border-[#498520] outline-none transition"
            />

          </div>

          {/* ================================================= */}
          {/* PASSWORD */}
          {/* ================================================= */}

          <div>

            <label
              htmlFor="password"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Password
            </label>

            <input
              id="password"
              type="password"
              name="password"
              required
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#498520] focus:border-[#498520] outline-none transition"
            />

          </div>

          {/* ================================================= */}
          {/* CONFIRM PASSWORD */}
          {/* ================================================= */}

          <div>

            <label
              htmlFor="confirmPassword"
              className="block text-sm font-medium text-gray-700 mb-1"
            >
              Confirm Password
            </label>

            <input
              id="confirmPassword"
              type="password"
              name="confirmPassword"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="••••••••"
              className="w-full px-4 py-2.5 rounded-lg border border-gray-300 focus:ring-2 focus:ring-[#498520] focus:border-[#498520] outline-none transition"
            />

          </div>

          {/* ================================================= */}
          {/* SIGNUP BUTTON */}
          {/* ================================================= */}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-[#498520] hover:bg-[#3d701b] disabled:bg-gray-400 text-white font-semibold py-3 rounded-lg transition"
          >
            {loading
              ? "Creating Account..."
              : "Sign Up"}
          </button>

        </form>

        {/* ================================================= */}
        {/* LOGIN */}
        {/* ================================================= */}

        <p className="text-center text-sm text-gray-500 mt-6">

          Already have an account?{" "}

          <a
            href="/login"
            className="text-[#498520] font-semibold hover:underline"
          >
            Login
          </a>

        </p>

      </div>

    </div>
  );
};

export default Signup;
