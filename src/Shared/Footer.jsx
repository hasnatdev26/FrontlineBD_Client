
import { NavLink, useLocation } from "react-router-dom";
import logo from "../../src/assets/Logo/logo.png";

const PRIMARY = "#2563EB";

const Footer = () => {
  const { pathname } = useLocation();
  const isHomePage = pathname === "/";

  const quickLinks = [
    { name: "Home", path: "/" },
    { name: "Products", path: "/all-products" },
    { name: "About", path: "/about" },
    { name: "Gallery", path: "/gallery" },
    { name: "Contact", path: "/contact-us" },
  ];

  const contactInfo = [
    {
      type: "address",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-[18px] w-[18px]">
          <path strokeLinecap="round" strokeLinejoin="round" d="M21 10c0 7-9 13-9 13S3 17 3 10a9 9 0 1 1 18 0Z" />
          <circle cx="12" cy="10" r="3" />
        </svg>
      ),
      text: "124, Sk. Mujib Road, (1st Floor) Agrabad, Chittagong.",
    },
    {
      type: "phone",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-[18px] w-[18px]">
          <path strokeLinecap="round" strokeLinejoin="round" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
        </svg>
      ),
      text: "+8801830226281",
      href: "tel:+8801830226281",
    },
    {
      type: "phone",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-[18px] w-[18px]">
          <path strokeLinecap="round" strokeLinejoin="round" d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
        </svg>
      ),
      text: "+8801815814145",
      href: "tel:+8801815814145",
    },
    {
      type: "email",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-[18px] w-[18px]">
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path strokeLinecap="round" strokeLinejoin="round" d="m3 7 9 6 9-6" />
        </svg>
      ),
      text: "info@frontlinebd.net",
      href: "mailto:info@frontlinebd.net",
    },
  ];

  const socialLinks = [
    {
      name: "Website",
      href: "https://frontlinebd.net/#",
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-[18px] w-[18px]">
          <circle cx="12" cy="12" r="10" />
          <path strokeLinecap="round" strokeLinejoin="round" d="M2 12h20M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10Z" />
        </svg>
      ),
    },
    {
      name: "WhatsApp",
      href: "https://wa.me/8801830226281",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]">
          <path d="M20.52 3.48A11.8 11.8 0 0 0 12.13 0C5.6 0 .28 5.32.28 11.85c0 2.09.55 4.13 1.59 5.93L.2 24l6.37-1.67a11.83 11.83 0 0 0 5.56 1.39h.01c6.53 0 11.85-5.32 11.85-11.85 0-3.17-1.23-6.15-3.47-8.39ZM12.14 21.7a9.83 9.83 0 0 1-5.01-1.37l-.36-.21-3.78.99 1.01-3.69-.23-.38a9.81 9.81 0 1 1 8.37 4.66Zm5.39-7.35c-.29-.15-1.72-.85-1.99-.95-.27-.1-.46-.15-.66.15-.19.29-.76.95-.93 1.14-.17.2-.34.22-.63.07-.29-.15-1.23-.45-2.34-1.44-.86-.77-1.44-1.72-1.61-2.01-.17-.29-.02-.45.13-.6.13-.13.29-.34.44-.51.15-.17.19-.29.29-.49.1-.2.05-.37-.02-.51-.07-.15-.66-1.59-.9-2.17-.24-.57-.48-.49-.66-.5h-.56c-.2 0-.51.07-.78.37-.27.29-1.03 1.01-1.03 2.45s1.05 2.84 1.2 3.04c.15.2 2.07 3.16 5.02 4.43.7.3 1.25.48 1.67.61.7.22 1.34.19 1.84.12.56-.08 1.72-.7 1.97-1.39.24-.68.24-1.27.17-1.39-.07-.12-.27-.2-.56-.34Z" />
        </svg>
      ),
    },
    {
      name: "Call",
      href: "tel:+8801830226281",
      icon: (
        <svg viewBox="0 0 24 24" fill="currentColor" className="h-[18px] w-[18px]">
          <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92Z" />
        </svg>
      ),
    },
  ];

  return (
    <footer
      className={`
        w-full
        bg-white
        pb-[70px]
        sm:pb-[74px]
        lg:pb-0
        ${isHomePage ? "pt-8 sm:pt-10" : ""}
      `}
    >
      <div className="border-t border-gray-200">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-0">
          <div className="py-10 sm:py-12">

            <div className="grid grid-cols-1 gap-10 text-left sm:grid-cols-3 sm:gap-8">

              {/* BRAND */}
              <div className="flex flex-col items-start">
                <NavLink to="/" className="flex w-fit items-center">
                  <img
                    src={logo}
                    alt="FrontlineBD Logo"
                    className="h-14 w-auto object-contain"
                  />
                </NavLink>

                <p className="mt-4 max-w-sm text-sm leading-relaxed text-gray-600">
                  Front Line BD manufactures and supplies garment
                  accessories to apparel businesses, with practical product
                  guidance, clear communication, and dependable support.
                </p>

                {/* SOCIAL LINKS */}
                <div className="mt-5 flex items-center gap-3">
                  {socialLinks.map((social) => (
                    <a
                      key={social.name}
                      href={social.href}
                      target={social.name === "Call" ? undefined : "_blank"}
                      rel={social.name === "Call" ? undefined : "noopener noreferrer"}
                      aria-label={social.name}
                      title={social.name}
                      className="flex h-9 w-9 items-center justify-center rounded-lg text-white transition-all duration-200 hover:-translate-y-0.5"
                      style={{ backgroundColor: PRIMARY }}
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
                              ? "font-semibold"
                              : "font-medium text-gray-600"
                          }`
                        }
                        style={({ isActive }) => ({
                          color: isActive ? PRIMARY : undefined,
                        })}
                        onMouseEnter={(e) => {
                          e.currentTarget.style.color = PRIMARY;
                        }}
                        onMouseLeave={(e) => {
                          if (!e.currentTarget.classList.contains("active")) {
                            e.currentTarget.style.color = "";
                          }
                        }}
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
                        style={{ color: PRIMARY }}
                      >
                        {item.icon}
                      </span>

                      {item.href ? (
                        <a
                          href={item.href}
                          className="min-w-0 leading-6 transition-colors duration-200 hover:text-blue-600"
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
                &copy; 2024 FrontlineBD.
                All rights reserved.
              </p>

              <p className="mt-2 text-xs text-gray-500 sm:text-sm">
                Developed by{" "}
                <a
                  href="https://www.facebook.com/profile.php?id=61575431671174"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold transition-colors duration-200 hover:underline"
                  style={{ color: PRIMARY }}
                >
                  Hasnat Evan
                </a>
              </p>
            </div>

          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
