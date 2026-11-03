
import { useEffect, useState } from "react";

import {
    FaShoppingCart,
    FaTruck,
    FaLock,
    FaPhoneAlt,
    FaUndoAlt,
    FaStar,
    FaShoppingBag,
} from "react-icons/fa";

import { Link } from "react-router-dom";

import image1 from "../../assets/Hero_Section/Hero_1-97kb.jpg";
import image2 from "../../assets/Hero_Section/Hero_2-99kb.jpg";
import image3 from "../../assets/Hero_Section/Hero_3-96kb.jpg";

const PRIMARY = "#2563EB";
const HeroSection = () => {
    const images = [image1, image2, image3];

    const [current, setCurrent] = useState(0);
    const [transition, setTransition] = useState(true);

    // ================= AUTO SLIDER =================
    useEffect(() => {
        const interval = setInterval(() => {
            setCurrent((prev) => prev + 1);
        }, 4000);

        return () => clearInterval(interval);
    }, []);

    // ================= INFINITE SLIDER =================
    useEffect(() => {
        if (current === images.length) {
            const timeout = setTimeout(() => {
                setTransition(false);
                setCurrent(0);
            }, 700);

            return () => clearTimeout(timeout);
        }

        setTransition(true);
    }, [current, images.length]);

    const sliderImages = [...images, images[0]];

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
                            <div
                                key={index}
                                className="
                                    h-full
                                    w-full
                                    min-w-full
                                    flex-shrink-0
                                "
                            >
                                <img
                                    src={image}
                                    alt={`Hero ${index + 1}`}
                                    className="
                                        block
                                        h-full
                                        w-full
                                        object-cover
                                    "
                                />
                            </div>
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
                            <FaShoppingCart style={{ color: PRIMARY }} />

                            <span>Online Shopping</span>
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
                                icon={<FaShoppingBag style={{ color: PRIMARY }} />}
                                text="Easy Shopping"
                            />

                            <Feature
                                icon={<FaTruck style={{ color: PRIMARY }} />}
                                text="Fast Delivery"
                            />

                            <Feature
                                icon={<FaLock style={{ color: PRIMARY }} />}
                                text="100% Secure Payment"
                            />

                            <Feature
                                icon={<FaPhoneAlt style={{ color: PRIMARY }} />}
                                text="24/7 Customer Support"
                            />

                            <Feature
                                icon={<FaUndoAlt style={{ color: PRIMARY }} />}
                                text="Easy Return Policy"
                            />

                            <Feature
                                icon={<FaStar style={{ color: PRIMARY }} />}
                                text="Trusted Quality Products"
                            />

                        </div>
                    </div>

                    {/* ================= SHOP NOW ================= */}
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
                                Shop Now
                            </button>
                        </Link>
                    </div>
                </div>
            </div>
        </section>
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
