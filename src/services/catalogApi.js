import axios from "axios";

const API = import.meta.env.VITE_API_URL || (
    import.meta.env.DEV
        ? "https://api.kolystore.com"
        : "https://api.kolystore.com"
);
const CACHE_DURATION = 2 * 60 * 1000;

const getLocalProducts = () => {
    try {
        const stored = localStorage.getItem("catalog_products_cache");
        return stored ? JSON.parse(stored) : null;
    } catch {
        return null;
    }
};

const setLocalProducts = (data) => {
    try {
        localStorage.setItem("catalog_products_cache", JSON.stringify(data));
    } catch (e) {
        // ignore
    }
};

let productsCache = getLocalProducts();
let productsCacheTime = productsCache ? Date.now() : 0;
let productsRequest = null;

export const clearProductsCache = () => {
    productsCache = null;
    productsCacheTime = 0;
    productsRequest = null;
    try {
        localStorage.removeItem("catalog_products_cache");
    } catch (e) {
        // ignore
    }
    if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("productChanged"));
        try {
            localStorage.setItem("product_last_updated", String(Date.now()));
        } catch (e) {
            // ignore
        }
    }
};

if (typeof window !== "undefined") {
    window.addEventListener("storage", (e) => {
        if (e.key === "product_last_updated") {
            productsCache = null;
            productsCacheTime = 0;
            productsRequest = null;
            window.dispatchEvent(new Event("productChanged"));
        }
    });
}

// Home sections mount together. This shares their request, rather than making
// one identical /products request for every section.
export const getProducts = async ({ force = false } = {}) => {
    const cacheIsFresh = productsCache && Date.now() - productsCacheTime < CACHE_DURATION;

    if (!force && cacheIsFresh) return productsCache;
    if (productsRequest) return productsRequest;

    const requestUrl = force
        ? `${API}/products?summary=1&_=${Date.now()}`
        : `${API}/products?summary=1`;
    productsRequest = axios
        .get(requestUrl, {
            headers: force ? { "Cache-Control": "no-cache" } : undefined,
        })
        .then((response) => {
            const data = response.data?.products || response.data || [];
            const productList = Array.isArray(data) ? data : [];
            if (productList.length > 0) {
                productsCache = productList;
                productsCacheTime = Date.now();
                setLocalProducts(productList);
            }
            return productsCache || productList;
        })
        .catch((err) => {
            if (productsCache && productsCache.length > 0) {
                return productsCache;
            }
            const fallback = getLocalProducts();
            if (fallback && fallback.length > 0) {
                productsCache = fallback;
                return fallback;
            }
            throw err;
        })
        .finally(() => {
            productsRequest = null;
        });

    return productsRequest;
};
