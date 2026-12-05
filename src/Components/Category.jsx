
import { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import {
    DEFAULT_CATEGORIES,
    mergeWithDefaults,
} from "../utils/categories";

import ButtonImage from "../assets/Category Images/jpeg-optimizer_Assorted Buttons on White Background.png";
import StickerImage from "../assets/Category Images/jpeg-optimizer_Barcode Sticker Collection Grid.png";
import MetalItemImage from "../assets/Category Images/jpeg-optimizer_Polished Metal Hardware Collection.png";
import RingSliderImage from "../assets/Category Images/jpeg-optimizer_Assorted Strap Slider Hardware Grid.png";
import SatinTapeImage from "../assets/Category Images/jpeg-optimizer_Vibrant Satin Ribbon Collection.png";
import PlasticClipImage from "../assets/Category Images/jpeg-optimizer_Colorful Plastic Clip Assortment on White.png";
import TwillTapeImage from "../assets/Category Images/jpeg-optimizer_Colorful Twill Tape Collection.png";
import NonWovenImage from "../assets/Category Images/jpeg-optimizer_White Nonwoven Interlining Fabric Roll.png";
import TissuePaperImage from "../assets/Category Images/jpeg-optimizer_Vibrant Tissue Paper Collection.png";
import HeatTransferImage from "../assets/Category Images/jpeg-optimizer_Vibrant Heat Transfer Vinyl Collage.png";
import HangTagImage from "../assets/Category Images/jpeg-optimizer_Variety of Clothing Hang Tags.png";
import SilicaGelImage from "../assets/Category Images/jpeg-optimizer_Silica Gel Packets and Beads Collection.png";
import PULeatherImage from "../assets/Category Images/jpeg-optimizer_Rolled Cognac PU Leather with Dark Backing.png";
import JacquardElasticImage from "../assets/Category Images/jpeg-optimizer_Jacquard Elastic Ribbon Collection.png";
import ElasticImage from "../assets/Category Images/jpeg-optimizer_Elastic Bands and Trims Collection.png";
import LabelImage from "../assets/Category Images/jpeg-optimizer_Colorful Woven Labels Flat Lay.png";
import PrintedPolyImage from "../assets/Category Images/jpeg-optimizer_Colorful Printed Fabric Rolls and Ribbons.png";
import PomPomImage from "../assets/Category Images/jpeg-optimizer_Colorful Pom-Pom Craft Supply Display.png";
import AssortedGarmentHardwareImage from "../assets/Category Images/jpeg-optimizer_Assorted Garment Hardware Collection.png";
import MobilonTapeImage from "../assets/Category Images/jpeg-optimizer_Woven Tape Roll Collection.png";

// ================= PRIMARY COLOR =================
const PRIMARY = "#2563EB";
const PRIMARY_HOVER = "#1D4ED8";

const API_BASE =
    typeof window !== "undefined" && window.location.hostname === "localhost"
        ? "https://koly-server-umber.vercel.app"
        : (import.meta.env.VITE_API_URL || "https://koly-server-umber.vercel.app");

// ================= CACHE CATEGORIES =================
const getCachedCategories = () => {
    try {
        const stored = localStorage.getItem("catalog_categories_cache");
        return stored
            ? mergeWithDefaults(JSON.parse(stored))
            : DEFAULT_CATEGORIES;
    } catch {
        return DEFAULT_CATEGORIES;
    }
};

// ================= CATEGORY COMPONENT =================
const Category = () => {
    const [categories, setCategories] = useState(getCachedCategories);
    const [loading, setLoading] = useState(false);

    const categoryImages = {
        "PU Leather (TPU)": PULeatherImage,
        "Non Woven Interlining": NonWovenImage,
        "Metal Item": MetalItemImage,
        "Plastic Item": AssortedGarmentHardwareImage,
        "Printed Poly": PrintedPolyImage,
        "Jacquard Elastic": JacquardElasticImage,
        Button: ButtonImage,
        Elastic: ElasticImage,
        "Hang Tag": HangTagImage,
        "Heat Transfer": HeatTransferImage,
        Label: LabelImage,
        "Mobilon Tape": MobilonTapeImage,
        "Plastic Clip": PlasticClipImage,
        "Pom Pom": PomPomImage,
        "Ring Slider": RingSliderImage,
        "Satin Tape": SatinTapeImage,
        "Silica Gel": SilicaGelImage,
        Sticker: StickerImage,
        "Tissue Paper": TissuePaperImage,
        "Twill Tape": TwillTapeImage,
    };

    // ================= FETCH DATA =================
    useEffect(() => {
        let active = true;

        axios
            .get(`${API_BASE}/categories`)
            .then((res) => {
                if (active && res?.data?.categories?.length > 0) {
                    const merged = mergeWithDefaults(res.data.categories);
                    setCategories(merged);

                    try {
                        localStorage.setItem(
                            "catalog_categories_cache",
                            JSON.stringify(merged)
                        );
                    } catch {
                        // Category display still works when local storage is unavailable.
                    }
                }
            })
            .catch((error) => console.error("CATEGORY ERROR:", error))
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, []);

    const skeletonCategories = Array.from({ length: 6 });

    // Duplicate categories for infinite marquee
    const marqueeCategories = [...categories, ...categories];

    return (
        <section className="w-full px-3 py-4 sm:px-4 md:px-6 lg:px-8">
            <div className="mx-auto w-full max-w-7xl">

                {/* ================= HEADER ================= */}
                <div
                    className="
                        mb-5
                        flex
                        items-end
                        justify-between
                        gap-4
                        sm:mb-6
                    "
                >
                    <div>
                        <h2
                            className="
                                text-xl
                                font-bold
                                text-black
                                sm:text-2xl
                            "
                        >
                            Popular Categories
                        </h2>

                        <p
                            className="
                                mt-1
                                text-xs
                                text-gray-500
                                sm:text-sm
                            "
                        >
                            Find your perfect product in just one click.
                        </p>
                    </div>

                    {/* ================= VIEW ALL ================= */}
                    <Link
                        to="/all-products"
                        className="
                            shrink-0
                            text-xs
                            font-medium
                            transition-colors
                            duration-300
                            sm:text-sm
                        "
                        style={{ color: PRIMARY }}
                        onMouseEnter={(e) => {
                            e.currentTarget.style.color = PRIMARY_HOVER;
                        }}
                        onMouseLeave={(e) => {
                            e.currentTarget.style.color = PRIMARY;
                        }}
                    >
                        View All
                    </Link>
                </div>

                {/* ================= LOADING ================= */}
                {loading ? (
                    <div
                        className="
                            flex
                            gap-3
                            overflow-hidden
                            sm:gap-4
                        "
                    >
                        {skeletonCategories.map((_, index) => (
                            <div
                                key={index}
                                className="
                                    h-[185px]
                                    w-[160px]
                                    shrink-0
                                    animate-pulse
                                    border
                                    border-gray-200
                                    bg-white
                                    px-3
                                    py-3
                                    sm:h-[192px]
                                    sm:w-[195px]
                                    sm:px-4
                                    sm:py-4
                                "
                            >
                                {/* Image Skeleton */}
                                <div
                                    className="
                                        flex
                                        h-[110px]
                                        items-center
                                        justify-center
                                        sm:h-[115px]
                                    "
                                >
                                    <div
                                        className="
                                            h-[90px]
                                            w-[120px]
                                            bg-gray-200
                                            sm:h-[100px]
                                            sm:w-[140px]
                                        "
                                    />
                                </div>

                                {/* Name Skeleton */}
                                <div
                                    className="
                                        mx-auto
                                        mt-2
                                        h-4
                                        w-24
                                        bg-gray-200
                                        sm:w-28
                                    "
                                />

                            </div>
                        ))}
                    </div>
                ) : categories.length > 0 ? (

                    /* ================= MARQUEE ================= */
                    <div className="relative w-full overflow-hidden">
                        <div
                            className="
                                category-marquee
                                flex
                                w-max
                                gap-3
                                sm:gap-4
                            "
                        >
                            {marqueeCategories.map(
                                (category, index) => {
                                    const image = categoryImages[category];

                                    return (
                                        <Link
                                            to="/all-products"
                                            key={`${category}-${index}`}
                                            className="
                                                group
                                                flex
                                                flex-col
                                                h-[185px]
                                                w-[160px]
                                                shrink-0
                                                border
                                                bg-white
                                                px-3
                                                py-3
                                                text-center
                                                shadow-sm
                                                transition-all
                                                duration-300
                                                hover:shadow-lg
                                                sm:h-[192px]
                                                sm:w-[195px]
                                                sm:px-4
                                                sm:py-4
                                            "
                                            style={{
                                                borderColor: PRIMARY,
                                            }}
                                        >
                                            {/* Image */}
                                            <div
                                                className="
                                                    flex
                                                    min-h-0
                                                    flex-1
                                                    items-center
                                                    justify-center
                                                "
                                            >
                                                {image && (
                                                    <img
                                                        src={image}
                                                        alt={category}
                                                        className="
                                                            h-[100px]
                                                            w-[135px]
                                                            max-h-full
                                                            max-w-full
                                                            object-contain
                                                            transition-transform
                                                            duration-300
                                                            group-hover:scale-105
                                                            sm:h-[110px]
                                                            sm:w-[155px]
                                                        "
                                                    />
                                                )}
                                            </div>

                                            {/* Category Name */}
                                            <h3
                                                className="
                                                    mt-auto
                                                    flex
                                                    h-8
                                                    items-center
                                                    justify-center
                                                    truncate
                                                    text-xs
                                                    font-semibold
                                                    text-black
                                                    sm:text-sm
                                                "
                                            >
                                                {category}
                                            </h3>

                                        </Link>
                                    );
                                }
                            )}
                        </div>
                    </div>
                ) : (

                    /* ================= EMPTY ================= */
                    <p className="py-10 text-center text-sm text-gray-500">
                        No categories found.
                    </p>
                )}
            </div>

            {/* ================= MARQUEE ANIMATION ================= */}
            <style>{`
                .category-marquee {
                    animation: categoryScroll 50s linear infinite;
                }

                .category-marquee:hover {
                    animation-play-state: paused;
                }

                @keyframes categoryScroll {
                    from {
                        transform: translateX(0);
                    }

                    to {
                        transform: translateX(calc(-50% - 6px));
                    }
                }
            `}</style>
        </section>
    );
};

export default Category;
