import { useEffect } from "react";
import { useLocation } from "react-router-dom";
import { getService } from "../Pages/Services/servicesData";

const SITE_URL = "https://www.rtsbd.com";
const BRAND = "Real Tech Solutions";
const DEFAULT_TITLE = `${BRAND} | Computers, CCTV & Accessories`;
const DEFAULT_IMAGE = `${SITE_URL}/og-image.jpg`;
const DEFAULT_DESCRIPTION =
    "Shop laptops, desktops, printers, CCTV, routers, monitors and gaming accessories at Real Tech Solutions.";

const pageMetadata = {
    "/": {
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
    },
    "/all-products": {
        title: `All Products | ${BRAND}`,
        description: `Browse all quality tech products available at ${BRAND}.`,
    },
    "/about": {
        title: `About ${BRAND} | Quality and Everyday Value`,
        description: `Learn about ${BRAND}'s commitment to quality products, value and helpful customer service.`,
    },
    "/contact-us": {
        title: `Contact ${BRAND} | Customer Support`,
        description: `Contact ${BRAND} for product and order support.`,
    },
    "/login": { title: `Log In | ${BRAND}`, noIndex: true },
    "/signup": { title: `Create an Account | ${BRAND}`, noIndex: true },
    "/wishlist": { title: `Wishlist | ${BRAND}`, noIndex: true },
    "/cart": { title: `Shopping Cart | ${BRAND}`, noIndex: true },
    "/checkout": { title: `Checkout | ${BRAND}`, noIndex: true },
    "/profile": { title: `My Profile | ${BRAND}`, noIndex: true },
    "/purchase-history": { title: `Purchase History | ${BRAND}`, noIndex: true },
};

const getPageMetadata = (pathname) => {
    if (pathname.startsWith("/product/")) {
        return { title: `Product Details | ${BRAND}`, description: `View product details and shop at ${BRAND}.` };
    }
    if (pathname.startsWith("/category/")) {
        const category = decodeURIComponent(pathname.split("/").pop() || "Products");
        return { title: `${category} | ${BRAND}`, description: `Shop ${category} products at ${BRAND}.` };
    }
    if (pathname.startsWith("/services/")) {
        const service = getService(pathname.split("/").pop() || "");

        if (service) {
            return {
                title: `${service.name} | ${BRAND}`,
                description: service.description,
            };
        }
    }
    if (pathname === "/search") {
        return { title: `Search Products | ${BRAND}`, noIndex: true };
    }
    return pageMetadata[pathname] || { title: DEFAULT_TITLE, description: DEFAULT_DESCRIPTION };
};

const setMeta = (selector, attribute, value) => {
    let element = document.head.querySelector(selector);
    if (!element) {
        element = document.createElement("meta");
        const [name, content] = attribute;
        element.setAttribute(name, content);
        document.head.appendChild(element);
    }
    element.setAttribute("content", value);
};

const updateBreadcrumbs = (pathname) => {
    let script = document.head.querySelector('script[id="breadcrumb-jsonld"]');
    if (!script) {
        script = document.createElement("script");
        script.setAttribute("type", "application/ld+json");
        script.setAttribute("id", "breadcrumb-jsonld");
        document.head.appendChild(script);
    }

    const items = [
        {
            "@type": "ListItem",
            "position": 1,
            "name": "Home",
            "item": SITE_URL
        }
    ];

    if (pathname === "/all-products") {
        items.push({
            "@type": "ListItem",
            "position": 2,
            "name": "All Products",
            "item": `${SITE_URL}/all-products`
        });
    } else if (pathname.startsWith("/category/")) {
        const rawCategory = pathname.split("/").pop() || "";
        const categoryName = decodeURIComponent(rawCategory).replace(/-/g, " ");
        const formattedCategory = categoryName.charAt(0).toUpperCase() + categoryName.slice(1);
        items.push({
            "@type": "ListItem",
            "position": 2,
            "name": "All Products",
            "item": `${SITE_URL}/all-products`
        });
        items.push({
            "@type": "ListItem",
            "position": 3,
            "name": formattedCategory,
            "item": `${SITE_URL}${pathname}`
        });
    } else if (pathname.startsWith("/product/")) {
        items.push({
            "@type": "ListItem",
            "position": 2,
            "name": "All Products",
            "item": `${SITE_URL}/all-products`
        });
        items.push({
            "@type": "ListItem",
            "position": 3,
            "name": "Product Details",
            "item": `${SITE_URL}${pathname}`
        });
    } else if (pathname.startsWith("/services/")) {
        const service = getService(pathname.split("/").pop() || "");
        items.push({
            "@type": "ListItem",
            "position": 2,
            "name": service?.name || "Service Details",
            "item": `${SITE_URL}${pathname}`
        });
    } else if (pathname === "/about") {
        items.push({
            "@type": "ListItem",
            "position": 2,
            "name": "About Us",
            "item": `${SITE_URL}/about`
        });
    } else if (pathname === "/contact-us") {
        items.push({
            "@type": "ListItem",
            "position": 2,
            "name": "Contact Us",
            "item": `${SITE_URL}/contact-us`
        });
    }

    const schema = {
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        "itemListElement": items
    };

    script.textContent = JSON.stringify(schema);
};

const Seo = () => {
    const { pathname } = useLocation();

    useEffect(() => {
        const metadata = getPageMetadata(pathname);
        const title = metadata.title || DEFAULT_TITLE;
        const description = metadata.description || DEFAULT_DESCRIPTION;
        const canonicalUrl = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;

        document.title = title;
        setMeta('meta[name="description"]', ["name", "description"], description);
        setMeta('meta[name="robots"]', ["name", "robots"], metadata.noIndex ? "noindex, nofollow" : "index, follow");
        setMeta('meta[property="og:title"]', ["property", "og:title"], title);
        setMeta('meta[property="og:description"]', ["property", "og:description"], description);
        setMeta('meta[property="og:url"]', ["property", "og:url"], canonicalUrl);
        setMeta('meta[property="og:image"]', ["property", "og:image"], DEFAULT_IMAGE);
        setMeta('meta[name="twitter:title"]', ["name", "twitter:title"], title);
        setMeta('meta[name="twitter:description"]', ["name", "twitter:description"], description);
        setMeta('meta[name="twitter:image"]', ["name", "twitter:image"], DEFAULT_IMAGE);

        let canonical = document.head.querySelector('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement("link");
            canonical.setAttribute("rel", "canonical");
            document.head.appendChild(canonical);
        }
        canonical.setAttribute("href", canonicalUrl);

        updateBreadcrumbs(pathname);
    }, [pathname]);

    return null;
};

export default Seo;
