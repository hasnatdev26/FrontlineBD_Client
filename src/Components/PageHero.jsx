
import { Link } from "react-router-dom";

import desktopImage from "../../src/assets/PageHero/pagehero.png";
import mobileImage from "../../src/assets/PageHero/mobilehero.png";

const PageHero = ({ title = "Page Title" }) => {
    return (
        <section className="relative w-full overflow-hidden">
            {/* Hero */}
            <div
                className="
                    relative
                    w-full
                    aspect-[16/5]
                    min-h-[180px]
                    sm:min-h-[210px]
                    md:min-h-[250px]
                    lg:min-h-[280px]
                "
            >
                {/* Responsive Image */}
                <picture>
                    {/* Mobile */}
                    <source
                        media="(max-width: 767px)"
                        srcSet={mobileImage}
                    />

                    {/* Desktop + Tablet */}
                    <img
                        src={desktopImage}
                        alt={title}
                        className="
                            absolute
                            inset-0
                            h-full
                            w-full
                            object-cover
                            object-center
                        "
                    />
                </picture>

                {/* =================================
                    MOBILE - DULL / DARK IMAGE
                ================================== */}
                <div
                    className="
                        absolute
                        inset-0
                        bg-black/40
                        md:hidden
                    "
                ></div>

                {/* =================================
                    DESKTOP - NORMAL DULL IMAGE
                ================================== */}
                <div
                    className="
                        absolute
                        inset-0
                        hidden
                        bg-black/20
                        md:block
                    "
                ></div>

                {/* =================================
                    MOBILE TOP SHADOW
                ================================== */}
                <div
                    className="
                        absolute
                        inset-x-0
                        top-0
                        h-[40%]
                        bg-gradient-to-b
                        from-black/60
                        via-black/25
                        to-transparent
                        md:hidden
                    "
                ></div>

                {/* =================================
                    DESKTOP TOP SHADOW
                ================================== */}
                <div
                    className="
                        absolute
                        inset-x-0
                        top-0
                        hidden
                        h-[30%]
                        bg-gradient-to-b
                        from-black/35
                        via-black/15
                        to-transparent
                        md:block
                    "
                ></div>

                {/* Content */}
                <div
                    className="
                        absolute
                        inset-0
                        z-10
                        flex
                        flex-col
                        items-center
                        justify-center
                        px-4
                        text-center
                    "
                >
                    {/* Page Title */}
                    <h1
                        className="
                            text-2xl
                            font-bold
                            tracking-wide
                            text-white
                            drop-shadow-[0_4px_12px_rgba(0,0,0,1)]
                            sm:text-3xl
                            md:text-5xl
                            lg:text-6xl
                        "
                        style={{
                            fontFamily: "'Playfair Display', serif",
                        }}
                    >
                        {title}
                    </h1>

                    {/* Breadcrumb */}
                    <div
                        className="
                            mt-2
                            flex
                            items-center
                            justify-center
                            gap-2
                            text-xs
                            sm:mt-3
                            sm:text-sm
                            md:text-base
                        "
                    >
                        <Link
                            to="/"
                            className="
                                font-medium
                                text-white
                                drop-shadow-[0_2px_7px_rgba(0,0,0,1)]
                                transition-all
                                duration-300
                                hover:text-[#2563EB]
                            "
                        >
                            Home
                        </Link>

                        <span
                            className="
                                text-white/90
                                drop-shadow-[0_2px_7px_rgba(0,0,0,1)]
                            "
                        >
                            →
                        </span>

                        <span
                            className="
                                font-medium
                                text-white
                                drop-shadow-[0_2px_7px_rgba(0,0,0,1)]
                            "
                        >
                            {title}
                        </span>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default PageHero;

