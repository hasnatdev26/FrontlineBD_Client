import Vendors_01 from "../../assets/Home/Vendors/Image1.jpeg";
import Vendors_02 from "../../assets/Home/Vendors/Image2.jpeg";
import Vendors_03 from "../../assets/Home/Vendors/Image3.jpeg";
import Vendors_04 from "../../assets/Home/Vendors/Image4.jpeg";
import Vendors_05 from "../../assets/Home/Vendors/image5.jpeg";
import Vendors_06 from "../../assets/Home/Vendors/Image6.jpeg";
import Vendors_07 from "../../assets/Home/Vendors/Image7.jpeg";
import Vendors_08 from "../../assets/Home/Vendors/Image8.jpeg";
import Vendors_09 from "../../assets/Home/Vendors/Image9.jpeg";
import Vendors_10 from "../../assets/Home/Vendors/Image10.jpeg";
import Vendors_11 from "../../assets/Home/Vendors/Image11.jpeg";
import Vendors_12 from "../../assets/Home/Vendors/Image12.jpeg";

const Vendors = () => {
    const vendors = [
        Vendors_01,
        Vendors_02,
        Vendors_03,
        Vendors_04,
        Vendors_05,
        Vendors_06,
        Vendors_07,
        Vendors_08,
        Vendors_09,
        Vendors_10,
        Vendors_11,
        Vendors_12,
    ];

    return (
        <section className="w-full overflow-hidden bg-white px-3 pb-8 pt-0 sm:px-4 sm:pb-10 sm:pt-0 md:px-6 md:pb-12 md:pt-0 lg:px-8">

            {/* =========================
                Font + Marquee Animation
            ========================== */}
            <style>{`
                @keyframes vendorMarquee {
                    from {
                        transform: translateX(0);
                    }

                    to {
                        transform: translateX(-50%);
                    }
                }

                .vendor-marquee {
                    display: flex;
                    width: max-content;
                    animation: vendorMarquee 30s linear infinite;
                    will-change: transform;
                }

                .vendor-marquee:hover {
                    animation-play-state: paused;
                }

                /* Small phones */
                @media (max-width: 374px) {
                    .vendor-marquee {
                        animation-duration: 20s;
                    }
                }

                /* Mobile */
                @media (min-width: 375px) and (max-width: 639px) {
                    .vendor-marquee {
                        animation-duration: 24s;
                    }
                }

                /* Tablet */
                @media (min-width: 640px) and (max-width: 1023px) {
                    .vendor-marquee {
                        animation-duration: 28s;
                    }
                }

                /* Desktop */
                @media (min-width: 1024px) {
                    .vendor-marquee {
                        animation-duration: 32s;
                    }
                }

                /* Large Desktop */
                @media (min-width: 1280px) {
                    .vendor-marquee {
                        animation-duration: 36s;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .vendor-marquee {
                        animation-play-state: paused;
                    }
                }
            `}</style>

            {/* =========================
                Main Container
            ========================== */}
            <div
                className="
                    mx-auto w-full max-w-7xl
                "
            >

                {/* =========================
                    Section Header
                ========================== */}
                <div
                    className="
                        mb-5 w-full max-w-3xl
                        sm:mb-6
                        md:mb-8
                    "
                >

                    {/* Heading */}
                    <h2
                        className="
                            text-xl font-bold leading-tight tracking-tight text-gray-900
                            sm:text-2xl md:text-3xl lg:text-4xl
                        "
                    >
                        Our Vendors
                    </h2>

                    {/* Description */}
                    <p
                        className="
                            mt-1 max-w-2xl text-xs leading-5 text-gray-600
                            sm:text-sm sm:leading-6 md:text-base md:leading-7
                        "
                    >
                        We work with trusted vendors and reliable partners to
                        ensure quality, consistency, and timely supply.
                    </p>
                </div>

                {/* =========================
                    Vendor Marquee
                ========================== */}
                <div className="relative w-full overflow-hidden">

                    {/* Left Fade */}
                    <div
                        className="
                            pointer-events-none absolute left-0 top-0
                            z-10 h-full
                            w-8
                            bg-gradient-to-r
                            from-white to-transparent

                            xs:w-10
                            sm:w-14
                            md:w-20
                            lg:w-24
                            xl:w-28
                        "
                    />

                    {/* Right Fade */}
                    <div
                        className="
                            pointer-events-none absolute right-0 top-0
                            z-10 h-full
                            w-8
                            bg-gradient-to-l
                            from-white to-transparent

                            xs:w-10
                            sm:w-14
                            md:w-20
                            lg:w-24
                            xl:w-28
                        "
                    />

                    {/* =========================
                        Marquee Track
                    ========================== */}
                    <div className="vendor-marquee">

                        {/* First Set */}
                        <div
                            className="
                                flex shrink-0 items-center

                                gap-3 pr-3

                                sm:gap-4 sm:pr-4

                                md:gap-5 md:pr-5

                                lg:gap-6 lg:pr-6

                                xl:gap-7 xl:pr-7
                            "
                        >
                            {vendors.map((vendor, index) => (
                                <div
                                    key={`first-${index}`}
                                    className="
                                        group flex shrink-0
                                        items-center justify-center
                                        overflow-hidden
                                        border border-gray-200
                                        bg-white
                                        shadow-sm
                                        transition-all duration-300

                                        hover:border-blue-200
                                        hover:shadow-lg

                                        /* Mobile */
                                        h-24 w-32 p-4

                                        /* Small Mobile */
                                        sm:h-28 sm:w-40 sm:p-5

                                        /* Tablet */
                                        md:h-32 md:w-48 md:p-6

                                        /* Small Desktop */
                                        lg:h-36 lg:w-56 lg:p-7

                                        /* Large Desktop */
                                        xl:h-40 xl:w-64 xl:p-8
                                    "
                                >
                                    <img
                                        src={vendor}
                                        alt={`Vendor ${index + 1}`}
                                        loading="lazy"
                                        draggable="false"
                                        onContextMenu={(e) =>
                                            e.preventDefault()
                                        }
                                        className="
                                            max-h-full
                                            max-w-full
                                            select-none
                                            object-contain
                                            transition-transform
                                            duration-300
                                            group-hover:scale-105
                                        "
                                    />
                                </div>
                            ))}
                        </div>

                        {/* Duplicate Set */}
                        <div
                            className="
                                flex shrink-0 items-center

                                gap-3 pr-3

                                sm:gap-4 sm:pr-4

                                md:gap-5 md:pr-5

                                lg:gap-6 lg:pr-6

                                xl:gap-7 xl:pr-7
                            "
                        >
                            {vendors.map((vendor, index) => (
                                <div
                                    key={`second-${index}`}
                                    className="
                                        group flex shrink-0
                                        items-center justify-center
                                        overflow-hidden
                                        border border-gray-200
                                        bg-white
                                        shadow-sm
                                        transition-all duration-300

                                        hover:border-blue-200
                                        hover:shadow-lg

                                        /* Mobile */
                                        h-24 w-32 p-4

                                        /* Small Mobile */
                                        sm:h-28 sm:w-40 sm:p-5

                                        /* Tablet */
                                        md:h-32 md:w-48 md:p-6

                                        /* Small Desktop */
                                        lg:h-36 lg:w-56 lg:p-7

                                        /* Large Desktop */
                                        xl:h-40 xl:w-64 xl:p-8
                                    "
                                >
                                    <img
                                        src={vendor}
                                        alt={`Vendor ${index + 1}`}
                                        loading="lazy"
                                        draggable="false"
                                        onContextMenu={(e) =>
                                            e.preventDefault()
                                        }
                                        className="
                                            max-h-full
                                            max-w-full
                                            select-none
                                            object-contain
                                            transition-transform
                                            duration-300
                                            group-hover:scale-105
                                        "
                                    />
                                </div>
                            ))}
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
};

export default Vendors;
