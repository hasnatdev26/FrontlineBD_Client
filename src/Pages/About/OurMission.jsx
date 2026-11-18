import React from "react";
import {
    FaCheck,
    FaHeart,
    FaMoneyBillWave,
    FaStar,
} from "react-icons/fa";

const OurMission = () => {
    const primaryColor = "#2563EB";

    const features = [
        {
            icon: FaCheck,
            title: "Quality You Can Trust",
            description:
                "Real Tech Solutions carefully selects products to bring you dependable quality and everyday value.",
        },
        {
            icon: FaHeart,
            title: "Customers Come First",
            description:
                "We put our customers at the heart of Real Tech Solutions and always aim to create a friendly shopping experience.",
        },
        {
            icon: FaMoneyBillWave,
            title: "Fair & Honest Prices",
            description:
                "Our goal is to offer great products at fair prices, making online shopping more accessible and enjoyable.",
        },
        {
            icon: FaStar,
            title: "A Store Built on Trust",
            description:
                "Real Tech Solutions believes in reliable service, clear communication, and building lasting relationships with customers.",
        },
    ];

    return (
        <section className="w-full bg-white">
            <div className="mx-auto w-full max-w-7xl px-3 py-8 sm:px-4 sm:py-10 md:px-6 md:py-12 lg:px-0 lg:py-14">

                {/* ================= MAIN CONTENT ================= */}

                <div className="grid w-full grid-cols-1 items-center gap-8 sm:gap-10 md:grid-cols-2 md:gap-10 lg:gap-14 xl:gap-20">

                    {/* ================= LEFT SIDE ================= */}

                    <div className="w-full max-w-xl">

                        {/* Label */}

                        <div className="mb-4 sm:mb-5">
                            <span
                                className="inline-flex items-center px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[0.2em] text-white sm:px-3.5 sm:py-2 sm:text-[10px]"
                                style={{
                                    backgroundColor: primaryColor,
                                    fontFamily: "'Poppins', sans-serif",
                                }}
                            >
                                Our Mission
                            </span>
                        </div>


                        {/* Heading */}

                        <h2
                            className="text-2xl leading-[1.15] tracking-tight text-gray-900 min-[400px]:text-3xl sm:text-4xl md:text-[38px] lg:text-[44px] xl:text-5xl"
                            style={{
                                fontFamily: "'Playfair Display', serif",
                                fontWeight: 700,
                            }}
                        >
                            Making Online Shopping

                            <span
                                className="mt-1 block italic"
                                style={{
                                    color: primaryColor,
                                    fontFamily: "'Playfair Display', serif",
                                    fontWeight: 800,
                                }}
                            >
                                Simple & Better
                            </span>
                        </h2>


                        {/* Paragraph */}

                        <p
                            className="mt-4 text-xs leading-6 text-gray-500 sm:mt-5 sm:text-sm sm:leading-7 md:text-base"
                            style={{
                                fontFamily: "'Poppins', sans-serif",
                            }}
                        >
                            At Real Tech Solutions, our mission is simple — to make
                            online shopping convenient, reliable, and enjoyable.
                            We want every customer to discover quality products
                            at fair prices while enjoying a smooth shopping
                            experience.
                        </p>


                        <p
                            className="mt-3 text-xs leading-6 text-gray-500 sm:text-sm sm:leading-7 md:text-base"
                            style={{
                                fontFamily: "'Poppins', sans-serif",
                            }}
                        >
                            From choosing the right product to receiving your
                            order, Real Tech Solutions focuses on quality, value,
                            reliability, and customer satisfaction at every
                            step.
                        </p>


                        {/* Mission Highlight */}

                        <div
                            className="mt-5 border-l-2 pl-3 sm:mt-7 sm:pl-4"
                            style={{
                                borderColor: primaryColor,
                            }}
                        >
                            <p
                                className="text-xs font-medium leading-5 text-gray-700 sm:text-sm sm:leading-6"
                                style={{
                                    fontFamily: "'Poppins', sans-serif",
                                }}
                            >
                                Quality products. Fair prices. Trusted service.
                            </p>
                        </div>


                        {/* Mission Points */}

                        <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 sm:mt-7 sm:gap-x-6">

                            <div className="flex items-center gap-2">
                                <span
                                    className="flex h-5 w-5 items-center justify-center rounded-full text-[8px] text-white"
                                    style={{
                                        backgroundColor: primaryColor,
                                    }}
                                >
                                    <FaCheck />
                                </span>

                                <span
                                    className="text-[10px] font-semibold text-gray-600 sm:text-xs"
                                    style={{
                                        fontFamily: "'Poppins', sans-serif",
                                    }}
                                >
                                    Quality
                                </span>
                            </div>


                            <div className="flex items-center gap-2">
                                <span
                                    className="flex h-5 w-5 items-center justify-center rounded-full text-[8px] text-white"
                                    style={{
                                        backgroundColor: primaryColor,
                                    }}
                                >
                                    <FaHeart />
                                </span>

                                <span
                                    className="text-[10px] font-semibold text-gray-600 sm:text-xs"
                                    style={{
                                        fontFamily: "'Poppins', sans-serif",
                                    }}
                                >
                                    Customer First
                                </span>
                            </div>


                            <div className="flex items-center gap-2">
                                <span
                                    className="flex h-5 w-5 items-center justify-center rounded-full text-[8px] text-white"
                                    style={{
                                        backgroundColor: primaryColor,
                                    }}
                                >
                                    <FaStar />
                                </span>

                                <span
                                    className="text-[10px] font-semibold text-gray-600 sm:text-xs"
                                    style={{
                                        fontFamily: "'Poppins', sans-serif",
                                    }}
                                >
                                    Trust
                                </span>
                            </div>

                        </div>

                    </div>


                    {/* ================= RIGHT SIDE ================= */}

                    <div className="grid w-full grid-cols-1 gap-3 min-[480px]:grid-cols-2 sm:gap-4 lg:gap-5">

                        {features.map((feature, index) => {
                            const Icon = feature.icon;

                            return (
                                <div
                                    key={index}
                                    className="group relative flex min-h-[190px] w-full flex-col overflow-hidden border bg-gray-50 p-4 transition-all duration-300 hover:-translate-y-1 hover:bg-white hover:shadow-[0_12px_30px_rgba(0,0,0,0.07)] sm:min-h-[200px] sm:p-5 md:min-h-[205px] lg:p-6"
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
                                        className="absolute -right-8 -top-8 h-20 w-20 rounded-full opacity-[0.04] transition-transform duration-500 group-hover:scale-125"
                                        style={{
                                            backgroundColor: primaryColor,
                                        }}
                                    />


                                    {/* Icon */}

                                    <div
                                        className="relative flex h-10 w-10 shrink-0 items-center justify-center border text-white shadow-sm transition-all duration-300 group-hover:scale-105 group-hover:shadow-md sm:h-11 sm:w-11 md:h-12 md:w-12"
                                        style={{
                                            borderColor: primaryColor,
                                            backgroundColor: primaryColor,
                                        }}
                                    >
                                        <Icon className="text-sm sm:text-base" />
                                    </div>


                                    {/* Title */}

                                    <h3
                                        className="relative mt-4 text-sm font-bold text-gray-900 sm:mt-5 sm:text-base md:text-lg"
                                        style={{
                                            fontFamily: "'Poppins', sans-serif",
                                        }}
                                    >
                                        {feature.title}
                                    </h3>


                                    {/* Description */}

                                    <p
                                        className="relative mt-1.5 text-[11px] leading-5 text-gray-500 sm:mt-2 sm:text-xs sm:leading-6 md:text-sm"
                                        style={{
                                            fontFamily: "'Poppins', sans-serif",
                                        }}
                                    >
                                        {feature.description}
                                    </p>


                                    {/* Bottom Accent */}

                                    <div className="mt-auto pt-4">
                                        <div
                                            className="h-px w-8 transition-all duration-300 group-hover:w-14"
                                            style={{
                                                backgroundColor: primaryColor,
                                            }}
                                        />
                                    </div>

                                </div>
                            );
                        })}

                    </div>

                </div>


                {/* ================= REAL TECH SOLUTIONS PROMISE ================= */}

                <div
                    className="mt-8 border px-5 py-5 sm:mt-10 sm:px-7 sm:py-6"
                    style={{
                        borderColor: `${primaryColor}25`,
                        backgroundColor: `${primaryColor}08`,
                    }}
                >

                    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

                        <div className="min-w-0">

                            <p
                                className="text-[9px] font-bold uppercase tracking-[0.18em] sm:text-[10px]"
                                style={{
                                    color: primaryColor,
                                    fontFamily: "'Poppins', sans-serif",
                                }}
                            >
                                The Real Tech Solutions Promise
                            </p>

                            <h3
                                className="mt-1.5 text-base leading-snug text-gray-900 sm:text-lg md:text-xl"
                                style={{
                                    fontFamily: "'Playfair Display', serif",
                                    fontWeight: 700,
                                }}
                            >
                                We make every shopping experience count.
                            </h3>

                            <p
                                className="mt-1.5 text-[10px] leading-5 text-gray-500 sm:text-xs"
                                style={{
                                    fontFamily: "'Poppins', sans-serif",
                                }}
                            >
                                Quality, value and trusted service — that’s
                                what Real Tech Solutions stands for.
                            </p>

                        </div>


                        {/* Icon */}

                        <div
                            className="flex h-10 w-10 shrink-0 items-center justify-center self-start text-white sm:self-center"
                            style={{
                                backgroundColor: primaryColor,
                            }}
                        >
                            <FaHeart className="text-sm" />
                        </div>

                    </div>

                </div>

            </div>
        </section>
    );
};

export default OurMission;