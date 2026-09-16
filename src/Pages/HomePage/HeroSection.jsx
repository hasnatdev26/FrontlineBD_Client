import { useEffect, useState } from "react";

import {
    FaShoppingCart,
    FaMoneyBillWave,
    FaTruck,
    FaLock,
    FaPhoneAlt,
    FaUndoAlt,
    FaStar,
    FaShoppingBag,
} from "react-icons/fa";

import { Link } from "react-router-dom";

import image1 from "../../assets/Hero_Section/Hero_1.png";
import image2 from "../../assets/Hero_Section/Hero_2.png";
import image3 from "../../assets/Hero_Section/Hero_3.png";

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
                            border-[#498520]
                            bg-white
                            p-3
                        "
                    >
                        <h3
                            className="
                                flex
                                items-center
                                gap-2
                                text-sm
                                font-semibold
                                text-[#498520]
                            "
                        >
                            <FaShoppingCart className="text-[#498520]" />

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
                            border-[#498520]
                            bg-white
                            p-2
                            text-xs
                        "
                    >
                        <div className="flex h-full flex-col justify-between gap-1.5">
                            <Feature
                                icon={
                                    <FaShoppingBag  className="text-[#498520]" />
                                }
                                text="Easy Shopping"
                            />

                            <Feature
                                icon={
                                    <FaTruck className="text-[#498520]" />
                                }
                                text="Fast Delivery"
                            />

                            <Feature
                                icon={
                                    <FaLock className="text-[#498520]" />
                                }
                                text="100% Secure Payment"
                            />

                            <Feature
                                icon={
                                    <FaPhoneAlt className="text-[#498520]" />
                                }
                                text="24/7 Customer Support"
                            />

                            <Feature
                                icon={
                                    <FaUndoAlt className="text-[#498520]" />
                                }
                                text="Easy Return Policy"
                            />

                            <Feature
                                icon={
                                    <FaStar className="text-[#498520]" />
                                }
                                text="Trusted Quality Products"
                            />
                        </div>
                    </div>

                    {/* ================= SHOP NOW ================= */}
                    <div
                        className="
                            shrink-0
                            border
                            border-[#498520]
                            bg-white
                            p-2
                        "
                    >
                        <Link
                            to="/all-products"
                            className="block w-full"
                        >
                            <button
                                type="button"
                                className="
                                    w-full
                                    bg-[#498520]
                                    py-2.5
                                    text-xs
                                    font-semibold
                                    text-white
                                    transition
                                    hover:bg-[#3d701b]
                                "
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
                border-[#498520]/30
                px-2
                py-1.5
            "
        >
            <span className="shrink-0 text-[#498520]">
                {icon}
            </span>

            <span className="truncate text-gray-700">
                {text}
            </span>
        </div>
    );
};

export default HeroSection;