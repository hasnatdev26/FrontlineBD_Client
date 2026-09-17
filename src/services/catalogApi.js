import axios from "axios";

const API = import.meta.env.VITE_API_URL || (
    import.meta.env.DEV
        ? "https://api.kolystore.com"
        : "https://api.kolystore.com"
);
const CACHE_DURATION = 2 * 60 * 1000;

let productsCache = null;
let productsCacheTime = 0;
let productsRequest = null;

export const clearProductsCache = () => {
    productsCache = null;
    productsCacheTime = 0;
    productsRequest = null;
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
    if (!force && productsRequest) return productsRequest;

    productsRequest = axios
        .get(`${API}/products?summary=1`)
        .then((response) => {
            const data = response.data?.products || response.data || [];
            productsCache = Array.isArray(data) ? data : [];
            productsCacheTime = Date.now();
            return productsCache;
        })
        .finally(() => {
            productsRequest = null;
        });

    return productsRequest;
};
