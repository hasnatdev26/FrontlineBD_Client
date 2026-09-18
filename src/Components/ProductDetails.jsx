
import { useEffect, useState } from "react";
import { useNavigate, useParams, Link } from "react-router-dom";
import {
    ShoppingCart,
    ArrowRight,
    Minus,
    Plus,
    Heart,
    Truck,
    ShieldCheck,
    RotateCcw,
    ChevronLeft,
    ChevronRight,
    MessageCircle,
} from "lucide-react";
import axios from "axios";
import Swal from "sweetalert2";

import { DescriptionView } from "../Dashboard/Add Product/DescriptionEditor";
import useUser from "../Hooks/useUser";
import useWishlist from "../Hooks/useWishlist";
import useCart from "../Hooks/useCart";
import Card from "../Components/card";


const isProductOutOfStock = (product) => {
    if (product?.stockStatus) {
        return product.stockStatus === "out-of-stock";
    }

    return Number(product?.quantity || 0) <= 0;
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
                    `https://api.kolystore.com/products/${id}`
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
                    "https://api.kolystore.com/products"
                );

                if (!isMounted) return;

                const products = Array.isArray(
                    response.data?.products
                )
                    ? response.data.products
                    : [];

                const currentProductId = String(
                    product._id || id
                );

                const currentCategory = String(
                    product.category || ""
                )
                    .trim()
                    .toLowerCase();

                const sameCategoryProducts = products
                    .filter((item) => {
                        const itemId = String(
                            item?._id || ""
                        );

                        const itemCategory = String(
                            item?.category || ""
                        )
                            .trim()
                            .toLowerCase();

                        return (
                            itemId !== currentProductId &&
                            itemCategory === currentCategory
                        );
                    })
                    .slice(0, 4);

                setRelatedProducts(
                    sameCategoryProducts
                );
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
        ? (images[selectedImage].startsWith("http://") || images[selectedImage].startsWith("https://") ? images[selectedImage] : `https://api.kolystore.com${images[selectedImage]}`)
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

        if (!user) {
            await Swal.fire({
                icon: "info",
                title: "Please login",
                text: "Login to add products to your cart.",
                confirmButtonColor: "#498520",
            });

            navigate("/login");
            return;
        }

        try {
            await addToCart({
                productId: product._id || id,
                quantity,
                color: selectedColor,
                size: selectedSize,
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
                confirmButtonColor: "#498520",
            });
        }
    };


    // ================= BUY NOW =================

    const handleBuyNow = async () => {
        if (isOutOfStock) return;

        if (!user) {
            await Swal.fire({
                icon: "info",
                title: "Please login",
                text: "Login to continue to checkout.",
                confirmButtonColor: "#498520",
            });

            navigate("/login");
            return;
        }

        navigate("/checkout", {
            state: {
                source: "single",
                items: [
                    {
                        productId:
                            product._id || id,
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
                confirmButtonColor: "#498520",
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
                confirmButtonColor: "#498520",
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
                "https://api.kolystore.com/product-questions",
                questionData
            );

            if (response.data.success) {
                await Swal.fire({
                    icon: "success",
                    title: "Question submitted",
                    text:
                        response.data.message ||
                        "Thank you! Your question has been submitted successfully.",
                    confirmButtonColor: "#498520",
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
                confirmButtonColor: "#498520",
            });
        } finally {
            setQuestionSubmitting(false);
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
                                <div className="absolute left-4 top-4 z-20 bg-[#498520] px-3 py-1.5 text-xs font-bold text-white shadow-sm">
                                    {discount}% OFF
                                </div>
                            )}


                            {/* Wishlist */}

                            <button
                                type="button"
                                onClick={async () => {
                                    if (!user) {
                                        await Swal.fire({
                                            icon: "info",
                                            title: "Please login",
                                            text: "Login to save products to your wishlist.",
                                            confirmButtonColor:
                                                "#498520",
                                        });

                                        navigate("/login");
                                        return;
                                    }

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
                                                "#498520",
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
                                    className="absolute left-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-gray-100 bg-white/90 text-gray-600 shadow-sm backdrop-blur transition hover:bg-white hover:text-[#498520]"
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
                                    className="absolute right-4 top-1/2 z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center border border-gray-100 bg-white/90 text-gray-600 shadow-sm backdrop-blur transition hover:bg-white hover:text-[#498520]"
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
                                                : `https://api.kolystore.com${image}`;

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
                                                        ? "border-2 border-[#498520] shadow-sm"
                                                        : "border border-gray-200 hover:border-[#498520]"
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
                                                    <div className="absolute bottom-0 left-0 right-0 h-1 bg-[#498520]" />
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
                                    <span className="text-xs font-medium uppercase tracking-wider text-[#498520]">
                                        {category}
                                    </span>
                                </div>
                            )}


                            {/* Stock */}

                            <div className="mt-4 flex items-center justify-between gap-3">

                                {isOutOfStock ? (
                                    <div className="flex h-8 items-center bg-red-600 px-3">
                                        <span className="text-xs font-bold uppercase tracking-wide text-white">
                                            Out of Stock
                                        </span>
                                    </div>
                                ) : (
                                    <div className="flex h-8 items-center bg-[#498520] px-3">
                                        <span className="text-xs font-bold uppercase tracking-wide text-white">
                                            In Stock
                                        </span>
                                    </div>
                                )}


                                {!isOutOfStock && (
                                    <div className="flex h-8 items-center bg-[#498520] px-3">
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
                                                €{finalPrice.toFixed(2)}
                                            </span>

                                            {Number(
                                                discount || 0
                                            ) > 0 && (
                                                <span className="text-sm text-gray-400 line-through sm:text-base">
                                                    €{Number(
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
                                        <div className="bg-[#498520] px-4 py-2.5 text-center">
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

                                        <span className="text-base font-bold text-[#498520]">
                                            €{(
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
                                    <div className="mt-4 border-l-4 border-[#3d701b] bg-[#498520] px-3 py-2.5">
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
                                                <span className="mt-2 h-1.5 w-1.5 shrink-0 bg-[#498520]" />

                                                <span className="break-words">
                                                    {feature}
                                                </span>
                                            </li>
                                        )
                                    )}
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
                                                                    ? "border-[#498520] bg-[#498520] text-white shadow-sm"
                                                                    : "border-gray-200 bg-white text-gray-700 hover:border-[#498520] hover:text-[#498520]"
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
                                                                    ? "border-[#498520] bg-[#498520] text-white shadow-sm"
                                                                    : "border-gray-200 bg-white text-gray-700 hover:border-[#498520] hover:text-[#498520]"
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

                                        <p className="text-lg font-bold text-[#498520]">
                                            €{totalPrice.toFixed(2)}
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
                                className="flex h-12 items-center justify-center gap-2 border border-[#498520] bg-white px-5 text-sm font-semibold text-[#498520] transition-all duration-200 hover:bg-[#498520] hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                <ShoppingCart size={18} />
                                Add to Cart
                            </button>


                            {/* Buy Now */}

                            <button
                                type="button"
                                disabled={isOutOfStock}
                                onClick={handleBuyNow}
                                className="flex h-12 items-center justify-center gap-2 bg-[#498520] px-5 text-sm font-semibold text-white shadow-sm transition-all duration-200 hover:bg-[#3d701b] hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
                            >
                                Buy Now
                                <ArrowRight size={18} />
                            </button>
                        </div>


                        {/* ================= SERVICE FEATURES ================= */}

                        <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">

                            {/* Delivery */}

                            <div className="flex items-center gap-3 border border-gray-100 bg-white p-3">

                                <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#498520] text-white">
                                    <Truck
                                        size={17}
                                        strokeWidth={2}
                                    />
                                </div>

                                <div>
                                    <p className="text-xs font-semibold text-gray-800">
                                        Fast Delivery
                                    </p>

                                    <p className="text-[11px] text-gray-400">
                                        Quick & reliable
                                    </p>
                                </div>
                            </div>


                            {/* Secure Payment */}

                            <div className="flex items-center gap-3 border border-gray-100 bg-white p-3">

                                <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#498520] text-white">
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

                                <div className="flex h-9 w-9 shrink-0 items-center justify-center bg-[#498520] text-white">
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

                <section className="mt-10 border border-gray-100 bg-white shadow-sm sm:mt-14">

                    {/* Tabs */}

                    <div className="flex items-center gap-8 overflow-x-auto border-b border-gray-100 px-5 sm:px-7">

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
                                    ? "border-[#498520] font-semibold text-[#498520]"
                                    : "border-transparent font-medium text-gray-500 hover:text-[#498520]"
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
                                    ? "border-[#498520] font-semibold text-[#498520]"
                                    : "border-transparent font-medium text-gray-500 hover:text-[#498520]"
                            }`}
                        >
                            Questions
                        </button>
                    </div>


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

                                    <div className="flex h-11 w-11 shrink-0 items-center justify-center bg-[#498520] text-white">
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
                                            className="mt-4 bg-[#498520] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#3d701b]"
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
                                                className="w-full resize-none border border-gray-200 bg-white px-3 py-3 text-sm text-gray-700 outline-none transition focus:border-[#498520] focus:ring-1 focus:ring-[#498520]/20"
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
                                                className="flex h-11 items-center justify-center gap-2 bg-[#498520] px-6 text-sm font-semibold text-white transition-all duration-200 hover:bg-[#3d701b] disabled:cursor-not-allowed disabled:opacity-50"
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
                </section>


                {/* =====================================================
                    RELATED PRODUCTS
                ====================================================== */}

              {/* =====================================================
    RELATED PRODUCTS
====================================================== */}

{(!relatedLoading && relatedProducts.length === 0) ? null : (
<section className="mt-10 sm:mt-14">
    

    {/* Products Auto Slider */}
    {relatedLoading ? (
        <div className="grid w-full grid-cols-2 gap-x-3 gap-y-5 sm:grid-cols-3 sm:gap-x-4 sm:gap-y-6 md:grid-cols-4 lg:grid-cols-5 lg:gap-x-5 lg:gap-y-7 xl:grid-cols-6">
            {[1, 2, 3, 4, 5, 6].map((item) => (
                <div
                    key={item}
                    className="h-[300px] animate-pulse rounded-lg bg-gray-100"
                />
            ))}
        </div>
    ) : (
        <div
            className="relative w-full overflow-hidden"
            onMouseEnter={() => setIsRelatedHovered(true)}
            onMouseLeave={() => setIsRelatedHovered(false)}
        >
            <div
                className="-mx-1.5 sm:-mx-2 lg:-mx-2.5 flex transition-transform duration-500 ease-in-out"
                style={{
                    transform: `translateX(-${relatedIndex * (100 / itemsPerPage)}%)`,
                }}
            >
                {relatedProducts.map((item) => (
                    <div
                        key={item._id}
                        className="w-1/2 sm:w-1/3 md:w-1/4 lg:w-1/5 xl:w-1/6 shrink-0 px-1.5 sm:px-2 lg:px-2.5"
                    >
                        <Card product={item} />
                    </div>
                ))}
            </div>
        </div>
    )}
</section>
)}
            </div>
        </main>
    );
};


export default ProductDetails;

