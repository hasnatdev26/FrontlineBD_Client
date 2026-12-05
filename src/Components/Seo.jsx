import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://frontlinebd.net";
const BRAND = "Front Line BD";
const DEFAULT_TITLE = `${BRAND} | Garment Accessories Manufacturer & Supplier`;
const DEFAULT_IMAGE = `${SITE_URL}/frontlinebd-og.jpg`;
const DEFAULT_DESCRIPTION =
    "Front Line BD manufactures and supplies garment accessories for apparel businesses in Bangladesh. Explore labels, hang tags, buttons, tapes, and more.";
const DEFAULT_KEYWORDS =
    "Front Line BD, garment accessories manufacturer Bangladesh, garment accessories supplier Bangladesh, apparel accessories, garment labels, hang tags, buttons, elastic, tapes, Chattogram";

const pageMetadata = {
    "/": {
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
        keywords: DEFAULT_KEYWORDS,
    },
    "/all-products": {
        title: `Garment Accessories | ${BRAND}`,
        description: `Browse garment accessories supplied by ${BRAND} for apparel businesses in Bangladesh.`,
        keywords: DEFAULT_KEYWORDS,
    },
    "/about": {
        title: `About Front Line BD | Garment Accessories Manufacturer & Supplier`,
        description: "Learn about Front Line BD, a garment accessories manufacturer and supplier serving apparel businesses in Bangladesh.",
        keywords: "About Front Line BD, garment accessories manufacturer, apparel supplier, Bangladesh",
    },
    "/gallery": {
        title: `Gallery | ${BRAND}`,
        description: `View garment accessories and product categories from ${BRAND}.`,
        keywords: "garment accessories gallery, garment accessories products, Front Line BD",
    },
    "/contact-us": {
        title: `Contact Front Line BD | Garment Accessories Supplier`,
        description: "Contact Front Line BD for garment accessories product information, manufacturing requirements, supply inquiries, and business partnerships.",
        keywords: "contact garment accessories supplier, garment accessories manufacturing inquiry, Front Line BD contact",
    },
    "/login": { title: `Log In | ${BRAND}`, noIndex: true },
    "/signup": { title: `Create an Account | ${BRAND}`, noIndex: true },
    "/wishlist": { title: `Wishlist | ${BRAND}`, noIndex: true },
    "/cart": { title: `Shopping Cart | ${BRAND}`, noIndex: true },
    "/profile": { title: `My Profile | ${BRAND}`, noIndex: true },
    "/purchase-history": { title: `Purchase History | ${BRAND}`, noIndex: true },
};

const getPageMetadata = (pathname) => {
    if (pathname.startsWith("/product/")) {
        return { title: `Garment Accessories | ${BRAND}`, description: `View garment accessory product details from ${BRAND}.`, keywords: DEFAULT_KEYWORDS };
    }
    if (pathname.startsWith("/category/")) {
        const category = decodeURIComponent(pathname.split("/").pop() || "Products");
        return { title: `${category} | ${BRAND}`, description: `Explore ${category} garment accessories supplied by ${BRAND}.`, keywords: `${category}, garment accessories, apparel supplier, Front Line BD` };
    }
    if (pathname.startsWith("/services/")) {
        return {
            title: `Garment Accessories | ${BRAND}`,
            description: DEFAULT_DESCRIPTION,
            keywords: DEFAULT_KEYWORDS,
            noIndex: true,
        };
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
    } else if (pathname === "/about") {
        items.push({
            "@type": "ListItem",
            "position": 2,
            "name": "About Us",
            "item": `${SITE_URL}/about`
        });
    } else if (pathname === "/gallery") {
        items.push({
            "@type": "ListItem",
            "position": 2,
            "name": "Gallery",
            "item": `${SITE_URL}/gallery`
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
        const keywords = metadata.keywords || DEFAULT_KEYWORDS;
        const canonicalUrl = `${SITE_URL}${pathname === "/" ? "/" : pathname}`;

        document.title = title;
        setMeta('meta[name="description"]', ["name", "description"], description);
        setMeta('meta[name="keywords"]', ["name", "keywords"], keywords);
        setMeta('meta[name="robots"]', ["name", "robots"], metadata.noIndex ? "noindex, nofollow" : "index, follow");
        setMeta('meta[property="og:title"]', ["property", "og:title"], title);
        setMeta('meta[property="og:description"]', ["property", "og:description"], description);
        setMeta('meta[property="og:url"]', ["property", "og:url"], canonicalUrl);
        setMeta('meta[property="og:image"]', ["property", "og:image"], DEFAULT_IMAGE);
        setMeta('meta[property="og:image:alt"]', ["property", "og:image:alt"], `${BRAND} garment accessories manufacturer and supplier`);
        setMeta('meta[name="twitter:title"]', ["name", "twitter:title"], title);
        setMeta('meta[name="twitter:description"]', ["name", "twitter:description"], description);
        setMeta('meta[name="twitter:image"]', ["name", "twitter:image"], DEFAULT_IMAGE);
        setMeta('meta[name="twitter:image:alt"]', ["name", "twitter:image:alt"], `${BRAND} garment accessories manufacturer and supplier`);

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
