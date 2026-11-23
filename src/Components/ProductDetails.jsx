
import { useEffect, useRef, useState, Fragment } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import {
    ShoppingCart,
    ArrowRight,
    Minus,
    Plus,
    Heart,
    ShieldCheck,
    RotateCcw,
    ChevronLeft,
    ChevronRight,
    MessageCircle,
    Star,
    Pencil,
    Trash2,
} from "lucide-react";
import axios from "axios";
import Swal from "sweetalert2";

import { DescriptionView } from "../Dashboard/Add Product/DescriptionEditor";
import useUser from "../Hooks/useUser";
import useWishlist from "../Hooks/useWishlist";
import useCart from "../Hooks/useCart";
import Card from "../Components/card";

const PRIMARY = "#2563EB";
const PRIMARY_HOVER = "#1D4ED8";

const isProductOutOfStock = (product) => {
    if (product?.stockStatus) {
        return product.stockStatus === "out-of-stock";
    }

    return Number(product?.quantity || 0) <= 0;
};

const Stars = ({ value = 0, size = 16 }) => (
    <span className="flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => (
            <Star
                key={star}
                size={size}
                className={
                    star <= Math.round(Number(value) || 0)
                        ? "fill-amber-400 text-amber-400"
                        : "text-gray-300"
                }
            />
        ))}
    </span>
);

const formatReviewDate = (value) => {
    if (!value) return "";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "";

    return date.toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
        year: "numeric",
    });
};


const ProductDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();

    const { user } = useUser();
    const { isWished, toggleWishlist } = useWishlist();
    const { addToCart } = useCart();

    const [product, setProduct] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const [selectedImage, setSelectedImage] = useState(0);
    const [selectedColor, setSelectedColor] = useState("");
    const [selectedSize, setSelectedSize] = useState("");
    const [quantity, setQuantity] = useState(1);

    // ================= QUESTIONS =================

    const [activeTab, setActiveTab] = useState("description");
    const [questionText, setQuestionText] = useState("");
    const [questionSubmitting, setQuestionSubmitting] = useState(false);

    // ================= REVIEWS =================

    const [reviews, setReviews] = useState([]);
    const [reviewSummary, setReviewSummary] = useState({
        count: 0,
        averageRating: 0,
        ratingCounts: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
    });
    const [reviewsLoading, setReviewsLoading] = useState(true);
    const [reviewRating, setReviewRating] = useState(0);
    const [reviewHover, setReviewHover] = useState(0);
    const [reviewComment, setReviewComment] = useState("");
    const [reviewSubmitting, setReviewSubmitting] = useState(false);
    const [deletingReviewId, setDeletingReviewId] = useState("");

    const reviewFormRef = useRef(null);
    const reviewTextareaRef = useRef(null);

    const currentUserId = String(user?._id || user?.userId || "");

    const myReview = currentUserId
        ? reviews.find(
              (review) => String(review.userId || "") === currentUserId
          )
        : null;

    // ================= RELATED PRODUCTS =================

    const [relatedProducts, setRelatedProducts] = useState([]);
    const [relatedLoading, setRelatedLoading] = useState(false);

    // ================= RELATED PRODUCTS SLIDER =================
    const [relatedIndex, setRelatedIndex] = useState(0);
    const [isRelatedHovered, setIsRelatedHovered] = useState(false);
    const [itemsPerPage, setItemsPerPage] = useState(6);

    useEffect(() => {
        const updateItemsPerPage = () => {
            const w = window.innerWidth;
            if (w < 640) setItemsPerPage(2);
            else if (w < 768) setItemsPerPage(3);
            else if (w < 1024) setItemsPerPage(4);
            else if (w < 1280) setItemsPerPage(5);
            else setItemsPerPage(6);
        };

        updateItemsPerPage();
        window.addEventListener("resize", updateItemsPerPage);
        return () => window.removeEventListener("resize", updateItemsPerPage);
    }, []);

    const maxRelatedIndex = Math.max(0, relatedProducts.length - itemsPerPage);

    useEffect(() => {
        setRelatedIndex(0);
    }, [relatedProducts]);

    useEffect(() => {
        if (relatedIndex > maxRelatedIndex) {
            setRelatedIndex(maxRelatedIndex);
        }
    }, [maxRelatedIndex, relatedIndex]);

    useEffect(() => {
        if (!relatedProducts || relatedProducts.length <= itemsPerPage || isRelatedHovered) return;

        const timer = setInterval(() => {
            setRelatedIndex((prev) => (prev >= maxRelatedIndex ? 0 : prev + 1));
        }, 3500);

        return () => clearInterval(timer);
    }, [relatedProducts, itemsPerPage, maxRelatedIndex, isRelatedHovered]);

    const handlePrevRelated = () => {
        if (!relatedProducts || relatedProducts.length <= itemsPerPage) return;
        setRelatedIndex((prev) => (prev <= 0 ? maxRelatedIndex : prev - 1));
    };

    const handleNextRelated = () => {
        if (!relatedProducts || relatedProducts.length <= itemsPerPage) return;
        setRelatedIndex((prev) => (prev >= maxRelatedIndex ? 0 : prev + 1));
    };

    const wishlist = isWished(product?._id || id);


    // ================= FETCH PRODUCT =================

    useEffect(() => {
        let isMounted = true;

        const fetchProduct = async (isInitial = false) => {
            try {
                if (isInitial) {
                    setLoading(true);
                    setError("");
                }

                const response = await axios.get(
                    `https://koly-server.vercel.app/products/${id}`
                );

                const foundProduct = response.data?.product;

                if (!foundProduct) {
                    if (isMounted) {
                        setError("Product not found");
                    }
                    return;
                }

                if (!isMounted) return;

                setProduct(foundProduct);
                setError("");

                if (isInitial) {
                    if (foundProduct.colors?.length > 0) {
                        setSelectedColor(foundProduct.colors[0]);
                    }

                    if (foundProduct.sizes?.length > 0) {
                        setSelectedSize(foundProduct.sizes[0]);
                    }

                    setQuantity(1);

                    const hasSpecs =
                        (Array.isArray(foundProduct.specifications) &&
                            foundProduct.specifications.length > 0) ||
                        (typeof foundProduct.specifications === "string" &&
                            foundProduct.specifications.trim() !== "[]" &&
                            foundProduct.specifications.trim() !== "");

                    if (hasSpecs) {
                        setActiveTab("specification");
                    } else {
                        setActiveTab("description");
                    }
                } else {
                    const maxQty = Number(
                        foundProduct.quantity || 0
                    );

                    setQuantity((prev) => {
                        if (isProductOutOfStock(foundProduct)) {
                            return prev;
                        }

                        if (prev > maxQty && maxQty > 0) {
                            return maxQty;
                        }

                        return prev;
                    });
                }
            } catch (err) {
                console.error("Product fetch error:", err);

                if (isMounted && isInitial) {
                    setError("Failed to load product");
                }
            } finally {
                if (isMounted && isInitial) {
                    setLoading(false);
                }
            }
        };

        fetchProduct(true);

        const pollInterval = setInterval(() => {
            if (document.visibilityState === "visible") {
                fetchProduct(false);
            }
        }, 5000);

        const handleVisibilityChange = () => {
            if (document.visibilityState === "visible") {
                fetchProduct(false);
            }
        };

        document.addEventListener(
            "visibilitychange",
            handleVisibilityChange
        );

        return () => {
            isMounted = false;

            clearInterval(pollInterval);

            document.removeEventListener(
                "visibilitychange",
                handleVisibilityChange
            );
        };
    }, [id]);


    // ================= FETCH REVIEWS =================

    const fetchReviews = async () => {
        try {
            setReviewsLoading(true);

            const response = await axios.get(
                `https://koly-server.vercel.app/products/${id}/reviews`
            );

            const data = response.data || {};

            setReviews(
                Array.isArray(data.reviews) ? data.reviews : []
            );

            setReviewSummary({
                count: Number(data.count || 0),
                averageRating: Number(data.averageRating || 0),
                ratingCounts: data.ratingCounts || {},
            });
        } catch (err) {
            console.error("Reviews fetch error:", err);

            setReviews([]);
            setReviewSummary({
                count: 0,
                averageRating: 0,
                ratingCounts: {},
            });
        } finally {
            setReviewsLoading(false);
        }
    };

    useEffect(() => {
        fetchReviews();
    }, [id]);

    // Keep the form in sync with the customer's existing review so a
    // second submission edits it instead of creating a duplicate.
    useEffect(() => {
        if (myReview) {
            setReviewRating(Number(myReview.rating) || 0);
            setReviewComment(myReview.comment || "");
        } else {
            setReviewRating(0);
            setReviewComment("");
        }
    }, [reviews, currentUserId]);


    // ================= RELATED PRODUCTS =================

    useEffect(() => {
        if (!product?.category) {
            setRelatedProducts([]);
            return;
        }

        let isMounted = true;

        const fetchRelatedProducts = async () => {
            try {
                setRelatedLoading(true);

                const response = await axios.get(
                    "https://koly-server.vercel.app/products"
                );

                if (!isMounted) return;

                const products = Array.isArray(
                    response.data?.products
                )
                    ? response.data.products
                    : Array.isArray(response.data)
                    ? response.data
                    : [];

                const currentProductId = String(
                    product._id || id
                );

                const currentCategory = String(
                    product.category || ""
                )
                    .trim()
                    .toLowerCase();

                let sameCategoryProducts = products.filter((item) => {
                    const itemId = String(item?._id || "");
                    const itemCategory = String(item?.category || "")
                        .trim()
                        .toLowerCase();

                    return (
                        itemId !== currentProductId &&
                        itemCategory === currentCategory
                    );
                });

                // If same category has fewer than 6 items, append other products as recommendations
                if (sameCategoryProducts.length < 6) {
                    const otherProducts = products.filter((item) => {
                        const itemId = String(item?._id || "");
                        const itemCategory = String(item?.category || "")
                            .trim()
                            .toLowerCase();

                        return (
                            itemId !== currentProductId &&
                            itemCategory !== currentCategory
                        );
                    });
                    sameCategoryProducts = [...sameCategoryProducts, ...otherProducts];
                }

                // Fisher-Yates Random Shuffle
                const shuffled = [...sameCategoryProducts];
                for (let i = shuffled.length - 1; i > 0; i--) {
                    const j = Math.floor(Math.random() * (i + 1));
                    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
                }

                setRelatedProducts(shuffled);
            } catch (error) {
                console.error(
                    "Related products fetch error:",
                    error
                );

                if (isMounted) {
                    setRelatedProducts([]);
                }
            } finally {
                if (isMounted) {
                    setRelatedLoading(false);
                }
            }
        };

        fetchRelatedProducts();

        return () => {
            isMounted = false;
        };
    }, [product, id]);


    // ================= DYNAMIC SEO =================

    useEffect(() => {
        if (!product) return;

        const name = String(product.productName || "").trim();
        if (!name) return;

        const baseUrl = "https://www.rtsbd.com";
        const apiBase = "https://koly-server.vercel.app";
        const pageUrl = `${baseUrl}/product/${id}`;
        const price = Number(
            product.discountedPrice ?? product.price ?? 0
        );
        const imageList = Array.isArray(product.images)
            ? product.images.filter(Boolean)
            : [];
        const resolveImage = (value) =>
            /^https?:\/\//.test(value) ? value : `${apiBase}${value}`;
        const primaryImage = imageList.length
            ? resolveImage(imageList[0])
            : `${baseUrl}/og-image.jpg`;
        const plainDescription = String(product.description || "")
            .replace(/<[^>]*>/g, " ")
            .replace(/&nbsp;/g, " ")
            .replace(/&amp;/g, "&")
            .replace(/&quot;/g, '"')
            .replace(/\s+/g, " ")
            .trim();

        const description = (
            plainDescription || `${name} available at Real Tech Solutions.`
        ).slice(0, 160);

        const setMeta = (selector, attribute, value) => {
            let element = document.head.querySelector(selector);
            if (!element) {
                element = document.createElement("meta");
                element.setAttribute(attribute[0], attribute[1]);
                document.head.appendChild(element);
            }
            element.setAttribute("content", value);
        };

        document.title = `${name} | Real Tech Solutions`;
        setMeta('meta[name="description"]', ["name", "description"], description);
        setMeta('meta[property="og:title"]', ["property", "og:title"], name);
        setMeta('meta[property="og:description"]', ["property", "og:description"], description);
        setMeta('meta[property="og:url"]', ["property", "og:url"], pageUrl);
        setMeta('meta[property="og:image"]', ["property", "og:image"], primaryImage);
        setMeta('meta[name="twitter:title"]', ["name", "twitter:title"], name);
        setMeta('meta[name="twitter:description"]', ["name", "twitter:description"], description);
        setMeta('meta[name="twitter:image"]', ["name", "twitter:image"], primaryImage);

        let canonical = document.head.querySelector('link[rel="canonical"]');
        if (!canonical) {
            canonical = document.createElement("link");
            canonical.setAttribute("rel", "canonical");
            document.head.appendChild(canonical);
        }
        canonical.setAttribute("href", pageUrl);

        const schema = {
            "@context": "https://schema.org",
            "@type": "Product",
            name,
            image: imageList.map(resolveImage),
            description,
            sku: String(product.productId || product._id || id),
            category: product.category || undefined,
            brand: {
                "@type": "Brand",
                name: "Real Tech Solutions",
            },
            offers: {
                "@type": "Offer",
                url: pageUrl,
                priceCurrency: "BDT",
                price: Number.isFinite(price) ? price : undefined,
                availability:
                    Number(product.quantity) > 0
                        ? "https://schema.org/InStock"
                        : "https://schema.org/OutOfStock",
                itemCondition: "https://schema.org/NewCondition",
            },
        };

        const schemaId = "product-jsonld";
        let script = document.head.querySelector(
            `script[data-id="${schemaId}"]`
        );
        if (!script) {
            script = document.createElement("script");
            script.setAttribute("type", "application/ld+json");
            script.setAttribute("data-id", schemaId);
            document.head.appendChild(script);
        }
        script.textContent = JSON.stringify(schema);

        return () => {
            script?.remove();
        };
    }, [product, id]);

    // ================= AUTO IMAGE SLIDER =================

    useEffect(() => {
        if (
            !product?.images?.length ||
            product.images.length <= 1
        ) {
            return;
        }

        const interval = setInterval(() => {
            setSelectedImage((prev) => {
                const totalImages =
                    product.images.length;

                return (prev + 1) % totalImages;
            });
        }, 3000);

        return () => clearInterval(interval);
    }, [product]);


    // ================= NEXT IMAGE =================

    const nextImage = () => {
        if (!product?.images?.length) return;

        setSelectedImage((prev) => {
            return (
                (prev + 1) %
                product.images.length
            );
        });
    };


    // ================= PREVIOUS IMAGE =================

    const previousImage = () => {
        if (!product?.images?.length) return;

        setSelectedImage((prev) => {
            return prev === 0
                ? product.images.length - 1
                : prev - 1;
        });
    };


    // ================= LOADING =================

    if (loading) {
        return (
            <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                <div className="grid grid-cols-1 gap-10 lg:grid-cols-2">

                    {/* Image Skeleton */}

                    <div>
                        <div className="h-[420px] w-full animate-pulse bg-gray-100 sm:h-[500px]" />

                        <div className="mt-4 flex gap-3 overflow-hidden">
                            {[1, 2, 3, 4].map((item) => (
                                <div
                                    key={item}
                                    className="h-20 w-20 shrink-0 animate-pulse bg-gray-100"
                                />
                            ))}
                        </div>
                    </div>


                    {/* Content Skeleton */}

                    <div className="space-y-6">
                        <div className="h-8 w-4/5 animate-pulse bg-gray-100" />

                        <div className="h-5 w-32 animate-pulse bg-gray-100" />

                        <div className="space-y-3">
                            <div className="h-4 w-full animate-pulse bg-gray-100" />
                            <div className="h-4 w-5/6 animate-pulse bg-gray-100" />
                            <div className="h-4 w-4/6 animate-pulse bg-gray-100" />
                        </div>

                        <div className="h-12 w-48 animate-pulse bg-gray-100" />

                        <div className="h-12 w-full animate-pulse bg-gray-100" />

                        <div className="h-12 w-full animate-pulse bg-gray-100" />
                    </div>
                </div>
            </div>
        );
    }


    // ================= ERROR =================

    if (error || !product) {
        return (
            <div className="mx-auto flex min-h-[500px] w-full max-w-7xl items-center justify-center px-4">
                <div className="text-center">

                    <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center border border-red-100 bg-red-50">
                        <span className="text-2xl text-red-500">
                            !
                        </span>
                    </div>

                    <h2 className="text-xl font-semibold text-gray-900">
                        {error || "Product not found"}
                    </h2>

                    <p className="mt-2 text-sm text-gray-500">
                        Sorry, we couldn't find the product you're looking for.
                    </p>
                </div>
            </div>
        );
    }


    // ================= PRODUCT DATA =================

    const {
        productName,
        description,
        keyFeatures = [],
        specifications = [],
        images = [],
        price,
        discountedPrice,
        discount,
        quantity: stock,
        unit,
        colors = [],
        sizes = [],
        hasColors,
        hasSizes,
        category,
    } = product;

    const parsedSpecifications = (() => {
        if (!specifications) return [];
        let list = specifications;
        if (typeof list === "string") {
            try {
                list = JSON.parse(list);
            } catch {
                return [];
            }
        }
        if (!Array.isArray(list)) return [];

        const grouped = [];
        list.forEach((item) => {
            if (!item) return;
            if (Array.isArray(item.fields)) {
                const validFields = item.fields
                    .map((f) => ({
                        key: String(f?.key || "").trim(),
                        value: String(f?.value || "").trim(),
                    }))
                    .filter((f) => f.key && f.value);

                if (validFields.length > 0) {
                    const groupName = String(
                        item.groupName || "General"
                    ).trim();
                    const existing = grouped.find(
                        (g) =>
                            g.groupName.toLowerCase() ===
                            groupName.toLowerCase()
                    );
                    if (existing) {
                        existing.fields.push(...validFields);
                    } else {
                        grouped.push({
                            groupName: groupName || "General",
                            fields: validFields,
                        });
                    }
                }
            } else if (item.key && item.value) {
                const groupName = String(item.group || "General").trim();
                const key = String(item.key || "").trim();
                const value = String(item.value || "").trim();
                if (key && value) {
                    const existing = grouped.find(
                        (g) =>
                            g.groupName.toLowerCase() ===
                            groupName.toLowerCase()
                    );
                    if (existing) {
                        existing.fields.push({ key, value });
                    } else {
                        grouped.push({
                            groupName: groupName || "General",
                            fields: [{ key, value }],
                        });
                    }
                }
            }
        });

        return grouped;
    })();

    const quickHighlightSpecs = parsedSpecifications
        .flatMap((g) => g.fields)
        .slice(0, 5);
    const totalSpecCount = parsedSpecifications.reduce(
        (acc, g) => acc + g.fields.length,
        0
    );


    // ================= PRODUCT TYPE =================

    const normalizedUnit = String(unit || "")
        .trim()
        .toLowerCase();

    const isKgProduct =
        normalizedUnit === "kg" ||
        normalizedUnit === "kilogram" ||
        normalizedUnit === "kilograms";


    // ================= QUANTITY SETTINGS =================

    const quantityStep = isKgProduct ? 0.5 : 1;

    const minQuantity = 1;

    const maxQuantity = Number(stock || 0);


    // ================= IMAGE URL =================

    const currentImage = images[selectedImage]
        ? (images[selectedImage].startsWith("http://") || images[selectedImage].startsWith("https://") ? images[selectedImage] : `https://koly-server.vercel.app${images[selectedImage]}`)
        : null;


    // ================= QUANTITY =================

    const increaseQuantity = () => {
        const nextQuantity = Number(
            (quantity + quantityStep).toFixed(2)
        );

        if (nextQuantity <= maxQuantity) {
            setQuantity(nextQuantity);
        }
    };


    const decreaseQuantity = () => {
        const nextQuantity = Number(
            (quantity - quantityStep).toFixed(2)
        );

        if (nextQuantity >= minQuantity) {
            setQuantity(nextQuantity);
        }
    };


    // ================= PRICE =================

    const finalPrice =
        Number(discount || 0) > 0
            ? Number(discountedPrice || 0)
            : Number(price || 0);

    const totalPrice =
        finalPrice * Number(quantity || 0);

    const isOutOfStock =
        isProductOutOfStock(product);


    // ================= ADD TO CART =================

    const handleAddToCart = async () => {
        if (isOutOfStock) return;

        try {
            await addToCart({
                productId: product._id || id,
                quantity,
                color: selectedColor,
                size: selectedSize,
                product,
            });

            await Swal.fire({
                icon: "success",
                title: "Added to cart",
                timer: 1200,
                showConfirmButton: false,
            });
        } catch (error) {
            console.error("Cart Error:", error);

            await Swal.fire({
                icon: "error",
                title: "Could not add to cart",
                text:
                    error.response?.data?.message ||
                    "Please try again.",
                confirmButtonColor: PRIMARY,
            });
        }
    };


    // ================= BUY NOW =================

    const handleBuyNow = async () => {
        if (isOutOfStock) return;

        try {
            await addToCart({
                productId: product._id || id,
                quantity,
                color: selectedColor,
                size: selectedSize,
                product,
            });
        } catch (error) {
            console.error("Buy Now Cart Error:", error);
        }

        navigate("/checkout", {
            state: {
                source: "single",
                items: [
                    {
                        productId: product._id || id,
                        quantity,
                        color: selectedColor,
                        size: selectedSize,
                        product,
                    },
                ],
            },
        });
    };


    // ================= ASK QUESTION =================

    const handleSubmitQuestion = async (e) => {
        e.preventDefault();

        if (!user) {
            await Swal.fire({
                icon: "info",
                title: "Please login",
                text: "Login to ask a question about this product.",
                confirmButtonColor: PRIMARY,
            });

            navigate("/login");
            return;
        }

        const trimmedQuestion =
            questionText.trim();

        if (!trimmedQuestion) {
            await Swal.fire({
                icon: "warning",
                title: "Question is required",
                text: "Please write your question before submitting.",
                confirmButtonColor: PRIMARY,
            });

            return;
        }

        try {
            setQuestionSubmitting(true);

            const questionData = {
                name:
                    user?.displayName ||
                    user?.name ||
                    user?.firstName ||
                    "",

                phone:
                    user?.phone ||
                    user?.phoneNumber ||
                    user?.mobile ||
                    "",

                email:
                    user?.email ||
                    "",

                productName:
                    productName,

                productId:
                    product?._id ||
                    id,

                question:
                    trimmedQuestion,
            };

            const response = await axios.post(
                "https://koly-server.vercel.app/product-questions",
                questionData
            );

            if (response.data.success) {
                await Swal.fire({
                    icon: "success",
                    title: "Question submitted",
                    text:
                        response.data.message ||
                        "Thank you! Your question has been submitted successfully.",
                    confirmButtonColor: PRIMARY,
                });

                setQuestionText("");
            }
        } catch (err) {
            console.error(
                "Question submit error:",
                err
            );

            await Swal.fire({
                icon: "error",
                title: "Could not submit question",
                text:
                    err.response?.data?.message ||
                    "Something went wrong. Please try again.",
                confirmButtonColor: PRIMARY,
            });
        } finally {
            setQuestionSubmitting(false);
        }
    };


    // ================= SUBMIT REVIEW =================

    const goToReviews = () => {
        setActiveTab("reviews");

        const el = document.getElementById("product-tabs-section");
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    };

    const handleSubmitReview = async (e) => {
        e.preventDefault();

        if (!user) {
            await Swal.fire({
                icon: "info",
                title: "Please login",
                text: "Login to rate this product and write a review.",
                confirmButtonColor: PRIMARY,
            });

            navigate("/login");
            return;
        }

        if (!reviewRating) {
            await Swal.fire({
                icon: "warning",
                title: "Rating required",
                text: "Please choose a star rating before submitting.",
                confirmButtonColor: PRIMARY,
            });

            return;
        }

        const trimmedComment = reviewComment.trim();

        if (!trimmedComment) {
            await Swal.fire({
                icon: "warning",
                title: "Review is required",
                text: "Please write your review before submitting.",
                confirmButtonColor: PRIMARY,
            });

            return;
        }

        try {
            setReviewSubmitting(true);

            const response = await axios.post(
                `https://koly-server.vercel.app/products/${id}/reviews`,
                { rating: reviewRating, comment: trimmedComment },
                { withCredentials: true }
            );

            if (response.data?.success) {
                await Swal.fire({
                    icon: "success",
                    title: myReview
                        ? "Review updated"
                        : "Review submitted",
                    text:
                        response.data.message ||
                        "Thank you for your feedback!",
                    timer: 1600,
                    showConfirmButton: false,
                });

                await fetchReviews();
            }
        } catch (err) {
            console.error("Review submit error:", err);

            await Swal.fire({
                icon: "error",
                title: "Could not submit review",
                text:
                    err.response?.data?.message ||
                    "Something went wrong. Please try again.",
                confirmButtonColor: PRIMARY,
            });
        } finally {
            setReviewSubmitting(false);
        }
    };


    // ================= EDIT / DELETE REVIEW =================

    const handleEditReview = () => {
        if (!myReview) return;

        setReviewRating(Number(myReview.rating) || 0);
        setReviewComment(myReview.comment || "");

        if (reviewFormRef.current) {
            reviewFormRef.current.scrollIntoView({
                behavior: "smooth",
                block: "center",
            });
        }

        window.setTimeout(() => {
            reviewTextareaRef.current?.focus();
        }, 350);
    };

    const handleDeleteReview = async (review) => {
        if (!user || !review?._id) return;

        const confirmation = await Swal.fire({
            icon: "warning",
            title: "Delete your review?",
            text: "This action cannot be undone.",
            showCancelButton: true,
            confirmButtonText: "Delete",
            confirmButtonColor: "#DC2626",
            cancelButtonColor: "#6B7280",
        });

        if (!confirmation.isConfirmed) return;

        try {
            setDeletingReviewId(review._id);

            await axios.delete(
                `https://koly-server.vercel.app/products/${id}/reviews/${review._id}`,
                { withCredentials: true }
            );

            await fetchReviews();

            await Swal.fire({
                icon: "success",
                title: "Review deleted",
                timer: 1400,
                showConfirmButton: false,
            });
        } catch (err) {
            console.error("Review delete error:", err);

            await Swal.fire({
                icon: "error",
                title: "Could not delete review",
                text:
                    err.response?.data?.message ||
                    "Something went wrong. Please try again.",
                confirmButtonColor: PRIMARY,
            });
        } finally {
            setDeletingReviewId("");
        }
    };


    // ================= QUANTITY TEXT =================

    const formatQuantityVal = (val) => {
        const num = Number(val || 0);
        if (num % 1 === 0) return num.toString();
        return parseFloat(num.toFixed(2)).toString();
    };

    const quantityText = isKgProduct
        ? `${formatQuantityVal(quantity)} kg`
        : quantity;


    // ================= AVAILABLE STOCK TEXT =================

    const stockText = isKgProduct
        ? `${formatQuantityVal(stock)} kg available`
        : `${stock} ${unit || "unit"} available`;


    return (
        <main className="min-h-screen bg-gray-50/60">

            <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">

                {/* =====================================================
                    PRODUCT SECTION
                ====================================================== */}

                <div className="grid grid-cols-1 gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12">

                    {/* =================================================
                        LEFT SIDE
                    ================================================== */}

                    <div className="min-w-0">

                        {/* ================= MAIN IMAGE ================= */}

                        <div className="relative overflow-hidden border border-gray-100 bg-white shadow-sm">

                            {/* Discount Badge */}

                            {Number(discount || 0) > 0 && (
                                <div className="absolute left-4 top-4 z-20 bg-[#2563EB] px-3 py-1.5 text-xs font-bold text-white shadow-sm">
                                    {discount}% OFF
                                </div>
                            )}


                            {/* Wishlist */}

                            <button
                                type="button"
                                onClick={async () => {
                                    try {
                                        await toggleWishlist(
                                            product?._id || id
                                        );
                                    } catch (err) {
                                        console.error(
                                            "Wishlist Error:",
                                            err
                                        );

                                        await Swal.fire({
                                            icon: "error",
                                            title: "Could not update wishlist",
                                            text:
                                                err.response?.data
                                                    ?.message ||
                                                "Please try again.",
                                            confirmButtonColor:
                                                PRIMARY,
                                        });
                                    }
                                }}
                                className={`absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center bg-white/95 backdrop-blur transition duration-200 hover:scale-105 ${
                                    wishlist
                                        ? "text-red-500"
                                        : "text-gray-600 hover:text-red-500"
                                }`}
                                aria-label="Add to wishlist"
                            >
                                <Heart
                                    size={19}
                                    className={
                                        wishlist
                                            ? "fill-red-500 text-red-500"
                                            : ""
                                    }
                                />
                            </button>


                            {/* Previous Button */}

                            {images.length > 1 && (
                                <button
                                    type="button"
                                    onClick={previousImage}
                                    className="absolute left-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-gray-100 bg-white/90 text-gray-600 shadow-sm backdrop-blur transition hover:bg-white hover:text-[#2563EB]"
                                    aria-label="Previous image"
                                >
                                    <ChevronLeft size={20} />
                                </button>
                            )}


                            {/* Image */}

                            <div className="flex h-[380px] w-full items-center justify-center p-6 sm:h-[480px] sm:p-10">
                                {currentImage ? (
                                    <img
                                        key={selectedImage}
                                        src={currentImage}
                                        alt={productName}
                                        className="h-full w-full object-contain animate-[fadeIn_0.5s_ease-in-out]"
                                    />
                                ) : (
                                    <div className="text-sm text-gray-400">
                                        No Image Available
                                    </div>
                                )}
                            </div>


                            {/* Next Button */}

                            {images.length > 1 && (
                                <button
                                    type="button"
                                    onClick={nextImage}
                                    className="absolute right-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-gray-100 bg-white/90 text-gray-600 shadow-sm backdrop-blur transition hover:bg-white hover:text-[#2563EB]"
                                    aria-label="Next image"
                                >
                                    <ChevronRight size={20} />
                                </button>
                            )}


                            {/* Image Counter */}

                            {images.length > 1 && (
                                <div className="absolute bottom-4 left-1/2 z-20 -translate-x-1/2 bg-black/60 px-3 py-1 text-xs font-medium text-white backdrop-blur">
                                    {selectedImage + 1} /{" "}
                                    {images.length}
                                </div>
                            )}
                        </div>


                        {/* ================= THUMBNAILS ================= */}

                        {images.length > 0 && (
                            <div className="mt-4 flex gap-3 overflow-x-auto pb-1">
                                {images.map(
                                    (image, index) => {
                                        const thumbnailUrl =
                                            image && (image.startsWith("http://") || image.startsWith("https://"))
                                                ? image
                                                : `https://koly-server.vercel.app${image}`;

                                        return (
                                            <button
                                                key={index}
                                                type="button"
                                                onClick={() =>
                                                    setSelectedImage(
                                                        index
                                                    )
                                                }
                                                className={`relative h-20 w-20 shrink-0 overflow-hidden bg-white transition-all duration-200 sm:h-24 sm:w-24 ${
                                                    selectedImage ===
                                                    index
                                                        ? "border-2 border-[#2563EB] shadow-sm"
                                                        : "border border-gray-200 hover:border-[#2563EB]"
                                                }`}
                                            >
                                                <img
                                                    src={
                                                        thumbnailUrl
                                                    }
                                                    alt={`${productName} ${
                                                        index + 1
                                                    }`}
                                                    className="h-full w-full object-contain p-1"
                                                />

                                                {selectedImage ===
                                                    index && (
                                                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#2563EB]" />
                                                )}
                                            </button>
                                        );
                                    }
                                )}
                            </div>
                        )}
                    </div>


                    {/* =================================================
                        RIGHT SIDE
                    ================================================== */}

                    <div className="min-w-0">

                        {/* Product Name */}

                        <div>
                            <h1 className="break-words text-2xl font-bold leading-tight tracking-tight text-gray-900 sm:text-3xl lg:text-[34px]">
                                {productName}
                            </h1>


                            {/* Category */}

                            {category && (
                                <div className="mt-2">
                                    <span className="text-xs font-medium uppercase tracking-wider text-[#2563EB]">
                                        {category}
                                    </span>
                                </div>
                            )}


                            {/* Rating Summary */}

                            <button
                                type="button"
                                onClick={goToReviews}
                                className="mt-3 flex flex-wrap items-center gap-2 text-left"
                            >
                                <Stars
                                    value={reviewSummary.averageRating}
                                    size={16}
                                />

                                <span className="text-sm font-semibold text-gray-900">
                                    {reviewSummary.count > 0
                                        ? reviewSummary.averageRating.toFixed(1)
                                        : "No reviews yet"}
                                </span>

                                {reviewSummary.count > 0 && (
                                    <span className="text-sm text-gray-500">
                                        ({reviewSummary.count} review
                                        {reviewSummary.count === 1 ? "" : "s"})
                                    </span>
                                )}

                                <span className="text-xs font-medium text-[#2563EB] hover:underline">
                                    {reviewSummary.count > 0
                                        ? "View reviews"
                                        : "Be the first to review"}
                                </span>
                            </button>


                            {/* Stock */}

                            <div className="mt-4 flex items-center justify-between gap-3">

                                {isOutOfStock ? (
                                    <div className="flex h-8 items-center bg-red-600 px-3">
                                        <span className="text-xs font-bold uppercase tracking-wide text-white">
                                            Out of Stock
                                        </span>
                                    </div>
                                ) : (
                                    <div className="flex h-8 items-center bg-[#2563EB] px-3">
                                        <span className="text-xs font-bold uppercase tracking-wide text-white">
                                            In Stock
                                        </span>
                                    </div>
                                )}


                                {!isOutOfStock && (
                                    <div className="flex h-8 items-center bg-[#2563EB] px-3">
                                        <span className="text-xs font-semibold text-white">
                                            {stockText}
                                        </span>
                                    </div>
                                )}
                            </div>
                        </div>


                        {/* ================= PRICE ================= */}

                        <div className="mt-6 border border-gray-200 bg-white shadow-sm">
                            <div className="p-5 sm:p-6">

                                <div className="flex flex-wrap items-end justify-between gap-4">

                                    <div>
                                        <p className="mb-1 text-xs font-medium uppercase tracking-wider text-gray-400">
                                            Current Price
                                        </p>

                                        <div className="flex items-baseline gap-3">
                                            <span className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                                                ৳{finalPrice.toFixed(2)}
                                            </span>

                                            {Number(
                                                discount || 0
                                            ) > 0 && (
                                                <span className="text-sm text-gray-400 line-through sm:text-base">
                                                    ৳{Number(
                                                        price || 0
                                                    ).toFixed(2)}
                                                </span>
                                            )}
                                        </div>

                                        {isKgProduct && (
                                            <p className="mt-1.5 text-xs text-gray-500">
                                                Price per 1 kg
                                            </p>
                                        )}
                                    </div>


                                    {Number(
                                        discount || 0
                                    ) > 0 && (
                                        <div className="bg-[#2563EB] px-4 py-2.5 text-center">
                                            <p className="text-[10px] font-medium uppercase tracking-wider text-white/80">
                                                Special Offer
                                            </p>

                                            <p className="mt-0.5 text-sm font-bold text-white">
                                                {discount}% OFF
                                            </p>
                                        </div>
                                    )}
                                </div>


                                {Number(discount || 0) >
                                    0 && (
                                    <div className="my-5 border-t border-gray-100" />
                                )}


                                {Number(discount || 0) >
                                    0 && (
                                    <div className="flex items-center justify-between gap-4">

                                        <div>
                                            <p className="text-sm font-semibold text-gray-800">
                                                You're saving
                                            </p>

                                            <p className="mt-0.5 text-xs text-gray-400">
                                                Limited-time discount on this product
                                            </p>
                                        </div>

                                        <span className="text-base font-bold text-[#2563EB]">
                                            ৳{(
                                                Number(
                                                    price || 0
                                                ) -
                                                Number(
                                                    discountedPrice ||
                                                        0
                                                )
                                            ).toFixed(2)}
                                        </span>
                                    </div>
                                )}


                                {Number(discount || 0) >
                                    0 && (
                                    <div className="mt-4 border-l-4 border-[#1D4ED8] bg-[#2563EB] px-3 py-2.5">
                                        <p className="text-xs leading-5 text-white">
                                            Great value! Enjoy this special price while the offer is available.
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>


                        {/* ================= KEY FEATURES ================= */}

                        {keyFeatures.length > 0 && (
                            <div className="mt-6 border border-gray-100 bg-white p-5 shadow-sm sm:p-6">

                                <h2 className="text-base font-semibold text-gray-900">
                                    Key Features
                                </h2>

                                <ul className="mt-4 space-y-2.5">
                                    {keyFeatures.map(
                                        (
                                            feature,
                                            index
                                        ) => (
                                            <li
                                                key={index}
                                                className="flex items-start gap-3 text-sm leading-6 text-gray-600"
                                            >
                                                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#2563EB]" />

                                                <span className="break-words">
                                                    {feature}
                                                </span>
                                            </li>
                                        )
                                    )}
                                </ul>
                            </div>
                        )}

                        {/* ================= KEY SPECIFICATIONS (FALLBACK WHEN NO KEY FEATURES) ================= */}

                        {keyFeatures.length === 0 && quickHighlightSpecs.length > 0 && (
                            <div className="mt-6 border border-gray-100 bg-white p-5 shadow-sm sm:p-6">
                                <div className="flex items-center justify-between">
                                    <h2 className="text-base font-semibold text-gray-900">
                                        Key Specifications
                                    </h2>
                                    <button
                                        type="button"
                                        onClick={() => {
                                            setActiveTab("specification");
                                            const el = document.getElementById("product-tabs-section");
                                            if (el) el.scrollIntoView({ behavior: "smooth" });
                                        }}
                                        className="text-xs text-[#2563EB] hover:underline font-medium"
                                    >
                                        View All
                                    </button>
                                </div>

                                <ul className="mt-4 space-y-2.5">
                                    {quickHighlightSpecs.map((item, index) => (
                                        <li
                                            key={index}
                                            className="flex items-start gap-3 text-sm leading-6 text-gray-600"
                                        >
                                            <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#2563EB]" />
                                            <span className="break-words">
                                                <strong className="text-gray-800 font-medium">{item.key}:</strong> {item.value}
                                            </span>
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        )}


                        {/* ================= OPTIONS ================= */}

                        {(hasColors &&
                            colors.length > 0) ||
                        (hasSizes &&
                            sizes.length > 0) ? (
                            <div className="mt-6 border border-gray-100 bg-white p-5 shadow-sm sm:p-6">

                                {/* COLORS */}

                                {hasColors &&
                                    colors.length >
                                        0 && (
                                        <div>
                                            <div className="flex items-center justify-between">

                                                <h2 className="text-sm font-semibold text-gray-900">
                                                    Color
                                                </h2>

                                                <span className="text-xs text-gray-400">
                                                    {selectedColor}
                                                </span>
                                            </div>

                                            <div className="mt-3 flex flex-wrap gap-2">
                                                {colors.map(
                                                    (
                                                        color
                                                    ) => (
                                                        <button
                                                            key={
                                                                color
                                                            }
                                                            type="button"
                                                            onClick={() =>
                                                                setSelectedColor(
                                                                    color
                                                                )
                                                            }
                                                            className={`border px-4 py-2 text-sm font-medium transition ${
                                                                selectedColor ===
                                                                color
                                                                    ? "border-[#2563EB] bg-[#2563EB] text-white shadow-sm"
                                                                    : "border-gray-200 bg-white text-gray-700 hover:border-[#2563EB] hover:text-[#2563EB]"
                                                            }`}
                                                        >
                                                            {
                                                                color
                                                            }
                                                        </button>
                                                    )
                                                )}
                                            </div>
                                        </div>
                                    )}


                                {/* SIZES */}

                                {hasSizes &&
                                    sizes.length >
                                        0 && (
                                        <div
                                            className={
                                                hasColors &&
                                                colors.length >
                                                    0
                                                    ? "mt-6 border-t border-gray-100 pt-6"
                                                    : ""
                                            }
                                        >
                                            <div className="flex items-center justify-between">

                                                <h2 className="text-sm font-semibold text-gray-900">
                                                    Size
                                                </h2>

                                                <span className="text-xs text-gray-400">
                                                    {selectedSize}
                                                </span>
                                            </div>

                                            <div className="mt-3 flex flex-wrap gap-2">
                                                {sizes.map(
                                                    (
                                                        size
                                                    ) => (
                                                        <button
                                                            key={
                                                                size
                                                            }
                                                            type="button"
                                                            onClick={() =>
                                                                setSelectedSize(
                                                                    size
                                                                )
                                                            }
                                                            className={`min-w-12 border px-4 py-2 text-sm font-medium transition ${
                                                                selectedSize ===
                                                                size
                                                                    ? "border-[#2563EB] bg-[#2563EB] text-white shadow-sm"
                                                                    : "border-gray-200 bg-white text-gray-700 hover:border-[#2563EB] hover:text-[#2563EB]"
                                                            }`}
                                                        >
                                                            {
                                                                size
                                                            }
                                                        </button>
                                                    )
                                                )}
                                            </div>
                                        </div>
                                    )}
                            </div>
                        ) : null}


                        {/* ================= QUANTITY ================= */}

                        <div className="mt-6">

                            <div className="mb-3 flex items-center justify-between">

                                <p className="text-sm font-semibold text-gray-900">
                                    Quantity
                                </p>

                                {isKgProduct && (
                                    <span className="text-xs text-gray-400">
                                        Step: 0.5 kg
                                    </span>
                                )}
                            </div>


                            <div className="flex items-center justify-between gap-4">

                                {/* Quantity Controller */}

                                <div className="flex h-11 items-center overflow-hidden border border-gray-200 bg-white">

                                    {/* Minus */}

                                    <button
                                        type="button"
                                        onClick={
                                            decreaseQuantity
                                        }
                                        disabled={
                                            quantity <=
                                                minQuantity ||
                                            isOutOfStock
                                        }
                                        className="flex h-full w-11 items-center justify-center text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        <Minus size={16} />
                                    </button>


                                    {/* Quantity */}

                                    <span className="flex h-full min-w-20 items-center justify-center border-x border-gray-200 px-3 text-sm font-semibold text-gray-900">
                                        {quantityText}
                                    </span>


                                    {/* Plus */}

                                    <button
                                        type="button"
                                        onClick={
                                            increaseQuantity
                                        }
                                        disabled={
                                            quantity +
                                                quantityStep >
                                                maxQuantity ||
                                            isOutOfStock
                                        }
                                        className="flex h-full w-11 items-center justify-center text-gray-600 transition hover:bg-gray-50 disabled:cursor-not-allowed disabled:opacity-40"
                                    >
                                        <Plus size={16} />
                                    </button>
                                </div>


                                {/* Total */}

                                {quantity > 1 && (
                                    <div className="text-right">
                                        <p className="text-xs text-gray-400">
                                            Total
                                        </p>

                                        <p className="text-lg font-bold text-[#2563EB]">
                                            ৳{totalPrice.toFixed(2)}
                                        </p>
                                    </div>
                                )}
                            </div>


                            {isKgProduct &&
                                !isOutOfStock && (
                                    <p className="mt-2 text-xs text-gray-400">
                                        You can buy from 1 kg in 0.5 kg steps.
                                    </p>
                                )}
                        </div>


                        {/* ================= BUTTONS ================= */}

                        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

                            {/* Add To Cart */}

                            <button
                                type="button"
                                disabled={isOutOfStock}
                                onClick={
                                    handleAddToCart
                                }
                                className="flex h-12 items-center justify-center gap-2 border border-[#2563EB] bg-white px-5 text-sm font-semibold text-[#2563EB] transition-all duration-200 hover:bg-[#2563EB] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <ShoppingCart size={18} />
                                Add to Cart
                            </button>


                            {/* Buy Now */}

                            <button
                                type="button"
                                disabled={isOutOfStock}
                                onClick={handleBuyNow}
                                className="flex h-12 items-center justify-center gap-2 bg-[#2563EB] px-5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#1D4ED8] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Buy Now
                                <ArrowRight size={18} />
                            </button>
                        </div>


                        {/* ================= SERVICE FEATURES ================= */}

                        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">

                            {/* Secure Payment */}

                            <div className="flex items-center gap-3 border border-gray-100 bg-white p-3">

                                <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#2563EB] text-white">
                                    <ShieldCheck
                                        size={17}
                                        strokeWidth={2}
                                    />
                                </div>

                                <div>
                                    <p className="text-xs font-semibold text-gray-800">
                                        Secure Payment
                                    </p>

                                    <p className="text-[11px] text-gray-400">
                                        Safe & protected
                                    </p>
                                </div>
                            </div>


                            {/* Returns */}

                            <div className="flex items-center gap-3 border border-gray-100 bg-white p-3">

                                <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#2563EB] text-white">
                                    <RotateCcw
                                        size={17}
                                        strokeWidth={2}
                                    />
                                </div>

                                <div>
                                    <p className="text-xs font-semibold text-gray-800">
                                        Easy Returns
                                    </p>

                                    <p className="text-[11px] text-gray-400">
                                        Hassle-free
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>


                {/* =====================================================
                    DESCRIPTION & QUESTIONS
                ====================================================== */}

                <section
                    id="product-tabs-section"
                    className="mt-10 border border-gray-100 bg-white shadow-sm sm:mt-14"
                >

                    {/* Tabs */}

                    <div className="flex items-center gap-8 overflow-x-auto border-b border-gray-100 px-5 sm:px-7">

                        {/* Specification Tab */}

                        {parsedSpecifications.length > 0 && (
                            <button
                                type="button"
                                onClick={() =>
                                    setActiveTab(
                                        "specification"
                                    )
                                }
                                className={`shrink-0 border-b-2 py-4 text-sm transition-all duration-200 ${
                                    activeTab ===
                                    "specification"
                                        ? "border-[#2563EB] font-semibold text-[#2563EB]"
                                        : "border-transparent font-medium text-gray-500 hover:text-[#2563EB]"
                                }`}
                            >
                                Specification
                            </button>
                        )}

                        {/* Description Tab */}

                        <button
                            type="button"
                            onClick={() =>
                                setActiveTab(
                                    "description"
                                )
                            }
                            className={`shrink-0 border-b-2 py-4 text-sm transition-all duration-200 ${
                                activeTab ===
                                "description"
                                    ? "border-[#2563EB] font-semibold text-[#2563EB]"
                                    : "border-transparent font-medium text-gray-500 hover:text-[#2563EB]"
                            }`}
                        >
                            Description
                        </button>


                        {/* Questions Tab */}

                        <button
                            type="button"
                            onClick={() =>
                                setActiveTab(
                                    "questions"
                                )
                            }
                            className={`shrink-0 border-b-2 py-4 text-sm transition-all duration-200 ${
                                activeTab ===
                                "questions"
                                    ? "border-[#2563EB] font-semibold text-[#2563EB]"
                                    : "border-transparent font-medium text-gray-500 hover:text-[#2563EB]"
                            }`}
                        >
                            Questions
                        </button>


                        {/* Reviews Tab */}

                        <button
                            type="button"
                            onClick={() =>
                                setActiveTab(
                                    "reviews"
                                )
                            }
                            className={`shrink-0 border-b-2 py-4 text-sm transition-all duration-200 ${
                                activeTab ===
                                "reviews"
                                    ? "border-[#2563EB] font-semibold text-[#2563EB]"
                                    : "border-transparent font-medium text-gray-500 hover:text-[#2563EB]"
                            }`}
                        >
                            Reviews
                            {reviewSummary.count > 0 &&
                                ` (${reviewSummary.count})`}
                        </button>
                    </div>


                    {/* =================================================
                        SPECIFICATION CONTENT (GROUPED)
                    ================================================== */}

                    {activeTab === "specification" &&
                        parsedSpecifications.length > 0 && (
                            <div className="p-4 sm:p-7">
                                <div className="border border-gray-200 bg-white shadow-sm overflow-hidden">
                                    <div className="bg-gray-50/80 px-4 sm:px-6 py-3 border-b border-gray-200 flex flex-wrap items-center justify-between gap-x-3 gap-y-1">
                                        <h3 className="font-bold text-gray-900 text-sm sm:text-base">
                                            Specification
                                        </h3>
                                        <span className="text-[11px] sm:text-xs font-medium text-gray-500">
                                            {totalSpecCount} Details Across{" "}
                                            {parsedSpecifications.length} Categories
                                        </span>
                                    </div>

                                    {/* Phones: stacked groups, no cramped table columns */}
                                    <div className="divide-y divide-gray-200 md:hidden">
                                        {parsedSpecifications.map(
                                            (group, groupIndex) => (
                                                <div key={groupIndex}>
                                                    <div className="bg-gray-50/60 px-4 py-2.5 text-sm font-bold text-gray-900">
                                                        {group.groupName}
                                                    </div>
                                                    <dl className="divide-y divide-gray-100">
                                                        {group.fields.map(
                                                            (field, fieldIndex) => (
                                                                <div
                                                                    key={fieldIndex}
                                                                    className="px-4 py-2.5"
                                                                >
                                                                    <dt className="text-[11px] font-semibold uppercase tracking-wide text-gray-500">
                                                                        {field.key}
                                                                    </dt>
                                                                    <dd className="mt-0.5 text-sm text-gray-800 break-words">
                                                                        {field.value}
                                                                    </dd>
                                                                </div>
                                                            )
                                                        )}
                                                    </dl>
                                                </div>
                                            )
                                        )}
                                    </div>

                                    <div className="hidden overflow-x-auto md:block">
                                        <table className="w-full text-left text-sm border-collapse">
                                            <tbody>
                                                {parsedSpecifications.map(
                                                    (group, groupIndex) => (
                                                        <Fragment
                                                            key={groupIndex}
                                                        >
                                                            {group.fields.map(
                                                                (
                                                                    field,
                                                                    fieldIndex
                                                                ) => (
                                                                    <tr
                                                                        key={
                                                                            fieldIndex
                                                                        }
                                                                        className={`border-b border-gray-100 hover:bg-gray-50/70 transition-colors ${
                                                                            fieldIndex ===
                                                                                0 &&
                                                                            groupIndex >
                                                                                0
                                                                                ? "border-t border-gray-200"
                                                                                : ""
                                                                        }`}
                                                                    >
                                                                        {/* GROUP TITLE (Left Column - Spans All Rows in the Group) */}
                                                                        {fieldIndex ===
                                                                            0 && (
                                                                            <th
                                                                                rowSpan={
                                                                                    group
                                                                                        .fields
                                                                                        .length
                                                                                }
                                                                                scope="rowgroup"
                                                                                className="w-36 sm:w-48 py-3.5 px-4 sm:px-6 align-top font-bold text-gray-900 text-sm sm:text-base border-r border-gray-100 bg-gray-50/30"
                                                                            >
                                                                                {
                                                                                    group.groupName
                                                                                }
                                                                            </th>
                                                                        )}

                                                                        {/* ATTRIBUTE KEY (Middle Column) */}
                                                                        <td className="w-44 sm:w-60 py-3 px-3 sm:px-5 font-bold text-gray-900 align-top">
                                                                            {
                                                                                field.key
                                                                            }
                                                                        </td>

                                                                        {/* ATTRIBUTE VALUE (Right Column) */}
                                                                        <td className="py-3 px-3 sm:px-5 text-gray-700 align-top break-words">
                                                                            {
                                                                                field.value
                                                                            }
                                                                        </td>
                                                                    </tr>
                                                                )
                                                            )}
                                                        </Fragment>
                                                    )
                                                )}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        )}


                    {/* =================================================
                        DESCRIPTION CONTENT
                    ================================================== */}

                    {activeTab === "description" && (
                        <div className="p-5 sm:p-7">
                            <DescriptionView
                                value={description}
                            />
                        </div>
                    )}


                    {/* =================================================
                        QUESTIONS CONTENT
                    ================================================== */}

                    {activeTab === "questions" && (
                        <div className="p-5 sm:p-7">

                            <div className="mx-auto max-w-3xl">

                                {/* Header */}

                                <div className="mb-7 flex items-start gap-3">

                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#2563EB] text-white">
                                        <MessageCircle
                                            size={20}
                                        />
                                    </div>

                                    <div>
                                        <h2 className="text-lg font-semibold text-gray-900">
                                            Ask a Question
                                        </h2>

                                        <p className="mt-1 text-sm leading-6 text-gray-500">
                                            Have a question about this product? Send us your question and our team will get back to you.
                                        </p>
                                    </div>
                                </div>


                                {/* Not Logged In */}

                                {!user ? (
                                    <div className="border border-gray-200 bg-gray-50 p-6 text-center">

                                        <p className="text-sm text-gray-600">
                                            Please login to ask a question about this product.
                                        </p>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                navigate(
                                                    "/login"
                                                )
                                            }
                                            className="mt-4 bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
                                        >
                                            Login to Ask a Question
                                        </button>
                                    </div>
                                ) : (
                                    <form
                                        onSubmit={
                                            handleSubmitQuestion
                                        }
                                        className="space-y-5"
                                    >

                                        {/* ================= USER INFO ================= */}

                                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                            {/* Name */}

                                            <div>
                                                <label className="mb-2 block text-sm font-semibold text-gray-800">
                                                    Name
                                                </label>

                                                <input
                                                    type="text"
                                                    value={
                                                        user?.displayName ||
                                                        user?.name ||
                                                        ""
                                                    }
                                                    readOnly
                                                    placeholder="Your name"
                                                    className="h-11 w-full border border-gray-200 bg-gray-50 px-3 text-sm text-gray-700 outline-none"
                                                />
                                            </div>


                                            {/* Phone */}

                                            <div>
                                                <label className="mb-2 block text-sm font-semibold text-gray-800">
                                                    Phone Number
                                                </label>

                                                <input
                                                    type="tel"
                                                    value={
                                                        user?.phone ||
                                                        user?.phoneNumber ||
                                                        ""
                                                    }
                                                    readOnly
                                                    placeholder="Your phone number"
                                                    className="h-11 w-full border border-gray-200 bg-gray-50 px-3 text-sm text-gray-700 outline-none"
                                                />
                                            </div>
                                        </div>


                                        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">

                                            {/* Email */}

                                            <div>
                                                <label className="mb-2 block text-sm font-semibold text-gray-800">
                                                    Email
                                                </label>

                                                <input
                                                    type="email"
                                                    value={
                                                        user?.email ||
                                                        ""
                                                    }
                                                    readOnly
                                                    placeholder="Your email"
                                                    className="h-11 w-full border border-gray-200 bg-gray-50 px-3 text-sm text-gray-700 outline-none"
                                                />
                                            </div>


                                            {/* Product Name */}

                                            <div>
                                                <label className="mb-2 block text-sm font-semibold text-gray-800">
                                                    Product Name
                                                </label>

                                                <input
                                                    type="text"
                                                    value={
                                                        productName ||
                                                        ""
                                                    }
                                                    readOnly
                                                    className="h-11 w-full border border-gray-200 bg-gray-50 px-3 text-sm font-medium text-gray-700 outline-none"
                                                />
                                            </div>
                                        </div>


                                        {/* ================= QUESTION ================= */}

                                        <div>
                                            <label className="mb-2 block text-sm font-semibold text-gray-800">
                                                Your Question
                                            </label>

                                            <textarea
                                                value={
                                                    questionText
                                                }
                                                onChange={(
                                                    e
                                                ) =>
                                                    setQuestionText(
                                                        e
                                                            .target
                                                            .value
                                                    )
                                                }
                                                rows={5}
                                                maxLength={
                                                    1000
                                                }
                                                placeholder="Write your question about this product..."
                                                className="w-full resize-none border border-gray-200 bg-white px-3 py-3 text-sm text-gray-700 outline-none transition focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/20"
                                            />

                                            <div className="mt-1 flex justify-end">
                                                <span className="text-xs text-gray-400">
                                                    {
                                                        questionText.length
                                                    }
                                                    /1000
                                                </span>
                                            </div>
                                        </div>


                                        {/* ================= SUBMIT ================= */}

                                        <div className="flex justify-end">
                                            <button
                                                type="submit"
                                                disabled={
                                                    questionSubmitting ||
                                                    !questionText.trim()
                                                }
                                                className="flex h-11 items-center justify-center gap-2 bg-[#2563EB] px-6 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                <MessageCircle
                                                    size={17}
                                                />

                                                {questionSubmitting
                                                    ? "Submitting..."
                                                    : "Submit Question"}
                                            </button>
                                        </div>
                                    </form>
                                )}
                            </div>
                        </div>
                    )}


                    {/* =================================================
                        REVIEWS CONTENT
                    ================================================== */}

                    {activeTab === "reviews" && (
                        <div className="p-5 sm:p-7">

                            <div className="mx-auto max-w-3xl">

                                {/* Header */}

                                <div className="mb-7 flex items-start gap-3">

                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#2563EB] text-white">
                                        <Star size={20} />
                                    </div>

                                    <div>
                                        <h2 className="text-lg font-semibold text-gray-900">
                                            Customer Reviews
                                        </h2>

                                        <p className="mt-1 text-sm leading-6 text-gray-500">
                                            Share your experience with this product. Your rating helps other customers choose better.
                                        </p>
                                    </div>
                                </div>


                                {/* ================= SUMMARY ================= */}

                                <div className="mb-7 border border-gray-200 bg-gray-50/60 p-5">

                                    {reviewsLoading ? (
                                        <div className="h-20 animate-pulse bg-gray-100" />
                                    ) : (
                                        <div className="flex flex-col gap-6 sm:flex-row sm:items-center">

                                            <div className="text-center sm:w-40">
                                                <p className="text-4xl font-bold text-gray-900">
                                                    {reviewSummary.count > 0
                                                        ? reviewSummary.averageRating.toFixed(1)
                                                        : "0.0"}
                                                </p>

                                                <div className="mt-1 flex justify-center">
                                                    <Stars
                                                        value={reviewSummary.averageRating}
                                                        size={16}
                                                    />
                                                </div>

                                                <p className="mt-1 text-xs text-gray-500">
                                                    {reviewSummary.count} review
                                                    {reviewSummary.count === 1 ? "" : "s"}
                                                </p>
                                            </div>

                                            <div className="flex-1 space-y-1.5">
                                                {[5, 4, 3, 2, 1].map((star) => {
                                                    const starCount = Number(
                                                        reviewSummary.ratingCounts?.[star] || 0
                                                    );

                                                    const percent = reviewSummary.count
                                                        ? Math.round(
                                                              (starCount / reviewSummary.count) * 100
                                                          )
                                                        : 0;

                                                    return (
                                                        <div
                                                            key={star}
                                                            className="flex items-center gap-2 text-xs text-gray-500"
                                                        >
                                                            <span className="w-9 shrink-0">
                                                                {star} star
                                                            </span>

                                                            <div className="h-2 flex-1 overflow-hidden bg-gray-200">
                                                                <div
                                                                    className="h-full bg-amber-400"
                                                                    style={{ width: `${percent}%` }}
                                                                />
                                                            </div>

                                                            <span className="w-6 shrink-0 text-right">
                                                                {starCount}
                                                            </span>
                                                        </div>
                                                    );
                                                })}
                                            </div>
                                        </div>
                                    )}
                                </div>


                                {/* ================= FORM ================= */}

                                {!user ? (
                                    <div className="border border-gray-200 bg-gray-50 p-6 text-center">

                                        <p className="text-sm text-gray-600">
                                            Please login to rate this product and write a review.
                                        </p>

                                        <button
                                            type="button"
                                            onClick={() =>
                                                navigate("/login")
                                            }
                                            className="mt-4 bg-[#2563EB] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8]"
                                        >
                                            Login to Write a Review
                                        </button>
                                    </div>
                                ) : (
                                    <form
                                        ref={reviewFormRef}
                                        onSubmit={handleSubmitReview}
                                        className="border border-gray-200 bg-white p-5 shadow-sm sm:p-6"
                                    >

                                        <h3 className="text-sm font-semibold text-gray-900">
                                            {myReview
                                                ? "Update Your Review"
                                                : "Write a Review"}
                                        </h3>


                                        {/* Star picker */}

                                        <div
                                            className="mt-4 flex flex-wrap items-center gap-1"
                                            onMouseLeave={() => setReviewHover(0)}
                                        >
                                            {[1, 2, 3, 4, 5].map((star) => {
                                                const active =
                                                    star <= (reviewHover || reviewRating);

                                                return (
                                                    <button
                                                        key={star}
                                                        type="button"
                                                        onClick={() =>
                                                            setReviewRating(star)
                                                        }
                                                        onMouseEnter={() =>
                                                            setReviewHover(star)
                                                        }
                                                        className="p-0.5 transition-transform hover:scale-110"
                                                        aria-label={`Rate ${star} star${
                                                            star === 1 ? "" : "s"
                                                        }`}
                                                    >
                                                        <Star
                                                            size={28}
                                                            className={
                                                                active
                                                                    ? "fill-amber-400 text-amber-400"
                                                                    : "text-gray-300"
                                                            }
                                                        />
                                                    </button>
                                                );
                                            })}

                                            <span className="ml-2 text-sm text-gray-500">
                                                {reviewHover || reviewRating
                                                    ? `${reviewHover || reviewRating} / 5`
                                                    : "Select your rating"}
                                            </span>
                                        </div>


                                        {/* Comment */}

                                        <div className="mt-4">
                                            <textarea
                                                ref={reviewTextareaRef}
                                                value={reviewComment}
                                                onChange={(e) =>
                                                    setReviewComment(e.target.value)
                                                }
                                                rows={4}
                                                maxLength={1000}
                                                placeholder="Tell others what you think about this product..."
                                                className="w-full resize-none border border-gray-200 bg-white px-3 py-3 text-sm text-gray-700 outline-none transition focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]/20"
                                            />

                                            <div className="mt-1 flex justify-end">
                                                <span className="text-xs text-gray-400">
                                                    {reviewComment.length}/1000
                                                </span>
                                            </div>
                                        </div>


                                        {/* Submit */}

                                        <div className="mt-4 flex justify-end">
                                            <button
                                                type="submit"
                                                disabled={
                                                    reviewSubmitting ||
                                                    !reviewRating ||
                                                    !reviewComment.trim()
                                                }
                                                className="flex h-11 items-center justify-center gap-2 bg-[#2563EB] px-6 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-50"
                                            >
                                                <Star size={17} />

                                                {reviewSubmitting
                                                    ? "Submitting..."
                                                    : myReview
                                                    ? "Update Review"
                                                    : "Submit Review"}
                                            </button>
                                        </div>
                                    </form>
                                )}


                                {/* ================= REVIEW LIST ================= */}

                                <div className="mt-7">

                                    {reviewsLoading ? (
                                        <div className="space-y-3">
                                            {[1, 2, 3].map((item) => (
                                                <div
                                                    key={item}
                                                    className="h-24 animate-pulse border border-gray-100 bg-gray-50"
                                                />
                                            ))}
                                        </div>
                                    ) : reviews.length === 0 ? (
                                        <div className="border border-dashed border-gray-200 p-8 text-center">
                                            <p className="text-sm text-gray-500">
                                                No reviews yet. Be the first to share your experience.
                                            </p>
                                        </div>
                                    ) : (
                                        <div className="space-y-3">
                                            {reviews.map((review) => (
                                                <div
                                                    key={review._id}
                                                    className="border border-gray-100 bg-white p-4 shadow-sm sm:p-5"
                                                >
                                                    <div className="flex items-start gap-3">

                                                        <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden bg-[#2563EB] text-sm font-semibold text-white">
                                                            {review.userImage ? (
                                                                <img
                                                                    src={review.userImage}
                                                                    alt={review.userName || "Customer"}
                                                                    className="h-full w-full object-cover"
                                                                />
                                                            ) : (
                                                                String(
                                                                    review.userName || "C"
                                                                )
                                                                    .charAt(0)
                                                                    .toUpperCase()
                                                            )}
                                                        </div>

                                                        <div className="min-w-0 flex-1">

                                                            <div className="flex flex-wrap items-center justify-between gap-2">
                                                                <p className="truncate text-sm font-semibold text-gray-900">
                                                                    {review.userName || "Customer"}

                                                                    {String(review.userId) ===
                                                                        currentUserId && (
                                                                        <span className="ml-2 bg-blue-50 px-1.5 py-0.5 text-[10px] font-semibold uppercase tracking-wide text-[#2563EB]">
                                                                            You
                                                                        </span>
                                                                    )}
                                                                </p>

                                                                <span className="text-xs text-gray-400">
                                                                    {formatReviewDate(
                                                                        review.createdAt
                                                                    )}
                                                                </span>
                                                            </div>

                                                            <div className="mt-1">
                                                                <Stars
                                                                    value={review.rating}
                                                                    size={14}
                                                                />
                                                            </div>

                                                            <p className="mt-2 whitespace-pre-line break-words text-sm leading-6 text-gray-600">
                                                                {review.comment}
                                                            </p>

                                                            {String(review.userId) ===
                                                                currentUserId && (
                                                                <div className="mt-3 flex items-center gap-4">

                                                                    <button
                                                                        type="button"
                                                                        onClick={
                                                                            handleEditReview
                                                                        }
                                                                        className="flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline"
                                                                    >
                                                                        <Pencil size={13} />
                                                                        Edit
                                                                    </button>

                                                                    <button
                                                                        type="button"
                                                                        onClick={() =>
                                                                            handleDeleteReview(
                                                                                review
                                                                            )
                                                                        }
                                                                        disabled={
                                                                            deletingReviewId ===
                                                                            review._id
                                                                        }
                                                                        className="flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline disabled:cursor-not-allowed disabled:opacity-50"
                                                                    >
                                                                        <Trash2 size={13} />
                                                                        {deletingReviewId ===
                                                                        review._id
                                                                            ? "Deleting..."
                                                                            : "Delete"}
                                                                    </button>
                                                                </div>
                                                            )}
                                                        </div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    )}
                </section>


                {/* =====================================================
                    RELATED PRODUCTS
                ====================================================== */}

              {/* =====================================================
    RELATED PRODUCTS
====================================================== */}

{(!relatedLoading && relatedProducts.length === 0) ? null : (
<section className="mt-10 border-t border-gray-200 pt-8 sm:mt-14">
   

    {relatedLoading ? (
        <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                    key={item}
                    className="h-[280px] animate-pulse rounded-lg bg-gray-100"
                />
            ))}
        </div>
    ) : (
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 xl:grid-cols-6">
            {relatedProducts.map((item) => (
                <Card key={item._id || item.productId} product={item} />
            ))}
        </div>
    )}
</section>
)}
            </div>
        </main>
    );
};


export default ProductDetails;

