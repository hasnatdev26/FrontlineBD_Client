import { useEffect, useMemo, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

import {
    FaImage,
    FaLayerGroup,
    FaPlus,
    FaTrashAlt,
    FaUpload,
    FaTimes,
    FaSyncAlt,
    FaArrowUp,
} from "react-icons/fa";

import DashboardCardSkeleton from "../Dashboard_page/DashboardCardSkeleton";

const API_BASE =
    typeof window !== "undefined" && window.location.hostname === "localhost"
        ? "https://koly-server-umber.vercel.app"
        : (import.meta.env.VITE_API_URL || "https://koly-server-umber.vercel.app");

const PRIMARY = "#2563EB";

// =====================================================
// HELPERS
// =====================================================

const resolveImage = (value) => {
    if (!value) return "";

    if (/^(https?:|data:)/.test(value)) {
        return value;
    }

    return `${API_BASE}${value}`;
};

const notifyBannerChange = () => {
    window.dispatchEvent(new Event("bannersChanged"));

    try {
        if (typeof BroadcastChannel !== "undefined") {
            const channel = new BroadcastChannel("kolystore-banners");

            channel.postMessage({ type: "bannersChanged" });

            channel.close();
        }
    } catch (error) {
        console.error("Banner sync error:", error);
    }
};

const useObjectUrl = (file) => {
    const url = useMemo(
        () => (file ? URL.createObjectURL(file) : ""),
        [file]
    );

    useEffect(() => {
        if (!url) return undefined;

        return () => URL.revokeObjectURL(url);
    }, [url]);

    return url;
};

// =====================================================
// PAGE SKELETON
// =====================================================

const BannersSkeleton = () => (
    <div className="w-full animate-pulse">
        <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
                <DashboardCardSkeleton key={`banner-card-skel-${index}`} />
            ))}
        </div>

        <div className="mb-6 border border-gray-200 bg-white p-5">
            <div className="h-5 w-40 bg-gray-200" />
            <div className="mt-4 h-40 w-full bg-gray-200" />
        </div>

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
                <div
                    key={`banner-cat-skel-${index}`}
                    className="border border-gray-200 bg-white p-4"
                >
                    <div className="h-5 w-28 bg-gray-200" />
                    <div className="mt-3 h-28 w-full bg-gray-200" />
                    <div className="mt-3 h-10 w-full bg-gray-200" />
                </div>
            ))}
        </div>
    </div>
);

// =====================================================
// CATEGORY BANNER CARD
// =====================================================

const CategoryBannerCard = ({ category, banner, busy, onSave, onRemove }) => {
    const [file, setFile] = useState(null);
    const preview = useObjectUrl(file);

    const currentImage = resolveImage(banner?.image);

    const handleFileChange = (event) => {
        const selected = event.target.files?.[0] || null;

        setFile(selected);
    };

    const handleSave = async () => {
        if (!file) return;

        const saved = await onSave(category, file);

        if (saved) {
            setFile(null);
        }
    };

    return (
        <div className="flex flex-col border border-gray-200 bg-white shadow-sm">
            <div className="flex items-center justify-between border-b border-gray-100 px-4 py-3">
                <h3 className="text-sm font-bold text-[#18212f]">
                    {category}
                </h3>

                <span
                    className={`px-2.5 py-1 text-[11px] font-bold ${
                        currentImage
                            ? "bg-blue-50 text-[#2563EB]"
                            : "bg-gray-100 text-gray-500"
                    }`}
                >
                    {currentImage ? "Banner Active" : "No Banner"}
                </span>
            </div>

            <div className="p-4">
                <div className="flex h-32 items-center justify-center overflow-hidden border border-dashed border-gray-300 bg-[#f8fafb]">
                    {preview || currentImage ? (
                        <img
                            src={preview || currentImage}
                            alt={`${category} banner`}
                            className="h-full w-full object-contain"
                        />
                    ) : (
                        <div className="flex flex-col items-center gap-2 text-gray-400">
                            <FaImage size={22} />
                            <span className="text-xs">No banner image</span>
                        </div>
                    )}
                </div>

                {file ? (
                    <div className="mt-3 flex items-center gap-2">
                        <button
                            type="button"
                            onClick={handleSave}
                            disabled={Boolean(busy)}
                            className="flex h-10 flex-1 items-center justify-center gap-2 bg-[#2563EB] px-3 text-xs font-semibold text-white transition hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <FaUpload size={11} />
                            {busy ? "Uploading..." : "Save Banner"}
                        </button>

                        <button
                            type="button"
                            onClick={() => setFile(null)}
                            disabled={Boolean(busy)}
                            className="flex h-10 items-center justify-center gap-2 border border-[#dfe4ea] bg-white px-3 text-xs font-semibold text-[#64748b] transition hover:border-red-200 hover:bg-red-50 hover:text-red-500 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            <FaTimes size={10} />
                            Cancel
                        </button>
                    </div>
                ) : (
                    <div className="mt-3 flex items-center gap-2">
                        <label className="flex h-10 flex-1 cursor-pointer items-center justify-center gap-2 border border-[#dfe4ea] bg-white px-3 text-xs font-semibold text-[#374151] transition hover:border-[#2563EB] hover:text-[#2563EB]">
                            <FaUpload size={11} />
                            {currentImage ? "Replace Image" : "Choose Image"}

                            <input
                                type="file"
                                accept="image/*"
                                className="hidden"
                                onChange={handleFileChange}
                            />
                        </label>

                        {banner?._id && (
                            <button
                                type="button"
                                onClick={() => onRemove(banner)}
                                disabled={Boolean(busy)}
                                className="flex h-10 items-center justify-center gap-2 border border-[#dfe4ea] bg-white px-3 text-xs font-semibold text-red-500 transition hover:border-red-200 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <FaTrashAlt size={10} />
                                Remove
                            </button>
                        )}
                    </div>
                )}
            </div>
        </div>
    );
};

// =====================================================
// MANAGE BANNERS
// =====================================================

const ManageBanners = () => {
    const [heroBanners, setHeroBanners] = useState([]);

    const [categoryBanners, setCategoryBanners] = useState([]);

    const [categories, setCategories] = useState([]);

    const [loading, setLoading] = useState(true);

    const [error, setError] = useState("");

    const [heroFile, setHeroFile] = useState(null);

    const [heroUploading, setHeroUploading] = useState(false);

    const [busyCategory, setBusyCategory] = useState("");

    const heroPreview = useObjectUrl(heroFile);

    // =====================================================
    // LOAD BANNERS + CATEGORIES
    // =====================================================

    const loadBanners = async () => {
        try {
            setLoading(true);

            setError("");

            const [bannerResponse, categoryResponse] = await Promise.all([
                axios.get(`${API_BASE}/admin/banners`, {
                    withCredentials: true,
                }),
                axios.get(`${API_BASE}/categories`).catch(() => null),
            ]);

            if (bannerResponse.data.success) {
                setHeroBanners(bannerResponse.data.hero || []);

                setCategoryBanners(bannerResponse.data.categories || []);
            } else {
                setError("Failed to get banners");
            }

            setCategories(
                Array.isArray(categoryResponse?.data?.categories)
                    ? categoryResponse.data.categories
                    : []
            );
        } catch (requestError) {
            console.error("Get Banners Error:", requestError);

            const status = requestError.response?.status;

            if (status === 401) {
                setError("Please login first");
            } else if (status === 403) {
                setError("Only admin can manage banners");
            } else {
                setError(
                    requestError.response?.data?.message ||
                        "Failed to get banners"
                );
            }
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        loadBanners();
    }, []);

    // =====================================================
    // UPLOAD
    // =====================================================

    const uploadBanner = async (type, file, category = "") => {
        const formData = new FormData();

        formData.append("type", type);

        formData.append("image", file);

        if (category) {
            formData.append("category", category);
        }

        const response = await axios.post(
            `${API_BASE}/admin/banners`,
            formData,
            {
                withCredentials: true,
                headers: { "Content-Type": "multipart/form-data" },
            }
        );

        return response.data;
    };

    const handleHeroUpload = async () => {
        if (!heroFile) {
            await Swal.fire({
                icon: "warning",
                title: "No image selected",
                text: "Please choose a hero banner image first.",
                confirmButtonColor: PRIMARY,
            });

            return;
        }

        try {
            setHeroUploading(true);

            const data = await uploadBanner("hero", heroFile);

            setHeroFile(null);

            notifyBannerChange();

            await loadBanners();

            await Swal.fire({
                icon: "success",
                title: data.message || "Hero banner added",
                timer: 1400,
                showConfirmButton: false,
            });
        } catch (uploadError) {
            console.error("Upload Hero Banner Error:", uploadError);

            await Swal.fire({
                icon: "error",
                title: "Upload Failed",
                text:
                    uploadError.response?.data?.message ||
                    "Could not upload hero banner.",
                confirmButtonColor: PRIMARY,
            });
        } finally {
            setHeroUploading(false);
        }
    };

    const handleCategorySave = async (category, file) => {
        try {
            setBusyCategory(category);

            const data = await uploadBanner("category", file, category);

            notifyBannerChange();

            await loadBanners();

            await Swal.fire({
                icon: "success",
                title: data.message || "Category banner saved",
                timer: 1300,
                showConfirmButton: false,
            });

            return true;
        } catch (uploadError) {
            console.error("Upload Category Banner Error:", uploadError);

            await Swal.fire({
                icon: "error",
                title: "Upload Failed",
                text:
                    uploadError.response?.data?.message ||
                    "Could not upload category banner.",
                confirmButtonColor: PRIMARY,
            });

            return false;
        } finally {
            setBusyCategory("");
        }
    };

    // =====================================================
    // DELETE
    // =====================================================

    const deleteBanner = async (banner, label) => {
        const result = await Swal.fire({
            icon: "warning",
            title: "Delete banner?",
            text: `${label} banner will be removed from the home page.`,
            showCancelButton: true,
            confirmButtonColor: "#EF4444",
            cancelButtonColor: "#64748b",
            confirmButtonText: "Delete",
        });

        if (!result.isConfirmed) return;

        try {
            const response = await axios.delete(
                `${API_BASE}/admin/banners/${banner._id}`,
                { withCredentials: true }
            );

            notifyBannerChange();

            await loadBanners();

            await Swal.fire({
                icon: "success",
                title: response.data.message || "Banner deleted",
                timer: 1300,
                showConfirmButton: false,
            });
        } catch (deleteError) {
            console.error("Delete Banner Error:", deleteError);

            await Swal.fire({
                icon: "error",
                title: "Delete Failed",
                text:
                    deleteError.response?.data?.message ||
                    "Could not delete banner.",
                confirmButtonColor: PRIMARY,
            });
        }
    };

    const handleCategoryRemove = async (banner) => {
        await deleteBanner(banner, banner.category || "Category");
    };

    const handleHeroRemove = async (banner) => {
        await deleteBanner(banner, "Hero slider");
    };

    // =====================================================
    // CATEGORY CARD LIST
    // =====================================================

    const categoryCards = useMemo(() => {
        const bannerMap = new Map(
            categoryBanners.map((banner) => [
                String(banner.categoryKey || banner.category || "")
                    .trim()
                    .toLowerCase(),
                banner,
            ])
        );

        const names = [];
        const seen = new Set();

        categories.forEach((category) => {
            const name = String(category || "").trim();

            if (!name || seen.has(name.toLowerCase())) return;

            seen.add(name.toLowerCase());

            names.push(name);
        });

        categoryBanners.forEach((banner) => {
            const name = String(
                banner.category || banner.categoryKey || ""
            ).trim();

            if (!name || seen.has(name.toLowerCase())) return;

            seen.add(name.toLowerCase());

            names.push(name);
        });

        return names.map((name) => ({
            name,
            banner: bannerMap.get(name.toLowerCase()),
        }));
    }, [categories, categoryBanners]);

    // =====================================================
    // STATS
    // =====================================================

    const coveredCategories = categoryCards.filter(
        (item) => item.banner?._id
    ).length;

    // =====================================================
    // UI
    // =====================================================

    if (loading) {
        return <BannersSkeleton />;
    }

    if (error) {
        return (
            <div className="flex min-h-[250px] items-center justify-center">
                <div className="text-center">
                    <p className="text-sm font-medium text-red-500">
                        {error}
                    </p>

                    <button
                        type="button"
                        onClick={loadBanners}
                        className="mt-4 rounded-lg bg-[#2563EB] px-5 py-2 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
                    >
                        Try Again
                    </button>
                </div>
            </div>
        );
    }

    return (
        <div className="flex min-h-screen flex-col">
            <div className="flex-1">
                {/* =================================================
                    STAT CARDS
                ================================================== */}

                <div className="mb-6 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                    <div className="bg-gradient-to-r from-[#1e3a8a] to-[#2563EB] p-5 text-white shadow-md">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold">
                                    Hero Banners
                                </p>

                                <h2 className="mt-2 text-2xl font-bold">
                                    {heroBanners.length}
                                </h2>

                                <p className="mt-1 text-xs text-white/90">
                                    Home page slider images
                                </p>
                            </div>

                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/20">
                                <FaLayerGroup size={20} />
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-r from-[#006f6a] to-[#25c99b] p-5 text-white shadow-md">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold">
                                    Category Banners
                                </p>

                                <h2 className="mt-2 text-2xl font-bold">
                                    {categoryBanners.length}
                                </h2>

                                <p className="mt-1 text-xs text-white/90">
                                    Shown above category sections
                                </p>
                            </div>

                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/20">
                                <FaImage size={20} />
                            </div>
                        </div>
                    </div>

                    <div className="bg-gradient-to-r from-[#7c2d12] to-[#f97316] p-5 text-white shadow-md">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="text-sm font-semibold">
                                    Categories Covered
                                </p>

                                <h2 className="mt-2 text-2xl font-bold">
                                    {coveredCategories} / {categoryCards.length}
                                </h2>

                                <p className="mt-1 text-xs text-white/90">
                                    Sections with a banner
                                </p>
                            </div>

                            <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-white/20">
                                <FaArrowUp size={20} />
                            </div>
                        </div>
                    </div>
                </div>

                {/* =================================================
                    HERO BANNERS
                ================================================== */}

                <div className="mb-6 border border-gray-200 bg-white shadow-sm">
                    <div className="flex flex-col gap-2 border-b border-gray-100 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
                        <div>
                            <h3 className="text-sm font-bold text-[#18212f]">
                                Hero Section Banners
                            </h3>

                            <p className="mt-0.5 text-xs text-[#64748b]">
                                These images rotate inside the home page hero slider.
                            </p>

                            <p className="mt-2 inline-flex flex-wrap items-center gap-x-3 gap-y-1 bg-blue-50 px-3 py-2 text-[11px] font-medium text-[#2563EB]">
                                <span>
                                    Recommended size:{" "}
                                    <span className="font-bold">
                                        1600 × 700 px
                                    </span>{" "}
                                    (16:7 ratio)
                                </span>

                                <span className="text-[#64748b]">
                                    Max 5MB — auto-compressed to ~100KB
                                </span>
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={loadBanners}
                            className="flex items-center gap-2 self-start border border-[#dfe4ea] bg-white px-3 py-2 text-xs font-semibold text-[#64748b] transition hover:border-[#2563EB] hover:text-[#2563EB]"
                        >
                            <FaSyncAlt size={11} />
                            Refresh
                        </button>
                    </div>

                    <div className="p-4">
                        <div className="flex flex-col gap-3 sm:flex-row sm:items-start">
                            <div className="flex h-36 w-full items-center justify-center overflow-hidden border border-dashed border-gray-300 bg-[#f8fafb] sm:w-72">
                                {heroPreview ? (
                                    <img
                                        src={heroPreview}
                                        alt="New hero banner preview"
                                        className="h-full w-full object-contain"
                                    />
                                ) : (
                                    <div className="flex flex-col items-center gap-2 text-gray-400">
                                        <FaImage size={22} />
                                        <span className="text-xs">
                                            Choose a banner image
                                        </span>
                                    </div>
                                )}
                            </div>

                            <div className="flex flex-1 flex-col gap-2 sm:flex-row">
                                <label className="flex h-11 cursor-pointer items-center justify-center gap-2 border border-[#dfe4ea] bg-white px-4 text-xs font-semibold text-[#374151] transition hover:border-[#2563EB] hover:text-[#2563EB]">
                                    <FaUpload size={11} />
                                    Choose Image

                                    <input
                                        type="file"
                                        accept="image/*"
                                        className="hidden"
                                        onChange={(event) =>
                                            setHeroFile(
                                                event.target.files?.[0] ||
                                                    null
                                            )
                                        }
                                    />
                                </label>

                                {heroFile && (
                                    <button
                                        type="button"
                                        onClick={() => setHeroFile(null)}
                                        className="flex h-11 items-center justify-center gap-2 border border-[#dfe4ea] bg-white px-4 text-xs font-semibold text-[#64748b] transition hover:border-red-200 hover:bg-red-50 hover:text-red-500"
                                    >
                                        <FaTimes size={10} />
                                        Clear
                                    </button>
                                )}

                                <button
                                    type="button"
                                    onClick={handleHeroUpload}
                                    disabled={heroUploading}
                                    className="flex h-11 items-center justify-center gap-2 bg-[#2563EB] px-5 text-xs font-semibold text-white transition hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-50"
                                >
                                    <FaPlus size={11} />
                                    {heroUploading
                                        ? "Uploading..."
                                        : "Add Hero Banner"}
                                </button>
                            </div>
                        </div>

                        {heroBanners.length === 0 ? (
                            <div className="mt-5 flex flex-col items-center justify-center border border-gray-100 bg-[#f8fafb] px-4 py-8 text-center">
                                <FaImage size={24} className="text-gray-400" />

                                <p className="mt-3 text-sm font-semibold text-gray-700">
                                    No hero banners yet
                                </p>

                                <p className="mt-1 text-xs text-gray-500">
                                    Until you add one, the home page shows the
                                    default slider images.
                                </p>
                            </div>
                        ) : (
                            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                                {heroBanners.map((banner, index) => (
                                    <div
                                        key={banner._id}
                                        className="group relative overflow-hidden border border-gray-200 bg-white"
                                    >
                                        <img
                                            src={resolveImage(banner.image)}
                                            alt={`Hero banner ${index + 1}`}
                                            className="h-36 w-full bg-[#f8fafb] object-contain"
                                        />

                                        <div className="flex items-center justify-between px-3 py-2">
                                            <span className="text-xs font-semibold text-gray-600">
                                                Slide {index + 1}
                                            </span>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    handleHeroRemove(banner)
                                                }
                                                className="flex items-center gap-1.5 px-2 py-1 text-xs font-semibold text-red-500 transition hover:text-red-600"
                                            >
                                                <FaTrashAlt size={11} />
                                                Delete
                                            </button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        )}
                    </div>
                </div>

                {/* =================================================
                    CATEGORY BANNERS
                ================================================== */}

                <div className="mb-4">
                    <h3 className="text-sm font-bold text-[#18212f]">
                        Category Section Banners
                    </h3>

                    <p className="mt-1 text-xs text-[#64748b]">
                        Each banner appears at the top of its category section
                        on the home page. The hero section itself does not use a
                        category banner.
                    </p>

                    <p className="mt-2 inline-flex flex-wrap items-center gap-x-3 gap-y-1 bg-blue-50 px-3 py-2 text-[11px] font-medium text-[#2563EB]">
                        <span>
                            Recommended size:{" "}
                            <span className="font-bold">
                                1600 × 533 px
                            </span>{" "}
                            (3:1 ratio)
                        </span>

                        <span className="text-[#64748b]">
                            Wide banner image. Max 5MB
                        </span>
                    </p>
                </div>

                {categoryCards.length === 0 ? (
                    <div className="flex min-h-[220px] items-center justify-center border border-gray-200 bg-white shadow-sm">
                        <div className="px-6 text-center">
                            <FaImage
                                size={26}
                                className="mx-auto text-gray-400"
                            />

                            <h3 className="mt-4 text-sm font-semibold text-gray-700">
                                No categories found
                            </h3>

                            <p className="mt-1 text-xs text-gray-500">
                                Add products with a category to manage section
                                banners.
                            </p>
                        </div>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
                        {categoryCards.map((item) => (
                            <CategoryBannerCard
                                key={item.name}
                                category={item.name}
                                banner={item.banner}
                                busy={busyCategory === item.name}
                                onSave={handleCategorySave}
                                onRemove={handleCategoryRemove}
                            />
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

export default ManageBanners;
