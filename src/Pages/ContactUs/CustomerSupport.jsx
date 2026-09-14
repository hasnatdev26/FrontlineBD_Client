
import {
    FaBoxOpen,
    FaQuestionCircle,
    FaTruck,
    FaUndoAlt,
} from "react-icons/fa";

const CustomerSupport = () => {
    const primaryColor = "#498520";

    const supportItems = [
        {
            icon: <FaBoxOpen />,
            title: "Order Support",
            description:
                "Need help with your order? We can help you with order status and related questions.",
        },
        {
            icon: <FaQuestionCircle />,
            title: "Product Questions",
            description:
                "Have questions about a product? Our support team is ready to provide helpful information.",
        },
        {
            icon: <FaTruck />,
            title: "Delivery Help",
            description:
                "Get assistance with delivery updates, shipping information, and order arrival.",
        },
        {
            icon: <FaUndoAlt />,
            title: "Returns & Refunds",
            description:
                "Need help with a return or refund? Contact us and we will guide you through the process.",
        },
    ];

    return (
        <section className="w-full bg-white">
            <div className="mx-auto w-full max-w-7xl px-3 py-7 sm:px-4 sm:py-9 md:px-6 md:py-10 lg:px-0 lg:py-12">

                {/* ================= HEADER ================= */}

                <div className="mb-7 w-full max-w-2xl sm:mb-9">

                    <div className="mb-2.5 flex items-center gap-2.5 sm:mb-3 sm:gap-3">

                        <span
                            className="h-px w-7 sm:w-8"
                            style={{
                                backgroundColor: primaryColor,
                            }}
                        />

                        <span
                            className="text-[10px] font-bold uppercase tracking-[0.18em] sm:text-[11px]"
                            style={{
                                color: primaryColor,
                                fontFamily: "'Poppins', sans-serif",
                            }}
                        >
                            Customer Support
                        </span>

                    </div>

                    <h2
                        className="text-lg leading-tight tracking-tight text-gray-900 sm:text-xl md:text-2xl lg:text-[30px]"
                        style={{
                            fontFamily: "'Playfair Display', serif",
                            fontWeight: 700,
                        }}
                    >
                        How Can We Help?
                    </h2>

                    <p
                        className="mt-2.5 text-[10px] leading-5 text-gray-500 sm:text-xs md:text-sm lg:text-[15px]"
                        style={{
                            fontFamily: "'Poppins', sans-serif",
                        }}
                    >
                        Whether you have a question about an order, product,
                        delivery, or return, our support team is here to help.
                    </p>

                </div>


                {/* ================= SUPPORT GRID ================= */}

                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4 lg:gap-5">

                    {supportItems.map((item, index) => (
                        <div
                            key={index}
                            className="group border border-gray-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#498520]/30 hover:shadow-[0_10px_35px_rgba(0,0,0,0.06)] sm:p-6"
                        >

                            {/* Icon */}

                            <div
                                className="flex h-11 w-11 items-center justify-center text-base text-white transition-transform duration-300 group-hover:scale-105"
                                style={{
                                    backgroundColor: primaryColor,
                                }}
                            >
                                {item.icon}
                            </div>


                            {/* Title */}

                            <h3
                                className="mt-5 text-sm font-semibold text-gray-900 sm:text-base"
                                style={{
                                    fontFamily: "'Poppins', sans-serif",
                                }}
                            >
                                {item.title}
                            </h3>


                            {/* Description */}

                            <p
                                className="mt-2 text-xs leading-6 text-gray-500 sm:text-sm"
                                style={{
                                    fontFamily: "'Poppins', sans-serif",
                                }}
                            >
                                {item.description}
                            </p>

                        </div>
                    ))}

                </div>


                {/* ================= SUPPORT MESSAGE ================= */}

                <div
                    className="relative mt-5 overflow-hidden border bg-white p-5 sm:mt-6 sm:p-7 md:p-8"
                    style={{
                        borderColor: `${primaryColor}33`,
                    }}
                >

                    {/* Decorative Circle */}

                    <div
                        className="absolute -right-16 -top-16 h-40 w-40 rounded-full opacity-[0.04]"
                        style={{
                            backgroundColor: primaryColor,
                        }}
                    />

                    <div className="relative z-10">

                        <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">

                            <div className="max-w-2xl">

                                <span
                                    className="text-[9px] font-bold uppercase tracking-[0.18em] sm:text-[10px]"
                                    style={{
                                        color: primaryColor,
                                        fontFamily: "'Poppins', sans-serif",
                                    }}
                                >
                                    Need Assistance?
                                </span>

                                <h3
                                    className="mt-2 text-lg font-semibold text-gray-900 sm:text-xl"
                                    style={{
                                        fontFamily: "'Playfair Display', serif",
                                    }}
                                >
                                    Still Need Help?
                                </h3>

                                <p
                                    className="mt-2 text-xs leading-6 text-gray-500 sm:text-sm"
                                    style={{
                                        fontFamily: "'Poppins', sans-serif",
                                    }}
                                >
                                    Our team is ready to assist you. Send us a
                                    message and we’ll do our best to help you
                                    as quickly as possible.
                                </p>

                            </div>


                            {/* Contact Support */}

                            <a
                                href="/contact-us#contact-form"
                                className="inline-flex w-fit shrink-0 items-center gap-2 border px-5 py-2.5 text-xs font-semibold text-white transition-all duration-200 hover:opacity-90 active:scale-[0.98] sm:px-6 sm:py-3 sm:text-sm"
                                style={{
                                    backgroundColor: primaryColor,
                                    borderColor: primaryColor,
                                    fontFamily: "'Poppins', sans-serif",
                                }}
                            >
                                Contact Support

                                <span className="transition-transform duration-200">
                                    →
                                </span>
                            </a>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
};

export default CustomerSupport;

