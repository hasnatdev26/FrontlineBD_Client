
import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

import {
    Mail,
    MapPin,
    Phone,
    MessageCircle,
    ArrowRight,
} from "lucide-react";

import useUser from "../../Hooks/useUser";

const ContactFrom = () => {
    const {
        user,
        loading,
    } = useUser();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        phone: "",
        subject: "",
        message: "",
    });

    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        if (user) {
            setFormData((prev) => ({
                ...prev,
                name: prev.name || user?.name || user?.displayName || user?.firstName || "",
                email: prev.email || user?.email || "",
                phone: prev.phone || user?.phone || user?.phoneNumber || user?.mobile || "",
            }));
        }
    }, [user]);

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
                confirmButtonColor: "#498520",
            });
            return;
        }

        try {
            setSubmitting(true);

            const response = await axios.post(
                "http://localhost:5000/contact-us",
                formData
            );

            if (response.data.success) {
                await Swal.fire({
                    icon: "success",
                    title: "Message Sent!",
                    text: response.data.message || "Your message has been sent to our team.",
                    confirmButtonColor: "#498520",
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
                confirmButtonColor: "#498520",
            });
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <div className="w-full overflow-hidden bg-white">
            <section className="w-full bg-white">

                {/* ================= CONTAINER ================= */}

                <div className="mx-auto w-full max-w-7xl px-3 py-7 sm:px-4 sm:py-9 md:px-6 md:py-10 lg:px-0 lg:py-12">

                    {/* ================= HEADER ================= */}

                    <div className="mb-7 w-full max-w-2xl sm:mb-9">

                        <div className="mb-2.5 flex items-center gap-2.5 sm:mb-3 sm:gap-3">

                            <span className="h-px w-7 bg-[#498520] sm:w-8" />

                            <span
                                className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#498520] sm:text-[11px]"
                                style={{
                                    fontFamily: "'Poppins', sans-serif",
                                }}
                            >
                                Contact Us
                            </span>

                        </div>


                        <h2
                            className="text-lg leading-tight tracking-tight text-gray-900 sm:text-xl md:text-2xl lg:text-[30px]"
                            style={{
                                fontFamily: "'Playfair Display', serif",
                                fontWeight: 700,
                            }}
                        >
                            We’re Here to Help
                        </h2>


                        <p
                            className="mt-2.5 text-[10px] leading-5 text-gray-500 sm:text-xs md:text-sm lg:text-[15px]"
                            style={{
                                fontFamily: "'Poppins', sans-serif",
                            }}
                        >
                            Have a question or need help? Get in touch with our
                            team and we’ll be happy to assist you.
                        </p>

                    </div>


                    {/* ================= MAIN GRID ================= */}

                    <div className="grid w-full grid-cols-1 gap-5 sm:gap-6 lg:grid-cols-5 lg:gap-7 xl:gap-8">


                        {/* ================= CONTACT INFORMATION ================= */}

                        <div className="relative min-w-0 overflow-hidden bg-[#498520] p-5 text-white shadow-[0_15px_45px_rgba(73,133,32,0.16)] sm:p-7 md:p-8 lg:col-span-2">

                            {/* Decorative Shapes */}

                            <div className="absolute -right-16 -top-16 h-40 w-40 rounded-full border-[24px] border-white/5 sm:-right-20 sm:-top-20 sm:h-52 sm:w-52 sm:border-[30px]" />

                            <div className="absolute -bottom-20 -left-16 h-44 w-44 rounded-full border-[28px] border-white/5 sm:-bottom-24 sm:-left-20 sm:h-56 sm:w-56 sm:border-[35px]" />

                            <div className="absolute right-6 top-1/2 h-16 w-16 rounded-full bg-white/[0.04] sm:right-10 sm:h-20 sm:w-20" />


                            <div className="relative z-10">

                                {/* Badge */}

                                <span
                                    className="inline-flex items-center border border-white/15 bg-white/10 px-2.5 py-1.5 text-[9px] font-bold uppercase tracking-[0.14em] text-white backdrop-blur-sm sm:px-3 sm:text-[10px]"
                                    style={{
                                        fontFamily: "'Poppins', sans-serif",
                                    }}
                                >
                                    Get In Touch
                                </span>


                                {/* Heading */}

                                <h3
                                    className="mt-4 max-w-md text-[23px] leading-tight sm:mt-5 sm:text-3xl"
                                    style={{
                                        fontFamily: "'Playfair Display', serif",
                                        fontWeight: 700,
                                    }}
                                >
                                    We'd Love to Hear From You
                                </h3>


                                <p
                                    className="mt-3 max-w-md text-xs leading-6 text-white/75 sm:text-sm"
                                    style={{
                                        fontFamily: "'Poppins', sans-serif",
                                    }}
                                >
                                    Whether you have a question about our
                                    products, your order, or anything else,
                                    our team is ready to help.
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
                                                href="tel:+4917621496590"
                                                className="mt-1 block break-words text-xs font-semibold text-white transition-opacity hover:opacity-75 sm:text-sm"
                                            >
                                                +49 176 21496590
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
                                                href="mailto:info@kolystore.com"
                                                className="mt-1 block break-all text-xs font-semibold text-white transition-opacity hover:opacity-75 sm:text-sm"
                                            >
                                                info@kolystore.com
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
                                                style={{
                                                    fontFamily: "'Poppins', sans-serif",
                                                }}
                                            >
                                                Wittener Str. 148
                                                <br />
                                                44575 Castrop-Rauxel
                                            </p>

                                        </div>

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
                                                Our support team is ready to
                                                assist you with questions,
                                                orders, and product inquiries.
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
                                    className="text-[9px] font-bold uppercase tracking-[0.17em] text-[#498520] sm:text-[10px]"
                                    style={{
                                        fontFamily: "'Poppins', sans-serif",
                                    }}
                                >
                                    Send a Message
                                </span>


                                <h3
                                    className="mt-1.5 text-xl leading-tight text-gray-900 sm:mt-2 sm:text-2xl md:text-[28px]"
                                    style={{
                                        fontFamily: "'Playfair Display', serif",
                                        fontWeight: 700,
                                    }}
                                >
                                    Let’s Start a Conversation
                                </h3>


                                <p className="mt-2 max-w-xl text-xs leading-5 text-gray-500 sm:text-sm sm:leading-6">
                                    Fill out the form below and our team will
                                    get back to you as soon as possible.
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
                                            placeholder={
                                                loading
                                                    ? "Loading..."
                                                    : "Enter your name"
                                            }
                                            className="h-11 w-full min-w-0 border border-gray-200 bg-gray-50 px-3.5 text-xs text-gray-800 outline-none transition duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-[#498520] focus:bg-white focus:ring-4 focus:ring-[#498520]/10 sm:h-12 sm:px-4 sm:text-sm"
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
                                            placeholder={
                                                loading
                                                    ? "Loading..."
                                                    : "Enter your email"
                                            }
                                            className="h-11 w-full min-w-0 border border-gray-200 bg-gray-50 px-3.5 text-xs text-gray-800 outline-none transition duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-[#498520] focus:bg-white focus:ring-4 focus:ring-[#498520]/10 sm:h-12 sm:px-4 sm:text-sm"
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
                                            placeholder={
                                                loading
                                                    ? "Loading..."
                                                    : "Enter phone number"
                                            }
                                            className="h-11 w-full min-w-0 border border-gray-200 bg-gray-50 px-3.5 text-xs text-gray-800 outline-none transition duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-[#498520] focus:bg-white focus:ring-4 focus:ring-[#498520]/10 sm:h-12 sm:px-4 sm:text-sm"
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
                                            placeholder="What is this about?"
                                            className="h-11 w-full min-w-0 border border-gray-200 bg-gray-50 px-3.5 text-xs text-gray-800 outline-none transition duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-[#498520] focus:bg-white focus:ring-4 focus:ring-[#498520]/10 sm:h-12 sm:px-4 sm:text-sm"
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
                                        className="min-h-[130px] w-full resize-y border border-gray-200 bg-gray-50 px-3.5 py-3 text-xs leading-5 text-gray-800 outline-none transition duration-200 placeholder:text-gray-400 hover:border-gray-300 focus:border-[#498520] focus:bg-white focus:ring-4 focus:ring-[#498520]/10 sm:min-h-[145px] sm:px-4 sm:py-3.5 sm:text-sm sm:leading-6"
                                    />

                                </div>


                                {/* SUBMIT */}

                                <button
                                    disabled={submitting}
                                    type="submit"
                                    className="group flex h-11 w-full items-center justify-center gap-2 bg-[#498520] px-4 text-xs font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#3d701b] hover:shadow-md active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 sm:h-12 sm:text-sm"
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

