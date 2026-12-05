import { useEffect, useRef, useState } from "react";

import GovernmentLogo from "../../assets/Home/Certifications/Bangladesh Government Seal Emblem.png";
import CcciGovernmentLogo from "../../assets/Home/Certifications/Green Heraldic Eagle with CCCI Banner.png";
import CertificationsCcci from "../../assets/Home/Certifications/ccic_certification .jpg";
import CertificationsErc from "../../assets/Home/Certifications/ErcCertification  - Copy.jpg";
import CertificationsBin from "../../assets/Home/Certifications/BIN Certification .jpg";
import CertificationsTin from "../../assets/Home/Certifications/Tin Certificat.jpg";
import CertificationsTrade from "../../assets/Home/Certifications/Trade Licence.jpg";

const OurCertifications = () => {
    const [selectedCertificate, setSelectedCertificate] = useState(null);
    const [cardsPerPage, setCardsPerPage] = useState(3);
    const [currentPage, setCurrentPage] = useState(0);

    useEffect(() => {
        const updateCardsPerPage = () => {
            const width = window.innerWidth;
            setCardsPerPage(width >= 1024 ? 3 : width >= 640 ? 2 : 1);
        };

        updateCardsPerPage();
        window.addEventListener("resize", updateCardsPerPage);
        return () => window.removeEventListener("resize", updateCardsPerPage);
    }, []);

    useEffect(() => {
        setCurrentPage(0);
    }, [cardsPerPage]);

    // =========================
    // Scroll Animation
    // =========================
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

    // =========================
    // Certifications Data
    // =========================
    const certifications = [
        {
            logo: CcciGovernmentLogo,
            title: "CCCI CERTIFIED",
            description:
                "Front Line BD is a proud member of the Chittagong Chamber of Commerce & Industry (CCCI), an esteemed industry-led organization established in 1959 representing the business and corporate sectors of Chittagong, Bangladesh. This certification reflects our commitment to upholding the highest standards of business ethics and industry excellence. By being a CCCI member, we actively participate in trade development, policy discussions, and contribute to the overall growth of the national economy, while also building trust and credibility among our clients and partners.",
            certificate: CertificationsCcci,
        },
        {
            logo: GovernmentLogo,
            title: "ERC CERTIFIED",
            description:
                "Front Line BD holds the Export Registration Certificate (ERC), authorized by the Ministry of Commerce of Bangladesh. This certification authorizes our company to participate in international trade and export activities, ensuring compliance with all governmental export regulations. With the ERC, we are fully recognized as a legitimate exporter, enabling us to expand into global markets and deliver products beyond national boundaries while maintaining complete transparency and regulatory compliance.",
            certificate: CertificationsErc,
        },
        {
            logo: GovernmentLogo,
            title: "BIN CERTIFIED",
            description:
                "Front Line BD is officially registered with a Business Identification Number (BIN) issued by the National Board of Revenue (NBR), which guarantees our tax compliance and legal operation within Bangladesh's regulatory framework. This certification not only ensures that our business practices are lawful but also strengthens our accountability to clients, partners, and government institutions. It is an essential recognition that positions us as a responsible and trusted business entity.",
            certificate: CertificationsBin,
        },
        {
            logo: GovernmentLogo,
            title: "TIN CERTIFIED",
            description:
                "Front Line BD possesses a valid Taxpayer Identification Number (TIN) certificate from the National Board of Revenue (NBR), which authenticates our legal tax identity and enables us to fulfill tax obligations properly in Bangladesh. This certificate highlights our responsibility as a compliant taxpayer, ensuring smooth operations with both national and international partners while strengthening our credibility in the business ecosystem.",
            certificate: CertificationsTin,
        },
        {
            logo: GovernmentLogo,
            title: "TRADE LICENCE CERTIFIED",
            description:
                "Front Line BD holds a valid Trade Licence issued by the local government authority, confirming that our business operations are fully licensed and authorized within the jurisdiction, ensuring compliance with all business laws and regulations. This certification further demonstrates our legitimacy, reliability, and dedication to conducting business responsibly, offering our customers and stakeholders peace of mind that they are engaging with a fully authorized and law-abiding company.",
            certificate: CertificationsTrade,
        },
    ];

    const pageCount = Math.ceil(certifications.length / cardsPerPage);
    const firstCardIndex = currentPage * cardsPerPage;
    const visibleCertifications = certifications
        .slice(firstCardIndex, firstCardIndex + cardsPerPage)
        .map((item, pageIndex) => ({
            item,
            index: firstCardIndex + pageIndex,
            pageIndex,
        }));

    // =========================
    // Prevent Right Click
    // =========================
    const preventContextMenu = (e) => {
        e.preventDefault();
    };

    // =========================
    // Prevent Image Drag
    // =========================
    const preventDrag = (e) => {
        e.preventDefault();
    };

    // =========================
    // ESC = Close Modal
    // =========================
    useEffect(() => {
        const handleKeyDown = (e) => {
            if (e.key === "Escape") {
                setSelectedCertificate(null);
            }
        };

        window.addEventListener("keydown", handleKeyDown);

        return () => {
            window.removeEventListener("keydown", handleKeyDown);
        };
    }, []);

    // =========================
    // Lock Body Scroll
    // =========================
    useEffect(() => {
        if (selectedCertificate) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "";
        }

        return () => {
            document.body.style.overflow = "";
        };
    }, [selectedCertificate]);

    // =========================
    // Card Animation Delay
    // =========================
    const cardDelays = [
        "0.15s",
        "0.32s",
        "0.49s",
        "0.66s",
        "0.83s",
    ];

    // =========================
    // Card Animation Duration
    // =========================
    const cardDurations = [
        "0.70s",
        "0.82s",
        "0.74s",
        "0.92s",
        "0.80s",
    ];

    return (
        <>
            <section
                ref={sectionRef}
                className="w-full overflow-hidden bg-white px-3 pb-8 pt-0 sm:px-4 sm:pb-10 sm:pt-0 md:px-6 md:pb-12 md:pt-0 lg:px-8"
            >
                {/* =========================
                    Font + Animation
                ========================== */}
                <style>{`
                    /* =================================
                       HEADER - LEFT
                    ================================== */

                    @keyframes certHeaderLeft {
                        from {
                            opacity: 0;
                            transform: translateX(-70px);
                        }

                        to {
                            opacity: 1;
                            transform: translateX(0);
                        }
                    }

                    /* =================================
                       HEADER - RIGHT
                    ================================== */

                    @keyframes certHeaderRight {
                        from {
                            opacity: 0;
                            transform: translateX(70px);
                        }

                        to {
                            opacity: 1;
                            transform: translateX(0);
                        }
                    }

                    /* =================================
                       CARD - LEFT
                    ================================== */

                    @keyframes certCardLeft {
                        from {
                            opacity: 0;
                            transform: translateX(-70px);
                        }

                        to {
                            opacity: 1;
                            transform: translateX(0);
                        }
                    }

                    /* =================================
                       CARD - RIGHT
                    ================================== */

                    @keyframes certCardRight {
                        from {
                            opacity: 0;
                            transform: translateX(70px);
                        }

                        to {
                            opacity: 1;
                            transform: translateX(0);
                        }
                    }

                    /* =================================
                       MODAL
                    ================================== */

                    @keyframes modalFadeIn {
                        from {
                            opacity: 0;
                            transform: scale(0.96);
                        }

                        to {
                            opacity: 1;
                            transform: scale(1);
                        }
                    }

                    /* =================================
                       HEADER ANIMATION CLASSES
                    ================================== */

                    .cert-header-left {
                        animation-name: certHeaderLeft;
                        animation-timing-function: ease-out;
                        animation-fill-mode: both;
                    }

                    .cert-header-right {
                        animation-name: certHeaderRight;
                        animation-timing-function: ease-out;
                        animation-fill-mode: both;
                    }

                    /* =================================
                       CARD ANIMATION CLASSES
                    ================================== */

                    .cert-card-left {
                        animation-name: certCardLeft;
                        animation-timing-function: ease-out;
                        animation-fill-mode: both;
                    }

                    .cert-card-right {
                        animation-name: certCardRight;
                        animation-timing-function: ease-out;
                        animation-fill-mode: both;
                    }

                    /* =================================
                       MODAL
                    ================================== */

                    .animate-modal {
                        animation: modalFadeIn 0.25s ease-out both;
                    }

                    /* =================================
                       IMAGE PROTECTION
                    ================================== */

                    .no-select {
                        user-select: none;
                        -webkit-user-select: none;
                        -moz-user-select: none;
                        -ms-user-select: none;
                    }

                    .protected-image {
                        -webkit-user-drag: none;
                        user-drag: none;
                        user-select: none;
                        -webkit-user-select: none;
                        pointer-events: none;
                    }

                    /* =================================
                       MOBILE
                    ================================== */

                    @media (max-width: 639px) {
                        .cert-header-left,
                        .cert-header-right {
                            transform: translateX(0);
                        }

                        .cert-card-left,
                        .cert-card-right {
                            transform: translateX(0);
                        }
                    }

                    /* =================================
                       REDUCED MOTION
                    ================================== */

                    @media (prefers-reduced-motion: reduce) {
                        .cert-header-left,
                        .cert-header-right,
                        .cert-card-left,
                        .cert-card-right,
                        .animate-modal {
                            animation: none !important;
                            opacity: 1 !important;
                            transform: none !important;
                        }
                    }
                `}</style>

                <div className="mx-auto w-full max-w-7xl">

                    {/* =================================================
                        SECTION HEADER
                    ================================================== */}
                    <div className="mb-6 w-full sm:mb-8 md:mb-10">

                        <h2
                            className={`
                                text-xl
                                font-bold
                                leading-tight
                                tracking-tight
                                text-gray-900
                                sm:text-2xl
                                md:text-3xl
                                lg:text-4xl
                                ${
                                    isVisible
                                        ? "cert-header-right"
                                        : "opacity-0"
                                }
                            `}
                            style={{
                                animationDelay: "0.16s",
                                animationDuration: "0.80s",
                            }}
                        >
                            Our Certifications
                        </h2>

                        <div className="mt-3 flex items-end justify-between gap-4 sm:mt-4">
                            <p
                                className={`
                                    max-w-2xl min-w-0 flex-1 text-xs leading-6 text-gray-600
                                    sm:text-sm sm:leading-6 md:text-base md:leading-7
                                    lg:text-[16px]
                                    ${isVisible ? "cert-header-left" : "opacity-0"}
                                `}
                                style={{
                                    animationDelay: "0.32s",
                                    animationDuration: "0.75s",
                                }}
                            >
                                Our certifications reflect our commitment to
                                transparency, compliance, quality, and professional
                                business practices.
                            </p>

                            {pageCount > 1 && (
                                <div className="flex shrink-0 items-center gap-2">
                                    <button
                                        type="button"
                                        aria-label="Previous certifications"
                                        onClick={() => setCurrentPage((page) => Math.max(0, page - 1))}
                                        disabled={currentPage === 0}
                                        className="flex h-10 w-10 items-center justify-center border border-[#2563EB] bg-[#2563EB] text-white transition hover:border-[#1D4ED8] hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="m15 18-6-6 6-6" />
                                        </svg>
                                    </button>
                                    <button
                                        type="button"
                                        aria-label="Next certifications"
                                        onClick={() => setCurrentPage((page) => Math.min(pageCount - 1, page + 1))}
                                        disabled={currentPage >= pageCount - 1}
                                        className="flex h-10 w-10 items-center justify-center border border-[#2563EB] bg-[#2563EB] text-white transition hover:border-[#1D4ED8] hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-5 w-5">
                                            <path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6" />
                                        </svg>
                                    </button>
                                </div>
                            )}
                        </div>
                    </div>

                    {/* =================================================
                        CERTIFICATION CARDS
                    ================================================== */}
                    <div
                        className="
                            grid
                            w-full
                            grid-cols-1
                            gap-5
                            sm:grid-cols-2
                            sm:gap-6
                            lg:grid-cols-6
                            lg:gap-7
                        "
                    >
                        {visibleCertifications.map(({ item, index, pageIndex }) => {
                            const animationClass =
                                index % 2 === 0
                                    ? "cert-card-left"
                                    : "cert-card-right";

                            return (
                                <div
                                    key={index}
                                    className={`
                                        group
                                        flex
                                        h-full
                                        flex-col
                                        overflow-hidden
                                        border
                                        border-gray-200
                                        bg-white
                                        shadow-sm
                                        transition-all
                                        duration-300
                                        hover:-translate-y-1
                                        hover:shadow-xl

                                        ${
                                            isVisible
                                                ? animationClass
                                                : "opacity-0"
                                        }

                                        lg:col-span-2

                                        ${
                                            index === 3
                                                ? "lg:col-start-2"
                                                : ""
                                        }

                                        ${
                                            index === 4
                                                ? "lg:col-start-4"
                                                : ""
                                        }
                                    `}
                                    style={{
                                        animationDelay: cardDelays[pageIndex],
                                        animationDuration:
                                            cardDurations[index],
                                    }}
                                >
                                    {/* =========================
                                        LOGO AREA
                                    ========================== */}
                                    <div
                                        className="
                                            relative
                                            flex
                                            min-h-[180px]
                                            items-center
                                            justify-center
                                            overflow-hidden
                                            bg-white
                                            px-5
                                            py-7
                                            no-select
                                            sm:min-h-[200px]
                                            sm:px-6
                                            sm:py-8
                                            md:min-h-[220px]
                                            lg:min-h-[210px]
                                            xl:min-h-[220px]
                                        "
                                        onContextMenu={preventContextMenu}
                                        onDragStart={preventDrag}
                                    >
                                        <img
                                            src={item.logo}
                                            alt={`${item.title} logo`}
                                            draggable="false"
                                            onContextMenu={preventContextMenu}
                                            onDragStart={preventDrag}
                                            className="
                                                protected-image
                                                h-24
                                                w-24
                                                object-contain
                                                transition-transform
                                                duration-300
                                                group-hover:scale-105
                                                sm:h-28
                                                sm:w-28
                                                md:h-32
                                                md:w-32
                                                lg:h-28
                                                lg:w-28
                                                xl:h-32
                                                xl:w-32
                                            "
                                        />

                                        {/* Protection Layer */}
                                        <div
                                            className="absolute inset-0 z-10"
                                            onContextMenu={preventContextMenu}
                                            onDragStart={preventDrag}
                                        />
                                    </div>

                                    {/* =========================
                                        CARD CONTENT
                                    ========================== */}
                                    <div
                                        className="
                                            flex
                                            flex-1
                                            flex-col
                                            border-t
                                            border-gray-100
                                            p-4
                                            sm:p-5
                                            md:p-6
                                        "
                                    >
                                        {/* Title */}
                                        <h3
                                            className="
                                                text-center
                                                text-base
                                                font-bold
                                                leading-6
                                                text-gray-900
                                                sm:text-lg
                                                md:text-xl
                                            "
                                        >
                                            {item.title}
                                        </h3>

                                        {/* Description */}
                                        <p
                                            className="
                                                mt-3
                                                flex-1
                                                text-xs
                                                leading-6
                                                text-gray-600
                                                sm:mt-4
                                                sm:text-sm
                                                sm:leading-7
                                            "
                                        >
                                            {item.description}
                                        </p>

                                        {/* =========================
                                            VIEW CERTIFICATE
                                        ========================== */}
                                        <div className="mt-5 sm:mt-6">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setSelectedCertificate(
                                                        item
                                                    )
                                                }
                                                className="
                                                    inline-flex
                                                    w-full
                                                    items-center
                                                    justify-center
                                                    bg-blue-600
                                                    px-4
                                                    py-2.5
                                                    text-[11px]
                                                    font-semibold
                                                    text-white
                                                    transition-all
                                                    duration-300
                                                    hover:bg-blue-700
                                                    active:bg-blue-800
                                                    focus:outline-none
                                                    focus:ring-2
                                                    focus:ring-blue-500
                                                    focus:ring-offset-2
                                                    sm:px-5
                                                    sm:py-3
                                                    sm:text-xs
                                                "
                                            >
                                                VIEW CERTIFICATE
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>
            </section>

            {/* =====================================================
                CERTIFICATE MODAL
            ====================================================== */}
            {selectedCertificate && (
                <div
                    className="
                        fixed
                        inset-0
                        z-[9999]
                        flex
                        items-center
                        justify-center
                        bg-black/80
                        p-3
                        sm:p-5
                        md:p-8
                    "
                    onClick={() => setSelectedCertificate(null)}
                    onContextMenu={preventContextMenu}
                >
                    {/* Modal Container */}
                    <div
                        className="
                            relative
                            flex
                            max-h-[95vh]
                            max-w-5xl
                            items-center
                            justify-center
                            overflow-hidden
                            bg-white
                            p-2
                            shadow-2xl
                            animate-modal
                            sm:p-3
                            md:p-4
                        "
                        onClick={(e) => e.stopPropagation()}
                        onContextMenu={preventContextMenu}
                    >
                        {/* Close Button */}
                        <button
                            type="button"
                            aria-label="Close certificate"
                            onClick={() => setSelectedCertificate(null)}
                            className="
                                absolute
                                right-2
                                top-2
                                z-30
                                flex
                                h-9
                                w-9
                                items-center
                                justify-center
                                bg-black/70
                                text-xl
                                font-bold
                                text-white
                                transition
                                hover:bg-red-600
                                focus:outline-none
                                sm:right-3
                                sm:top-3
                            "
                        >
                            ×
                        </button>

                        {/* Certificate Image */}
                        <div
                            className="
                                relative
                                max-h-[90vh]
                                max-w-full
                                overflow-hidden
                                no-select
                            "
                            onContextMenu={preventContextMenu}
                            onDragStart={preventDrag}
                        >
                            <img
                                src={selectedCertificate.certificate}
                                alt={`${selectedCertificate.title} certificate`}
                                draggable="false"
                                onContextMenu={preventContextMenu}
                                onDragStart={preventDrag}
                                className="
                                    protected-image
                                    block
                                    max-h-[88vh]
                                    max-w-full
                                    object-contain
                                "
                            />

                            {/* Image Protection Layer */}
                            <div
                                className="absolute inset-0 z-10"
                                onContextMenu={preventContextMenu}
                                onDragStart={preventDrag}
                            />
                        </div>
                    </div>
                </div>
            )}
        </>
    );
};

export default OurCertifications;
