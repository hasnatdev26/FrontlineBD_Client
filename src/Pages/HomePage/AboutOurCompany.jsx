import { useEffect, useRef, useState } from "react";
import image from "../../assets/Home/About Our Company.png";

const AboutOurCompany = () => {
    const sectionRef = useRef(null);
    const [isVisible, setIsVisible] = useState(false);

    useEffect(() => {
        const section = sectionRef.current;

        if (!section) return;

        const observer = new IntersectionObserver(
            ([entry]) => {
                if (entry.isIntersecting) {
                    setIsVisible(true);
                }
            },
            {
                threshold: 0.2,
            }
        );

        observer.observe(section);

        return () => observer.disconnect();
    }, []);

    return (
        <section
            ref={sectionRef}
            className="about-company-section w-full overflow-hidden bg-white px-3 pb-8 pt-0 sm:px-4 sm:pb-10 sm:pt-0 md:px-6 md:pb-12 md:pt-0 lg:px-8"
        >
            <style>{`
                @keyframes slideFromLeft {
                    from {
                        opacity: 0;
                        transform: translateX(-60px);
                    }

                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }

                @keyframes slideFromRight {
                    from {
                        opacity: 0;
                        transform: translateX(80px);
                    }

                    to {
                        opacity: 1;
                        transform: translateX(0);
                    }
                }

                .about-line-animation {
                    animation: slideFromLeft 0.7s ease-out both;
                }

                .about-image-animation {
                    animation: slideFromRight 0.9s ease-out both;
                }

                @media (max-width: 767px) {
                    .about-company-section *,
                    .about-line-animation,
                    .about-image-animation {
                        animation: none !important;
                        transition: none !important;
                        opacity: 1 !important;
                        transform: none !important;
                    }

                    .about-company-section .group-hover\\:scale-105,
                    .about-company-section .hover\\:-translate-y-1 {
                        transform: none !important;
                    }

                    .about-company-section .group-hover\\:opacity-100 {
                        opacity: 0 !important;
                    }
                }

                @media (prefers-reduced-motion: reduce) {
                    .about-line-animation,
                    .about-image-animation {
                        animation: none !important;
                        opacity: 1 !important;
                        transform: none !important;
                    }
                }
            `}</style>

            <div className="mx-auto w-full max-w-7xl">

                <div className="grid items-stretch gap-8 sm:gap-10 lg:grid-cols-2 lg:gap-12 xl:gap-20">

                    {/* =========================
                        LEFT CONTENT
                    ========================== */}
                    <div className="w-full min-w-0">

                        {/* Heading */}
                        <h2
                            className={
                                isVisible
                                    ? "about-line-animation text-xl font-bold leading-tight tracking-tight text-gray-900 sm:text-2xl md:text-3xl lg:text-4xl"
                                    : "opacity-0"
                            }
                            style={
                                isVisible
                                    ? { animationDelay: "0s" }
                                    : undefined
                            }
                        >
                            Welcome to Front Line BD
                        </h2>

                        {/* Subtitle */}
                        <h3
                            className={
                                isVisible
                                    ? "about-line-animation mt-3 text-base font-semibold leading-relaxed text-slate-700 sm:text-xl lg:text-xl xl:text-2xl"
                                    : "opacity-0"
                            }
                            style={
                                isVisible
                                    ? { animationDelay: "0.12s" }
                                    : undefined
                            }
                        >
                            Garments Accessories Manufacturer & Supplier In Bangladesh
                        </h3>

                        {/* Description */}
                        <div className="mt-5 space-y-4 text-sm leading-7 text-slate-600 sm:mt-6 sm:text-base">

                            {/* Paragraph 1 */}
                            <p
                                className={
                                    isVisible
                                        ? "about-line-animation"
                                        : "opacity-0"
                                }
                                style={
                                    isVisible
                                        ? { animationDelay: "0.24s" }
                                        : undefined
                                }
                            >
                                Discover{" "}
                                <strong className="font-semibold text-slate-800">
                                    Front Line BD
                                </strong>
                                , your trusted source for high-quality garments
                                accessories manufactured in Bangladesh. We are a reliable
                                garments accessories manufacturer and supplier serving
                                customers with quality-focused products and professional
                                service.
                            </p>

                            {/* Paragraph 2 */}
                            <p
                                className={
                                    isVisible
                                        ? "about-line-animation"
                                        : "opacity-0"
                                }
                                style={
                                    isVisible
                                        ? { animationDelay: "0.38s" }
                                        : undefined
                                }
                            >
                                We specialize in producing a wide range of premium garment
                                accessories including{" "}
                                <strong className="font-semibold text-slate-800">
                                    Hangtags, Labels, Stickers, Twill Tape, Satin Bows,
                                    Elastic, Metal & Plastic Items, Printed Poly and
                                    Jacquard Elastic
                                </strong>{" "}
                                and more.
                            </p>

                            {/* Paragraph 3 */}
                            <p
                                className={
                                    isVisible
                                        ? "about-line-animation"
                                        : "opacity-0"
                                }
                                style={
                                    isVisible
                                        ? { animationDelay: "0.52s" }
                                        : undefined
                                }
                            >
                                What makes us different is our people. We give complete
                                attention to every customer and focus on maintaining
                                consistent quality, reliable communication and timely
                                service.
                            </p>

                            {/* Paragraph 4 */}
                            <p
                                className={
                                    isVisible
                                        ? "about-line-animation"
                                        : "opacity-0"
                                }
                                style={
                                    isVisible
                                        ? { animationDelay: "0.66s" }
                                        : undefined
                                }
                            >
                                We have worked with reputed retailers and brands around the
                                world, including{" "}
                                <strong className="font-semibold text-slate-800">
                                    WALMART, H&M, ZARA, GAP, C&A, ESPRIT, CARTER’S, M&S,
                                    FUNDAY, TEMA, MATALAN, SKIVA
                                </strong>{" "}
                                and G&W.
                            </p>

                            {/* Paragraph 5 */}
                            <p
                                className={
                                    isVisible
                                        ? "about-line-animation"
                                        : "opacity-0"
                                }
                                style={
                                    isVisible
                                        ? { animationDelay: "0.80s" }
                                        : undefined
                                }
                            >
                                Our commitment to{" "}
                                <strong className="font-semibold text-slate-800">
                                    excellence, innovation and sustainability
                                </strong>{" "}
                                makes us a dependable partner for garment businesses and
                                international buyers.
                            </p>

                        </div>

                        {/* =========================
                            Feature Cards
                        ========================== */}
                        <div
                            className="
                                mt-6
                                grid
                                grid-cols-1
                                gap-3
                                sm:mt-8
                                sm:grid-cols-3
                                lg:grid-cols-1
                                xl:grid-cols-3
                            "
                        >

                            {/* Quality Products */}
                            <div
                                className={
                                    isVisible
                                        ? "about-line-animation border border-slate-100 bg-slate-50 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:bg-blue-50"
                                        : "opacity-0"
                                }
                                style={
                                    isVisible
                                        ? { animationDelay: "0.94s" }
                                        : undefined
                                }
                            >
                                <div className="mb-2 flex h-9 w-9 items-center justify-center bg-blue-700 text-white">
                                    ✓
                                </div>

                                <h4 className="text-base font-bold text-slate-900">
                                    Quality Products
                                </h4>

                                <p className="mt-1 text-xs leading-5 text-slate-500">
                                    Consistent quality you can rely on.
                                </p>
                            </div>

                            {/* Trusted Supplier */}
                            <div
                                className={
                                    isVisible
                                        ? "about-line-animation border border-slate-100 bg-slate-50 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:bg-blue-50"
                                        : "opacity-0"
                                }
                                style={
                                    isVisible
                                        ? { animationDelay: "1.08s" }
                                        : undefined
                                }
                            >
                                <div className="mb-2 flex h-9 w-9 items-center justify-center bg-blue-700 text-white">
                                    ✓
                                </div>

                                <h4 className="text-base font-bold text-slate-900">
                                    Trusted Supplier
                                </h4>

                                <p className="mt-1 text-xs leading-5 text-slate-500">
                                    Professional service for every order.
                                </p>
                            </div>

                            {/* Global Clients */}
                            <div
                                className={
                                    isVisible
                                        ? "about-line-animation border border-slate-100 bg-slate-50 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-blue-100 hover:bg-blue-50"
                                        : "opacity-0"
                                }
                                style={
                                    isVisible
                                        ? { animationDelay: "1.22s" }
                                        : undefined
                                }
                            >
                                <div className="mb-2 flex h-9 w-9 items-center justify-center bg-blue-700 text-white">
                                    ✓
                                </div>

                                <h4 className="text-base font-bold text-slate-900">
                                    Global Clients
                                </h4>

                                <p className="mt-1 text-xs leading-5 text-slate-500">
                                    Serving buyers across international markets.
                                </p>
                            </div>

                        </div>
                    </div>

                    {/* =========================
                        RIGHT IMAGE
                    ========================== */}
                    <div
                        className={
                            isVisible
                                ? "about-image-animation w-full lg:h-full"
                                : "w-full opacity-0 lg:h-full"
                        }
                    >
                        <div
                            className="
                                group
                                relative
                                h-full
                                min-h-[280px]
                                overflow-hidden
                                bg-slate-100
                                shadow-lg
                                sm:min-h-[400px]
                                lg:min-h-full
                            "
                        >

                            {/* Image */}
                            <img
                                src={image}
                                alt="Front Line BD - Garments Accessories Manufacturer"
                                className="
                                    absolute
                                    inset-0
                                    h-full
                                    w-full
                                    object-cover
                                    transition
                                    duration-700
                                    group-hover:scale-105
                                "
                            />

                            {/* Overlay */}
                            <div
                                className="
                                    absolute
                                    inset-0
                                    bg-gradient-to-t
                                    from-slate-950/30
                                    via-transparent
                                    to-transparent
                                    opacity-0
                                    transition-opacity
                                    duration-500
                                    group-hover:opacity-100
                                "
                            />

                            {/* Image Label */}
                            <div
                                className="
                                    absolute
                                    bottom-3
                                    left-3
                                    bg-white/95
                                    px-4
                                    py-2.5
                                    shadow-xl
                                    backdrop-blur-sm
                                    sm:bottom-7
                                    sm:left-7
                                    sm:px-5
                                    sm:py-3
                                "
                            >
                                <p className="text-xs font-medium uppercase tracking-wide text-slate-500">
                                    Front Line BD
                                </p>

                                <p className="mt-0.5 text-base font-bold text-slate-900 sm:text-lg">
                                    Garments Accessories
                                </p>
                            </div>

                        </div>
                    </div>

                </div>
            </div>
        </section>
    );
};

export default AboutOurCompany;
