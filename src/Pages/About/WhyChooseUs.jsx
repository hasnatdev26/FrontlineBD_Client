
import {
    FaCheck,
    FaHeart,
    FaLock,
    FaMoneyBillWave,
    FaShippingFast,
    FaUndo,
} from "react-icons/fa";

const WhyChooseUs = () => {
    const primaryColor = "#2563EB";

    const features = [
        {
            icon: FaCheck,
            title: "Carefully Selected Products",
            description:
                "At Real Tech Solutions, we carefully select products with a focus on quality, usefulness, and everyday value.",
        },
        {
            icon: FaMoneyBillWave,
            title: "Affordable Prices",
            description:
                "We offer fair and competitive prices so you can find great products without unnecessary costs.",
        },
        {
            icon: FaShippingFast,
            title: "Reliable Delivery",
            description:
                "We work to process your order efficiently and provide a smooth and reliable delivery experience.",
        },
        {
            icon: FaLock,
            title: "Secure Shopping",
            description:
                "Shop with confidence through a simple, secure, and customer-friendly online shopping experience.",
        },
        {
            icon: FaUndo,
            title: "Easy Returns",
            description:
                "If something is not right, our straightforward return process makes it easier to get help.",
        },
        {
            icon: FaHeart,
            title: "Customer First",
            description:
                "Your satisfaction matters to us. Real Tech Solutions is committed to providing helpful and friendly support.",
        },
    ];

    return (
        <section className="w-full bg-gray-50">
            <div className="mx-auto w-full max-w-7xl px-3 py-8 sm:px-4 sm:py-10 md:px-6 md:py-12 lg:px-0 lg:py-14">

                {/* ================= HEADER ================= */}

                <div className="mb-7 w-full max-w-2xl text-left sm:mb-9 md:mb-10">

                    {/* Label */}

                    <div className="mb-3 flex justify-start sm:mb-4">
                        <span
                            className="inline-flex items-center px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.18em] text-white sm:px-3.5 sm:py-2 sm:text-[10px]"
                            style={{
                                backgroundColor: primaryColor,
                                fontFamily: "'Poppins', sans-serif",
                            }}
                        >
                            Why Choose Real Tech Solutions
                        </span>
                    </div>


                    {/* Heading */}

                    <h2
                        className="text-2xl leading-tight tracking-tight text-gray-900 min-[400px]:text-3xl sm:text-4xl md:text-[40px]"
                        style={{
                            fontFamily: "'Playfair Display', serif",
                            fontWeight: 700,
                        }}
                    >
                        Why Shop With Real Tech Solutions?
                    </h2>


                    {/* Description */}

                    <p
                        className="mt-3 max-w-xl text-xs leading-5 text-gray-500 sm:mt-4 sm:text-sm sm:leading-6"
                        style={{
                            fontFamily: "'Poppins', sans-serif",
                        }}
                    >
                        Real Tech Solutions is committed to making your online shopping
                        experience simple, reliable, secure, and enjoyable
                        from start to finish.
                    </p>

                </div>


                {/* ================= FEATURES GRID ================= */}

                <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3 lg:gap-5">

                    {features.map((feature, index) => {
                        const Icon = feature.icon;

                        return (
                            <div
                                key={index}
                                className="group relative min-h-[215px] overflow-hidden border bg-white p-5 shadow-[0_4px_20px_rgba(0,0,0,0.03)] transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_12px_30px_rgba(0,0,0,0.07)] sm:p-6 lg:min-h-[225px] lg:p-7"
                                style={{
                                    borderColor: `${primaryColor}20`,
                                }}
                            >

                                {/* Top Accent */}

                                <div
                                    className="absolute left-0 top-0 h-0.5 w-0 transition-all duration-300 group-hover:w-full"
                                    style={{
                                        backgroundColor: primaryColor,
                                    }}
                                />


                                {/* Decorative Circle */}

                                <div
                                    className="absolute -right-10 -top-10 h-24 w-24 rounded-full opacity-[0.035] transition-transform duration-500 group-hover:scale-125"
                                    style={{
                                        backgroundColor: primaryColor,
                                    }}
                                />


                                {/* Icon */}

                                <div
                                    className="relative flex h-11 w-11 shrink-0 items-center justify-center text-white shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:shadow-md sm:h-12 sm:w-12"
                                    style={{
                                        backgroundColor: primaryColor,
                                    }}
                                >
                                    <Icon className="text-base sm:text-lg" />
                                </div>


                                {/* Title */}

                                <h3
                                    className="relative mt-5 text-sm font-bold text-gray-900 sm:text-base"
                                    style={{
                                        fontFamily: "'Poppins', sans-serif",
                                    }}
                                >
                                    {feature.title}
                                </h3>


                                {/* Description */}

                                <p
                                    className="relative mt-2 max-w-sm text-[11px] leading-5 text-gray-500 sm:text-xs sm:leading-6 md:text-sm"
                                    style={{
                                        fontFamily: "'Poppins', sans-serif",
                                    }}
                                >
                                    {feature.description}
                                </p>


                                {/* Hover Indicator */}

                                <div
                                    className="mt-4 flex items-center gap-1 text-[10px] font-semibold uppercase tracking-wider opacity-0 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100"
                                    style={{
                                        color: primaryColor,
                                        fontFamily: "'Poppins', sans-serif",
                                    }}
                                >
                                    <span>Real Tech Solutions</span>
                                    <span>→</span>
                                </div>

                            </div>
                        );
                    })}

                </div>


                {/* ================= TRUST BAR ================= */}

                <div className="mt-6 border border-gray-200 bg-white px-5 py-4 sm:mt-7 sm:px-6">

                    <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5">

                        {/* Quality */}

                        <div className="flex items-center gap-2">

                            <div
                                className="flex h-7 w-7 shrink-0 items-center justify-center text-white"
                                style={{
                                    backgroundColor: primaryColor,
                                }}
                            >
                                <FaCheck className="text-[10px]" />
                            </div>

                            <span
                                className="text-[10px] font-semibold text-gray-600 sm:text-xs"
                                style={{
                                    fontFamily: "'Poppins', sans-serif",
                                }}
                            >
                                Quality Products
                            </span>

                        </div>


                        <span className="hidden h-4 w-px bg-gray-200 sm:block" />


                        {/* Secure */}

                        <div className="flex items-center gap-2">

                            <div
                                className="flex h-7 w-7 shrink-0 items-center justify-center text-white"
                                style={{
                                    backgroundColor: primaryColor,
                                }}
                            >
                                <FaLock className="text-[10px]" />
                            </div>

                            <span
                                className="text-[10px] font-semibold text-gray-600 sm:text-xs"
                                style={{
                                    fontFamily: "'Poppins', sans-serif",
                                }}
                            >
                                Secure Shopping
                            </span>

                        </div>


                        <span className="hidden h-4 w-px bg-gray-200 sm:block" />


                        {/* Delivery */}

                        <div className="flex items-center gap-2">

                            <div
                                className="flex h-7 w-7 shrink-0 items-center justify-center text-white"
                                style={{
                                    backgroundColor: primaryColor,
                                }}
                            >
                                <FaShippingFast className="text-[10px]" />
                            </div>

                            <span
                                className="text-[10px] font-semibold text-gray-600 sm:text-xs"
                                style={{
                                    fontFamily: "'Poppins', sans-serif",
                                }}
                            >
                                Reliable Delivery
                            </span>

                        </div>


                        <span className="hidden h-4 w-px bg-gray-200 sm:block" />


                        {/* Customer First */}

                        <div className="flex items-center gap-2">

                            <div
                                className="flex h-7 w-7 shrink-0 items-center justify-center text-white"
                                style={{
                                    backgroundColor: primaryColor,
                                }}
                            >
                                <FaHeart className="text-[10px]" />
                            </div>

                            <span
                                className="text-[10px] font-semibold text-gray-600 sm:text-xs"
                                style={{
                                    fontFamily: "'Poppins', sans-serif",
                                }}
                            >
                                Customer First
                            </span>

                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
};

export default WhyChooseUs;