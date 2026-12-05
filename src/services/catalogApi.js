import axios from "axios";

export const API_BASE = (
    import.meta.env.VITE_API_URL || "https://koly-server-umber.vercel.app"
).replace(/\/+$/, "");
const CACHE_DURATION = 2 * 60 * 1000;
const CACHE_TIME_KEY = "catalog_products_cache_time";
const CART_STORAGE_KEYS = ["guest_cart", "user_cart_cache"];
const WISHLIST_STORAGE_KEYS = ["guest_wishlist", "user_wishlist_cache"];

const getLocalProducts = () => {
    try {
        const stored = localStorage.getItem("catalog_products_cache");
        const products = stored ? JSON.parse(stored) : null;
        return Array.isArray(products) ? products : null;
    } catch {
        return null;
    }
};

const getLocalProductsCacheTime = () => {
    try {
        const savedAt = Number(localStorage.getItem(CACHE_TIME_KEY));
        return Number.isFinite(savedAt) ? savedAt : 0;
    } catch {
        return 0;
    }
};

const setLocalProducts = (data) => {
    const savedAt = Date.now();
    const counts = {};

    data.forEach((product) => {
        const category = String(product?.category || "").trim().toLowerCase();
        if (category) counts[category] = (counts[category] || 0) + 1;
    });

    try {
        localStorage.setItem("catalog_products_cache", JSON.stringify(data));
        localStorage.setItem(CACHE_TIME_KEY, String(savedAt));
        localStorage.setItem("category_counts_cache", JSON.stringify(counts));
    } catch {
        // ignore
    }

    return savedAt;
};

let productsCache = getLocalProducts();
let productsCacheTime = getLocalProductsCacheTime();
let productsRequest = null;

export const clearProductsCache = (deletedProductId = null) => {
    productsCache = null;
    productsCacheTime = 0;
    productsRequest = null;
    try {
        localStorage.removeItem("catalog_products_cache");
        localStorage.removeItem(CACHE_TIME_KEY);
    } catch {
        // ignore
    }
    if (typeof window !== "undefined") {
        window.dispatchEvent(new Event("productChanged"));
        try {
            const update = { updatedAt: Date.now() };
            if (deletedProductId) {
                update.deletedProductId = String(deletedProductId);
            }
            localStorage.setItem("product_last_updated", JSON.stringify(update));
        } catch {
            // ignore
        }
    }
};

const getDeletedProductId = (value) => {
    try {
        return JSON.parse(value)?.deletedProductId || null;
    } catch {
        return null;
    }
};

if (typeof window !== "undefined") {
    window.addEventListener("storage", (e) => {
        if (e.key === "product_last_updated") {
            productsCache = null;
            productsCacheTime = 0;
            productsRequest = null;

            const deletedProductId = getDeletedProductId(e.newValue);
            if (deletedProductId) {
                removeProductFromStorage(deletedProductId);
            }

            window.dispatchEvent(new Event("productChanged"));
        }

        if (CART_STORAGE_KEYS.includes(e.key)) {
            window.dispatchEvent(new Event("cartChanged"));
        }

        if (WISHLIST_STORAGE_KEYS.includes(e.key)) {
            window.dispatchEvent(new Event("wishlistChanged"));
        }
    });
}

const getStoredProductId = (item) => String(item?.productId ?? item);

const pruneStorageKeys = (keys, isValidId) => {
    let changed = false;

    keys.forEach((key) => {
        try {
            const raw = localStorage.getItem(key);
            if (!raw) return;

            const parsed = JSON.parse(raw);
            if (!Array.isArray(parsed)) return;

            const validItems = parsed.filter((item) =>
                isValidId(getStoredProductId(item))
            );

            if (validItems.length !== parsed.length) {
                localStorage.setItem(key, JSON.stringify(validItems));
                changed = true;
            }
        } catch {
            // ignore
        }
    });

    return changed;
};

const filterDeletedProduct = (list, id) => {
    if (!Array.isArray(list)) return list;

    return list.filter(
        (product) =>
            String(product?._id) !== id &&
            String(product?.productId) !== id
    );
};

// Other devices cannot receive the admin tab's storage event, so reconcile
// saved products whenever a fresh catalogue response arrives.
const reconcileProductStorage = (productList) => {
    const liveIds = new Set();

    productList.forEach((product) => {
        [product?._id, product?.productId].forEach((id) => {
            if (id !== undefined && id !== null && id !== "") {
                liveIds.add(String(id));
            }
        });
    });

    const isValidId = (id) => liveIds.has(id);

    return {
        cartChanged: pruneStorageKeys(CART_STORAGE_KEYS, isValidId),
        wishlistChanged: pruneStorageKeys(WISHLIST_STORAGE_KEYS, isValidId),
    };
};

export const removeProductFromStorage = (productId) => {
    if (typeof window === "undefined" || !productId) return;

    const id = String(productId);
    const isDeletedId = (storedId) => storedId !== id;

    if (Array.isArray(productsCache)) {
        productsCache = filterDeletedProduct(productsCache, id);
    }

    try {
        const raw = localStorage.getItem("catalog_products_cache");
        if (raw) {
            const cachedProducts = JSON.parse(raw);
            const validProducts = filterDeletedProduct(cachedProducts, id);

            if (Array.isArray(cachedProducts) && validProducts.length !== cachedProducts.length) {
                localStorage.setItem("catalog_products_cache", JSON.stringify(validProducts));
                localStorage.removeItem(CACHE_TIME_KEY);
                localStorage.removeItem("category_counts_cache");
            }
        }
    } catch {
        // ignore
    }

    pruneStorageKeys(CART_STORAGE_KEYS, isDeletedId);
    pruneStorageKeys(WISHLIST_STORAGE_KEYS, isDeletedId);

    window.dispatchEvent(new Event("cartChanged"));
    window.dispatchEvent(new Event("wishlistChanged"));
};

// Home sections mount together. This shares their request, rather than making
// one identical /products request for every section.
export const getProducts = async ({ force = false } = {}) => {
    const cacheIsFresh = productsCache && Date.now() - productsCacheTime < CACHE_DURATION;

    if (!force && cacheIsFresh) return productsCache;
    if (productsRequest) return productsRequest;

    const requestUrl = force
        ? `${API_BASE}/products?summary=1&_=${Date.now()}`
        : `${API_BASE}/products?summary=1`;
    productsRequest = axios
        .get(requestUrl, {
            headers: force ? { "Cache-Control": "no-cache" } : undefined,
        })
        .then((response) => {
            const data = response.data?.products || response.data || [];
            const productList = Array.isArray(data) ? data : [];

            productsCache = productList;
            productsCacheTime = setLocalProducts(productList);

            const storageChanges = reconcileProductStorage(productList);
            if (typeof window !== "undefined") {
                if (storageChanges.cartChanged) {
                    window.dispatchEvent(new Event("cartChanged"));
                }
                if (storageChanges.wishlistChanged) {
                    window.dispatchEvent(new Event("wishlistChanged"));
                }
            }

            return productList;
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
