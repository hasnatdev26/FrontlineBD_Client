import axios from "axios";

const API = import.meta.env.VITE_API_URL || (
    import.meta.env.DEV
        ? "http://localhost:5000"
        : "http://localhost:5000"
);
const CACHE_DURATION = 2 * 60 * 1000;

let productsCache = null;
let productsCacheTime = 0;
let productsRequest = null;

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

export const clearProductsCache = () => {
    productsCache = null;
    productsCacheTime = 0;
};
