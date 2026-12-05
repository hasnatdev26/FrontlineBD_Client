
import { useEffect, useState } from "react";
import axios from "axios";

import {
    FaIndustry,
    FaBoxes,
    FaCheck,
    FaPhoneAlt,
    FaHandshake,
    FaStar,
} from "react-icons/fa";

import { Link } from "react-router-dom";

const PRIMARY = "#2563EB";

const API_BASE =
    typeof window !== "undefined" && window.location.hostname === "localhost"
        ? "https://koly-server-umber.vercel.app"
        : (import.meta.env.VITE_API_URL || "https://koly-server-umber.vercel.app");

const resolveImageUrl = (value) => {
    if (!value) return "";

    if (
        value.startsWith("http://") ||
        value.startsWith("https://") ||
        value.startsWith("data:")
    ) {
        return value;
    }

    return `${API_BASE}${value.startsWith("/") ? value : `/${value}`}`;
};

let cachedHeroImages = [];

const HeroSection = () => {
    const [images, setImages] = useState(cachedHeroImages);
    const [bannersLoaded, setBannersLoaded] = useState(
        cachedHeroImages.length > 0
    );

    const [current, setCurrent] = useState(0);
    const [transition, setTransition] = useState(true);

    // ================= LOAD MANAGED BANNERS =================
    useEffect(() => {
        let active = true;

        let lastKey = cachedHeroImages.join("|");

        let channel = null;

        const applyBanners = (hero) => {
            const managedImages = hero
                .map((banner) => resolveImageUrl(banner.image))
                .filter(Boolean);

            const key = managedImages.join("|");

            if (key === lastKey) return;

            lastKey = key;

            cachedHeroImages = managedImages;

            setImages(managedImages);
            setCurrent(0);
        };

        const loadBanners = async () => {
            try {
                const response = await axios.get(`${API_BASE}/banners`);

                if (!active) return;

                const hero = Array.isArray(response.data?.hero)
                    ? response.data.hero
                    : [];

                applyBanners(hero);
            } catch (error) {
                console.error("Hero banners error:", error);
            } finally {
                if (active) setBannersLoaded(true);
            }
        };

        loadBanners();

        const pollInterval = setInterval(loadBanners, 10000);

        window.addEventListener("bannersChanged", loadBanners);

        if (typeof BroadcastChannel !== "undefined") {
            channel = new BroadcastChannel("kolystore-banners");

            channel.onmessage = (event) => {
                if (event.data?.type === "bannersChanged") {
                    loadBanners();
                }
            };
        }

        return () => {
            active = false;
            clearInterval(pollInterval);
            window.removeEventListener("bannersChanged", loadBanners);

            if (channel) channel.close();
        };
    }, []);

    // ================= AUTO SLIDER =================
    useEffect(() => {
        if (images.length <= 1) return;

        const interval = setInterval(() => {
            setCurrent((prev) => prev + 1);
        }, 4000);

        return () => clearInterval(interval);
    }, [images.length]);

    // ================= INFINITE SLIDER =================
    useEffect(() => {
        if (images.length <= 1) {
            const frameId = requestAnimationFrame(() => setTransition(true));
            return () => cancelAnimationFrame(frameId);
        }

        if (current >= images.length) {
            const timeout = setTimeout(() => {
                setTransition(false);
                setCurrent(0);
            }, 700);

            return () => clearTimeout(timeout);
        }

        const frameId = requestAnimationFrame(() => setTransition(true));
        return () => cancelAnimationFrame(frameId);
    }, [current, images.length]);

    const sliderImages =
        images.length > 1 ? [...images, images[0]] : images;

    // ================= PRELOAD FIRST BANNER =================
    useEffect(() => {
        if (!images[0]) return;

        const link = document.createElement("link");
        link.rel = "preload";
        link.as = "image";
        link.href = images[0];
        document.head.appendChild(link);

        return () => link.remove();
    }, [images]);

    if (!bannersLoaded) {
        return (
            <section className="w-full px-2 pt-2 sm:px-4 sm:pt-4">
                <div className="mx-auto grid w-full max-w-7xl grid-cols-1 items-stretch gap-3 lg:h-[420px] lg:grid-cols-5">
                    <div className="aspect-[16/7] w-full animate-pulse bg-gray-200 lg:col-span-4 lg:aspect-auto lg:h-full" />

                    <div className="hidden flex-col gap-2 lg:col-span-1 lg:flex">
                        <div className="h-12 shrink-0 animate-pulse bg-gray-200" />
                        <div className="min-h-0 flex-1 animate-pulse bg-gray-200" />
                        <div className="h-10 shrink-0 animate-pulse bg-gray-200" />
                    </div>
                </div>
            </section>
        );
    }

    if (images.length === 0) {
        return null;
    }

    return (
        <section className="w-full px-2 pt-2 sm:px-4 sm:pt-4">
            <div
                className="
                    mx-auto
                    grid
                    w-full
                    max-w-7xl
                    grid-cols-1
                    items-stretch
                    gap-3
                    lg:grid-cols-5
                    lg:h-[420px]
                "
            >
                {/* ================= SLIDER ================= */}
                <div
                    className="
                        w-full
                        overflow-hidden
                        aspect-[16/7]
                        sm:aspect-[16/7]
                        md:aspect-[16/7]
                        lg:col-span-4
                        lg:aspect-auto
                        lg:h-full
                    "
                >
                    <div
                        className={`flex h-full w-full ${
                            transition
                                ? "transition-transform duration-700 ease-in-out"
                                : ""
                        }`}
                        style={{
                            transform: `translateX(-${current * 100}%)`,
                        }}
                    >
                        {sliderImages.map((image, index) => (
                            <HeroSlide
                                key={index}
                                src={image}
                                alt={`Hero ${index + 1}`}
                                priority={index === 0}
                            />
                        ))}
                    </div>
                </div>

                {/* ================= INFO BOX ================= */}
                <div
                    className="
                        hidden
                        h-full
                        min-h-0
                        flex-col
                        gap-2
                        lg:col-span-1
                        lg:flex
                    "
                >
                    {/* ================= TITLE ================= */}
                    <div
                        className="
                            shrink-0
                            border
                            bg-white
                            p-3
                        "
                        style={{ borderColor: PRIMARY }}
                    >
                        <h3
                            className="
                                flex
                                items-center
                                gap-2
                                text-sm
                                font-semibold
                            "
                            style={{ color: PRIMARY }}
                        >
                            <FaIndustry style={{ color: PRIMARY }} />

                            <span>Front Line BD</span>
                        </h3>
                    </div>

                    {/* ================= FEATURES ================= */}
                    <div
                        className="
                            min-h-0
                            flex-1
                            overflow-hidden
                            border
                            bg-white
                            p-2
                            text-xs
                        "
                        style={{ borderColor: PRIMARY }}
                    >
                        <div className="flex h-full flex-col justify-between gap-1.5">

                            <Feature
                                icon={<FaBoxes style={{ color: PRIMARY }} />}
                                text="Garment Accessories"
                            />

                            <Feature
                                icon={<FaIndustry style={{ color: PRIMARY }} />}
                                text="Manufacturer & Supplier"
                            />

                            <Feature
                                icon={<FaCheck style={{ color: PRIMARY }} />}
                                text="Quality-Focused Products"
                            />

                            <Feature
                                icon={<FaPhoneAlt style={{ color: PRIMARY }} />}
                                text="Business Inquiry Support"
                            />

                            <Feature
                                icon={<FaHandshake style={{ color: PRIMARY }} />}
                                text="Business Partnerships"
                            />

                            <Feature
                                icon={<FaStar style={{ color: PRIMARY }} />}
                                text="Reliable Supply"
                            />

                        </div>
                    </div>

                    {/* ================= EXPLORE PRODUCTS ================= */}
                    <div
                        className="
                            shrink-0
                            border
                            bg-white
                            p-2
                        "
                        style={{ borderColor: PRIMARY }}
                    >
                        <Link
                            to="/all-products"
                            className="block w-full"
                        >
                            <button
                                type="button"
                                className="
                                    w-full
                                    py-2.5
                                    text-xs
                                    font-semibold
                                    text-white
                                    transition
                                    hover:opacity-90
                                "
                                style={{ backgroundColor: PRIMARY }}
                            >
                                Explore Products
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
};

/* ================= HERO SLIDE ================= */

const HeroSlide = ({ src, alt, priority }) => {
    const [loaded, setLoaded] = useState(false);

    return (
        <div className="h-full w-full min-w-full flex-shrink-0">
            <img
                src={src}
                alt={alt}
                loading="eager"
                fetchPriority={priority ? "high" : "auto"}
                decoding="async"
                onLoad={() => setLoaded(true)}
                className={`
                    block
                    h-full
                    w-full
                    object-cover
                    ${loaded ? "" : "animate-pulse bg-gray-200"}
                `}
            />
        </div>
    );
};

/* ================= FEATURE COMPONENT ================= */

const Feature = ({ icon, text }) => {
    return (
        <div
            className="
                flex
                min-h-[40px]
                items-center
                gap-2
                border
                px-2
                py-1.5
            "
            style={{ borderColor: `${PRIMARY}4D` }}
        >
            <span className="shrink-0" style={{ color: PRIMARY }}>
                {icon}
            </span>

            <span className="truncate text-gray-700">
                {text}
            </span>
        </div>
    );
};

export default HeroSection;
