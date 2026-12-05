
import { useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

import {
    Mail,
    MapPin,
    Phone,
    Clock,
    MessageCircle,
    ArrowRight,
} from "lucide-react";

const API_BASE =
    typeof window !== "undefined" && window.location.hostname === "localhost"
        ? "https://koly-server-umber.vercel.app"
        : (import.meta.env.VITE_API_URL || "https://koly-server-umber.vercel.app");

const ContactFrom = () => {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });

    const [submitting, setSubmitting] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
            await Swal.fire({
                icon: "warning",
                title: "Fields Required",
                text: "Please enter your name, email, and message.",
                confirmButtonColor: "#2563EB",
            });
            return;
        }

        try {
            setSubmitting(true);

            const response = await axios.post(
                `${API_BASE}/contact-us`,
                formData
            );

            if (response.data.success) {
                await Swal.fire({
                    icon: "success",
                    title: "Message Sent!",
                    text: response.data.message || "Your message has been sent to our team.",
                    confirmButtonColor: "#2563EB",
                });

                setFormData((prev) => ({
                    ...prev,
                    subject: "",
                    message: "",
                }));
            }
        } catch (error) {
            console.error("Contact form error:", error);

            await Swal.fire({
                icon: "error",
                title: "Could not send message",
                text:
                    error.response?.data?.message ||
                    "Something went wrong. Please try again later.",
                confirmButtonColor: "#2563EB",
            });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="w-full overflow-hidden bg-white">
            <section className="w-full bg-white">

                {/* ================= CONTAINER ================= */}

                <div className="mx-auto w-full max-w-7xl px-3 pb-7 pt-0 sm:px-4 sm:pb-9 sm:pt-0 md:px-6 md:pb-10 md:pt-0 lg:px-0 lg:pb-12 lg:pt-0">

                    {/* ================= HEADER ================= */}

                    <div className="mb-7 w-full max-w-2xl sm:mb-9">

                        <div
    className="mb-2.5 flex w-fit items-center gap-2.5  bg-[#2563EB] px-3 py-2 sm:mb-3 sm:gap-3"
>
    <span
        className="text-[10px] font-bold uppercase tracking-[0.18em] text-white sm:text-[11px]"
    >
        Contact Us
    </span>
</div>

                        <h2
                            className="text-xl font-bold leading-tight tracking-tight text-gray-900 sm:text-2xl md:text-3xl lg:text-4xl"
                        >
                            We’re Here to Help Your Business
                        </h2>


                        <p
                            className="mt-2.5 text-xs leading-5 text-gray-500 sm:text-sm md:text-base"
                        >
                            Contact Front Line BD for garment accessories product information, manufacturing requirements, supply inquiries, or business partnership discussions.
                        </p>

                    </div>


                    {/* ================= MAIN GRID ================= */}

                    <div className="grid w-full grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-5 lg:gap-7 xl:gap-8">


                        {/* ================= CONTACT INFORMATION ================= */}

                        <div className="relative min-w-0 overflow-hidden bg-[#2563EB] p-5 text-white shadow-[0_15px_45px_rgba(37,99,235,0.16)] sm:p-7 md:p-8 lg:col-span-2">

                            {/* Decorative Shapes */}

                            <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full border-[24px] border-white/5 sm:-right-20 sm:-top-20 sm:h-52 sm:w-52 sm:border-[30px]" />

                            <div className="absolute -bottom-20 -left-16 h-44 w-44 rounded-full border-[28px] border-white/5 sm:-bottom-24 sm:-left-20 sm:h-56 sm:w-56 sm:border-[35px]" />

                            <div className="absolute right-6 top-1/2 h-16 w-16 rounded-full bg-white/[0.04] sm:right-10 sm:h-20 sm:w-20" />


                            <div className="relative z-10">

                                {/* Badge */}

                                <span
                                    className="inline-flex items-center border border-white/15 bg-white/10 px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm sm:px-3 sm:text-[10px]"
                                >
                                    Get In Touch
                                </span>


                                {/* Heading */}

                                <h3
                                    className="mt-4 max-w-md text-2xl font-bold leading-tight sm:mt-5 sm:text-3xl"
                                >
                                    We'd Love to Hear From You
                                </h3>


                                <p
                                    className="mt-3 max-w-md text-sm leading-6 text-white/75"
                                >
                                    We manufacture and supply garment accessories for apparel businesses. Share your product or supply requirements and our team will respond.
                                </p>


                                {/* ================= CONTACT ITEMS ================= */}

                                <div className="mt-7 space-y-5 sm:mt-9 sm:space-y-6">

                                    {/* PHONE */}

                                    <div className="group flex min-w-0 items-start gap-3 sm:gap-4">

                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/10 bg-white/10 transition duration-200 group-hover:bg-white/20 sm:h-11 sm:w-11">
                                            <Phone
                                                size={17}
                                                strokeWidth={1.8}
                                            />
                                        </div>

                                        <div className="min-w-0 flex-1">

                                            <p className="text-[10px] uppercase tracking-wider text-white/55 sm:text-[11px]">
                                                Phone
                                            </p>

                                            <a
                                                href="tel:+8801830226281"
                                                className="mt-1 block break-words text-xs font-semibold text-white transition-opacity hover:opacity-75 sm:text-sm"
                                            >
                                                +8801830226281
                                            </a>
                                            <a
                                                href="tel:+8801815814145"
                                                className="mt-1 block break-words text-xs font-semibold text-white transition-opacity hover:opacity-75 sm:text-sm"
                                            >
                                                +8801815814145
                                            </a>

                                        </div>

                                    </div>


                                    {/* EMAIL */}

                                    <div className="group flex min-w-0 items-start gap-3 sm:gap-4">

                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/10 bg-white/10 transition duration-200 group-hover:bg-white/20 sm:h-11 sm:w-11">
                                            <Mail
                                                size={17}
                                                strokeWidth={1.8}
                                            />
                                        </div>

                                        <div className="min-w-0 flex-1">

                                            <p className="text-[10px] uppercase tracking-wider text-white/55 sm:text-[11px]">
                                                Email
                                            </p>

                                            <a
                                                href="mailto:info@frontlinebd.net"
                                                className="mt-1 block break-all text-xs font-semibold text-white transition-opacity hover:opacity-75 sm:text-sm"
                                            >
                                                info@frontlinebd.net
                                            </a>

                                        </div>

                                    </div>


                                    {/* ADDRESS */}

                                    <div className="group flex min-w-0 items-start gap-3 sm:gap-4">

                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/10 bg-white/10 transition duration-200 group-hover:bg-white/20 sm:h-11 sm:w-11">
                                            <MapPin
                                                size={17}
                                                strokeWidth={1.8}
                                            />
                                        </div>

                                        <div className="min-w-0 flex-1">

                                            <p className="text-[10px] uppercase tracking-wider text-white/55 sm:text-[11px]">
                                                Address
                                            </p>

                                            <p
                                                className="mt-1 break-words text-xs font-semibold leading-5 text-white sm:text-sm"
                                            >
                                                124, Sk. Mujib Road, (1st Floor)
                                                <br />
                                                Agrabad, Chittagong
                                                <br />
                                                Bangladesh
                                            </p>

                                        </div>

                                    </div>

                                </div>


                                    {/* OPENING HOURS */}

                                    <div className="group flex min-w-0 items-start gap-3 sm:gap-4">

                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center border border-white/10 bg-white/10 transition duration-200 group-hover:bg-white/20 sm:h-11 sm:w-11">
                                            <Clock size={17} strokeWidth={1.8} />
                                        </div>

                                        <div className="min-w-0 flex-1">
                                            <p className="text-[10px] uppercase tracking-wider text-white/55 sm:text-[11px]">
                                                Opening Hours
                                            </p>
                                            <p className="mt-1 text-xs font-semibold leading-5 text-white sm:text-sm">
                                                Sat–Thu, 9:00 am–5:00 pm
                                            </p>
                                        </div>

                                    </div>


                                {/* ================= SUPPORT BOX ================= */}

                                <div className="mt-7 border border-white/10 bg-white/10 p-3.5 backdrop-blur-sm sm:mt-10 sm:p-4">

                                    <div className="flex min-w-0 items-start gap-3">

                                        <div className="flex h-8 w-8 shrink-0 items-center justify-center bg-white/10 sm:h-9 sm:w-9">
                                            <MessageCircle
                                                size={16}
                                                strokeWidth={1.8}
                                            />
                                        </div>

                                        <div className="min-w-0 flex-1">

                                            <p className="text-[11px] font-semibold text-white sm:text-xs">
                                                Need quick assistance?
                                            </p>

                                            <p className="mt-1 text-[10px] leading-5 text-white/65 sm:text-[11px]">
                                                Our team can assist with garment accessories and supply inquiries.
                                            </p>

                                        </div>

                                    </div>

                                </div>

                            </div>

                        </div>


                        {/* ================= CONTACT FORM ================= */}

                        <div
                            id="contact-form"
                            className="min-w-0 scroll-mt-24 border border-gray-100 bg-white p-4 shadow-[0_10px_40px_rgba(0,0,0,0.04)] sm:p-6 md:p-7 lg:col-span-3 lg:p-8"
                        >

                            {/* FORM HEADER */}

                            <div className="mb-6 sm:mb-7">

                                <span
                                    className="text-[9px] font-bold uppercase tracking-[0.17em] text-[#2563EB] sm:text-[10px]"
                                >
                                    Send a Message
                                </span>


                                <h3
                                    className="mt-1.5 text-xl font-bold leading-tight text-gray-900 sm:mt-2 sm:text-2xl md:text-3xl"
                                >
                                    Let’s Discuss Your Requirements
                                </h3>


                                <p className="mt-2 max-w-xl text-xs leading-5 text-gray-500 sm:text-sm sm:leading-6">
                                    Include the product category and details of your business request so our team can direct your inquiry.
                                </p>

                            </div>


                            {/* FORM */}

                            <form onSubmit={handleSubmit} className="w-full space-y-4 sm:space-y-5">

                                {/* NAME + EMAIL */}

                                <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">

                                    <div className="min-w-0">

                                        <label className="mb-1.5 block text-[11px] font-semibold text-gray-700 sm:mb-2 sm:text-xs">
                                            Your Name *
                                        </label>

                                        <input
                                            required
                                            type="text"
                                            name="name"
                                            value={formData.name}
                                            onChange={handleChange}
                                            placeholder="Enter your name"
                                            className="h-11 w-full min-w-0 border border-gray-200 bg-gray-50 px-3.5 text-xs text-gray-800 outline-none transition duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-[#2563EB] focus:bg-white focus:ring-4 focus:ring-[#2563EB]/10 sm:h-12 sm:px-4 sm:text-sm"
                                        />

                                    </div>


                                    <div className="min-w-0">

                                        <label className="mb-1.5 block text-[11px] font-semibold text-gray-700 sm:mb-2 sm:text-xs">
                                            Email Address *
                                        </label>

                                        <input
                                            required
                                            type="email"
                                            name="email"
                                            value={formData.email}
                                            onChange={handleChange}
                                            placeholder="Enter your email"
                                            className="h-11 w-full min-w-0 border border-gray-200 bg-gray-50 px-3.5 text-xs text-gray-800 outline-none transition duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-[#2563EB] focus:bg-white focus:ring-4 focus:ring-[#2563EB]/10 sm:h-12 sm:px-4 sm:text-sm"
                                        />

                                    </div>

                                </div>


                                {/* PHONE + SUBJECT */}

                                <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">

                                    <div className="min-w-0">

                                        <label className="mb-1.5 block text-[11px] font-semibold text-gray-700 sm:mb-2 sm:text-xs">
                                            Phone Number
                                        </label>

                                        <input
                                            type="tel"
                                            name="phone"
                                            value={formData.phone}
                                            onChange={handleChange}
                                            placeholder="Enter phone number"
                                            className="h-11 w-full min-w-0 border border-gray-200 bg-gray-50 px-3.5 text-xs text-gray-800 outline-none transition duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-[#2563EB] focus:bg-white focus:ring-4 focus:ring-[#2563EB]/10 sm:h-12 sm:px-4 sm:text-sm"
                                        />

                                    </div>


                                    <div className="min-w-0">

                                        <label className="mb-1.5 block text-[11px] font-semibold text-gray-700 sm:mb-2 sm:text-xs">
                                            Subject
                                        </label>

                                        <input
                                            type="text"
                                            name="subject"
                                            value={formData.subject}
                                            onChange={handleChange}
                                            placeholder="Product or supply inquiry"
                                            className="h-11 w-full min-w-0 border border-gray-200 bg-gray-50 px-3.5 text-xs text-gray-800 outline-none transition duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-[#2563EB] focus:bg-white focus:ring-4 focus:ring-[#2563EB]/10 sm:h-12 sm:px-4 sm:text-sm"
                                        />

                                    </div>

                                </div>


                                {/* MESSAGE */}

                                <div className="w-full">

                                    <div className="mb-1.5 flex items-center justify-between sm:mb-2">

                                        <label className="block text-[11px] font-semibold text-gray-700 sm:text-xs">
                                            Your Message *
                                        </label>

                                        <span className="hidden text-[10px] text-gray-400 sm:block">
                                            We usually reply within 24 hours
                                        </span>

                                    </div>

                                    <textarea
                                        required
                                        name="message"
                                        value={formData.message}
                                        onChange={handleChange}
                                        rows={5}
                                        placeholder="Write your message here..."
                                        className="min-h-[130px] w-full resize-y border border-gray-200 bg-gray-50 px-3.5 py-3 text-xs leading-5 text-gray-800 outline-none transition duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-[#2563EB] focus:bg-white focus:ring-4 focus:ring-[#2563EB]/10 sm:min-h-[145px] sm:px-4 sm:py-3.5 sm:text-sm sm:leading-6"
                                    />

                                </div>


                                {/* SUBMIT */}

                                <button
                                    disabled={submitting}
                                    type="submit"
                                    className="group flex h-11 w-full items-center justify-center gap-2 bg-[#2563EB] px-4 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#1D4ED8] hover:shadow-md active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:h-12 sm:text-sm"
                                >
                                    <span>
                                        {submitting ? "Sending..." : "Send Message"}
                                    </span>

                                    {!submitting && (
                                        <ArrowRight
                                            size={16}
                                            strokeWidth={2}
                                            className="transition-transform duration-200 group-hover:translate-x-1"
                                        />
                                    )}
                                </button>

                            </form>

                        </div>

                    </div>

                </div>

            </section>
        </div>
    );
};

export default ContactFrom;

