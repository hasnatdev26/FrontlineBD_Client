import { useEffect } from "react";
import { useLocation } from "react-router-dom";

const SITE_URL = "https://kolystore.com";
const DEFAULT_TITLE = "KolyStore | Shop Everyday Essentials";
const DEFAULT_DESCRIPTION =
    "Shop quality everyday products at KolyStore. Explore plants, vegetables, fashion, cosmetics, toys and more.";

const pageMetadata = {
    "/": {
        title: DEFAULT_TITLE,
        description: DEFAULT_DESCRIPTION,
    },
    "/all-products": {
        title: "All Products | KolyStore",
        description: "Browse all quality products available at KolyStore.",
    },
    "/about": {
        title: "About KolyStore | Quality and Everyday Value",
        description: "Learn about KolyStore's commitment to quality products, value and helpful customer service.",
    },
    "/contact-us": {
        title: "Contact KolyStore | Customer Support",
        description: "Contact KolyStore for product and order support.",
    },
    "/login": { title: "Log In | KolyStore", noIndex: true },
    "/signup": { title: "Create an Account | KolyStore", noIndex: true },
    "/wishlist": { title: "Wishlist | KolyStore", noIndex: true },
    "/cart": { title: "Shopping Cart | KolyStore", noIndex: true },
    "/checkout": { title: "Checkout | KolyStore", noIndex: true },
    "/profile": { title: "My Profile | KolyStore", noIndex: true },
    "/purchase-history": { title: "Purchase History | KolyStore", noIndex: true },
};

const getPageMetadata = (pathname) => {
    if (pathname.startsWith("/product/")) {
        return { title: "Product Details | KolyStore", description: "View product details and shop at KolyStore." };
    }
    if (pathname.startsWith("/category/")) {
        const category = decodeURIComponent(pathname.split("/").pop() || "Products");
        return { title: `${category} | KolyStore`, description: `Shop ${category} products at KolyStore.` };
    }
    if (pathname === "/search") {
        return { title: "Search Products | KolyStore", noIndex: true };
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
        setMeta('meta[name="twitter:title"]', ["name", "twitter:title"], title);
        setMeta('meta[name="twitter:description"]', ["name", "twitter:description"], description);

        let canonical = document.head.querySelector('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement("link");
            canonical.setAttribute("rel", "canonical");
            document.head.appendChild(canonical);
        }
        canonical.setAttribute("href", canonicalUrl);
    }, [pathname]);

    return null;
};

export default Seo;
