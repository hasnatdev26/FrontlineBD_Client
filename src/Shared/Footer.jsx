import { NavLink } from "react-router-dom";

import logo from "../../src/assets/Logo/logo.png";

const PRIMARY = "#498520";

const Footer = () => {
    const quickLinks = [
        { name: "Home", path: "/" },
        { name: "Products", path: "/all-products" },
        { name: "About", path: "/about" },
        { name: "Contact", path: "/contact-us" },
    ];

    const contactInfo = [
        {
            type: "address",
            icon: (
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-[18px] w-[18px]"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0Z"
                    />
                    <circle cx="12" cy="10" r="3" />
                </svg>
            ),
            text: "Wittener Str. 148, 44575 Castrop-Rauxel, Germany",
        },

        {
            type: "phone",
            icon: (
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-[18px] w-[18px]"
                >
                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z"
                    />
                </svg>
            ),
            text: "+49 176 21496590",
            href: "tel:+4917621496590",
        },

        {
            type: "email",
            icon: (
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-[18px] w-[18px]"
                >
                    <rect
                        x="3"
                        y="5"
                        width="18"
                        height="14"
                        rx="2"
                    />

                    <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="m3 7 9 6 9-6"
                    />
                </svg>
            ),
            text: "info@kolystore.com",
            href: "mailto:info@kolystore.com",
        },
    ];

    const socialLinks = [
        {
            name: "Facebook",
            href: "https://www.facebook.com/profile.php?id=61575431671174",
            icon: (
                <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-[18px] w-[18px]"
                >
                    <path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.77-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12Z" />
                </svg>
            ),
        },

        {
            name: "Instagram",
            href: "#",
            icon: (
                <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="h-[18px] w-[18px]"
                >
                    <rect
                        x="3"
                        y="3"
                        width="18"
                        height="18"
                        rx="5"
                    />

                    <circle cx="12" cy="12" r="4" />

                    <circle
                        cx="17.5"
                        cy="6.5"
                        r="1"
                        fill="currentColor"
                        stroke="none"
                    />
                </svg>
            ),
        },

        {
            name: "LinkedIn",
            href: "#",
            icon: (
                <svg
                    viewBox="0 0 24 24"
                    fill="currentColor"
                    className="h-[18px] w-[18px]"
                >
                    <path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14ZM8.34 18.34V10.1H5.67v8.24h2.67ZM7 8.94a1.55 1.55 0 1 0 0-3.1 1.55 1.55 0 0 0 0 3.1Zm11.34 9.4v-4.52c0-2.42-1.29-3.55-3.02-3.55-1.39 0-2.01.77-2.36 1.3v-1.11H10.3c.03.7 0 8.24 0 8.24h2.67v-4.6c0-.25.02-.5.09-.68.2-.5.66-1.03 1.42-1.03.99 0 1.39.76 1.39 1.87v4.44h2.67Z" />
                </svg>
            ),
        },
    ];

    return (
        <footer className="w-full border-t border-gray-200 bg-white pb-[70px] sm:pb-[74px] lg:pb-0">
            <div className="mx-auto w-full max-w-7xl px-4 sm:px-0">
                <div className="py-10 sm:py-12">

                    <div className="grid grid-cols-1 gap-10 text-left sm:grid-cols-3 sm:gap-8">

                        {/* BRAND */}
                        <div className="flex flex-col items-start">

                            <NavLink
                                to="/"
                                className="flex w-fit items-center"
                            >
                                <img
                                    src={logo}
                                    alt="KolyStore Logo"
                                    className="h-14 w-auto object-contain"
                                />
                            </NavLink>

                            <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-600">
                                Quality products, reliable service, and a
                                seamless shopping experience — every step
                                of the way.
                            </p>

                            {/* SOCIAL LINKS */}
                            <div className="mt-5 flex items-center gap-3">

                                {socialLinks.map((social) => (
                                    <a
                                        key={social.name}
                                        href={social.href}
                                        target={
                                            social.href !== "#"
                                                ? "_blank"
                                                : undefined
                                        }
                                        rel={
                                            social.href !== "#"
                                                ? "noopener noreferrer"
                                                : undefined
                                        }
                                        aria-label={social.name}
                                        className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#498520] text-white transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#3d701b]"
                                    >
                                        {social.icon}
                                    </a>
                                ))}

                            </div>
                        </div>

                        {/* QUICK LINKS */}
                        <div>
                            <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-900">
                                Quick Links
                            </h3>

                            <ul className="mt-4 flex flex-col gap-3">

                                {quickLinks.map((link) => (
                                    <li key={link.path}>

                                        <NavLink
                                            to={link.path}
                                            className={({ isActive }) =>
                                                `text-sm transition-all duration-200 ${
                                                    isActive
                                                        ? "font-semibold text-[#498520]"
                                                        : "font-medium text-gray-600 hover:text-[#498520]"
                                                }`
                                            }
                                        >
                                            {link.name}
                                        </NavLink>

                                    </li>
                                ))}

                            </ul>
                        </div>

                        {/* CONTACT */}
                        <div>

                            <h3 className="text-sm font-semibold uppercase tracking-wide text-gray-900">
                                Contact Us
                            </h3>

                            <ul className="mt-4 flex flex-col gap-4">

                                {contactInfo.map((item, index) => (
                                    <li
                                        key={index}
                                        className="flex items-start gap-3 text-left text-sm text-gray-600"
                                    >

                                        <span
                                            className="mt-0.5 flex h-[18px] w-[18px] shrink-0 items-center justify-center"
                                            style={{
                                                color: PRIMARY,
                                            }}
                                        >
                                            {item.icon}
                                        </span>

                                        {item.href ? (
                                            <a
                                                href={item.href}
                                                className="min-w-0 leading-6 transition-colors duration-200 hover:text-[#498520]"
                                            >
                                                {item.text}
                                            </a>
                                        ) : (
                                            <span className="min-w-0 leading-6">
                                                {item.text}
                                            </span>
                                        )}

                                    </li>
                                ))}

                            </ul>

                        </div>
                    </div>

                    {/* COPYRIGHT + DEVELOPER */}
                    <div className="mt-10 border-t border-gray-100 pt-6 text-center">

                        <p className="text-xs text-gray-500 sm:text-sm">
                            &copy; {new Date().getFullYear()} KolyStore.
                            All rights reserved.
                        </p>

                        <p className="mt-2 text-xs text-gray-500 sm:text-sm">
                            Developed by{" "}
                            <a
                                href="https://www.facebook.com/profile.php?id=61575431671174"
                                target="_blank"
                                rel="noopener noreferrer"
                                className="font-semibold text-[#498520] transition-colors duration-200 hover:text-[#3d701b] hover:underline"
                            >
                                Hasnat Evan
                            </a>
                        </p>

                    </div>

                </div>
            </div>
        </footer>
    );
};

export default Footer;