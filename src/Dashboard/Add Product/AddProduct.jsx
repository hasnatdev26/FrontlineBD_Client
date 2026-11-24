import { useEffect, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";

import {
    FiPackage,
    FiBox,
    FiShoppingBag,
    FiAlertTriangle,
    FiTrash2,
    FiZap,
} from "react-icons/fi";

import ManageProducts from "../ManageProducts/ManageProducts";
import DashboardCardSkeleton from "../Dashboard_page/DashboardCardSkeleton";
import DescriptionEditor, {
    getCleanDescription,
} from "./DescriptionEditor";
import { clearProductsCache } from "../../services/catalogApi";
import { compressImage, formatFileSize } from "../../utils/imageCompressor";

const AddProduct = () => {
    // =====================================================
    // BDT CURRENCY
    // =====================================================

    const formatBDT = (value) => {
        return `৳${new Intl.NumberFormat("de-DE", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(Number(value) || 0)}`;
    };

    // =====================================================
    // PRODUCT IMAGES - PREVIEW
    // =====================================================

    const [images, setImages] = useState([
        null,
        null,
        null,
    ]);

    // =====================================================
    // ACTUAL IMAGE FILES
    // =====================================================

    const [imageFiles, setImageFiles] = useState([
        null,
        null,
        null,
    ]);

    // =====================================================
    // IMAGE COMPRESSOR CONFIG (DEFAULT: 50 KB)
    // =====================================================

    const [targetSizeKB, setTargetSizeKB] = useState(50);
    const [compressingIndex, setCompressingIndex] = useState(null);
    const [imageCompressionInfo, setImageCompressionInfo] = useState([
        null,
        null,
        null,
    ]);

    // =====================================================
    // CATEGORY
    // =====================================================

    const [category, setCategory] = useState("");

    // =====================================================
    // KEY FEATURES
    // DEFAULT 5
    // MINIMUM 1
    // =====================================================

    const [keyFeatures, setKeyFeatures] = useState([
        "",
        "",
        "",
        "",
        "",
    ]);

    // =====================================================
    // PRODUCT SPECIFICATIONS (GROUPED)
    // =====================================================

    const [specifications, setSpecifications] = useState([
        {
            groupName: "General",
            fields: [
                { key: "Brand", value: "" },
                { key: "Model", value: "" },
                { key: "Capacity", value: "" },
                { key: "Part No", value: "" },
            ],
        },
    ]);

    const QUICK_SPEC_TEMPLATES = [
        {
            label: "General",
            groupName: "General",
            fields: [
                { key: "Brand", value: "" },
                { key: "Model", value: "" },
                { key: "Capacity", value: "" },
                { key: "Part No", value: "" },
            ],
        },
        {
            label: "Connectivity",
            groupName: "Connectivity",
            fields: [
                { key: "Input Interface", value: "" },
                { key: "Output Interface", value: "" },
            ],
        },
        {
            label: "Display",
            groupName: "Display",
            fields: [
                { key: "Display", value: "" },
                { key: "Resolution", value: "" },
            ],
        },
        {
            label: "Technical Info",
            groupName: "Technical Info",
            fields: [
                { key: "Fast Charge", value: "" },
                { key: "Battery Type", value: "" },
            ],
        },
        {
            label: "Processor",
            groupName: "Processor",
            fields: [
                { key: "Processor Brand", value: "" },
                { key: "Processor Model", value: "" },
                { key: "Base Frequency", value: "" },
            ],
        },
        {
            label: "Memory & Storage",
            groupName: "Memory & Storage",
            fields: [
                { key: "RAM", value: "" },
                { key: "Storage", value: "" },
            ],
        },
        {
            label: "Warranty",
            groupName: "Warranty",
            fields: [{ key: "Warranty Details", value: "" }],
        },
    ];

    // =====================================================
    // PRODUCT INFORMATION
    // =====================================================

    const [productName, setProductName] = useState("");
    const [description, setDescription] = useState("");
    const [quantity, setQuantity] = useState("");
    const [price, setPrice] = useState("");
    const [discount, setDiscount] = useState("");

    const [hasSizes, setHasSizes] = useState(false);
    const [sizes, setSizes] = useState([""]);

    const [hasColors, setHasColors] = useState(false);
    const [colors, setColors] = useState([""]);

    // =====================================================
    // ALL PRODUCTS
    // =====================================================

    const [products, setProducts] = useState([]);

    // =====================================================
    // ADD PRODUCT LOADING
    // =====================================================

    const [loading, setLoading] = useState(false);

    // =====================================================
    // PRODUCTS FETCH LOADING
    // =====================================================

    const [productsLoading, setProductsLoading] =
        useState(true);

    // =====================================================
    // CATEGORIES
    // =====================================================

    const categories = [
        { name: "Laptop" },
        { name: "Desktop" },
        { name: "Printer" },
        { name: "CCTV" },
        { name: "Router" },
        { name: "Monitor" },
        { name: "Accessories" },
        { name: "Gaming" },
        { name: "Display" },
        { name: "Office Equipment" },
        { name: "Gadgets" },
    ];

    // =====================================================
    // GET AUTH CONFIG
    // =====================================================

    const getAuthConfig = () => {
        const token =
            localStorage.getItem("access-token") ||
            localStorage.getItem("token");

        const config = {
            headers: {},
            withCredentials: true,
        };

        if (token) {
            config.headers.Authorization =
                `Bearer ${token}`;
        }

        return config;
    };

    // =====================================================
    // FETCH ALL PRODUCTS
    // =====================================================

    const fetchProducts = async () => {
        try {
            setProductsLoading(true);

            const config = getAuthConfig();

            const response = await axios.get(
                "https://koly-server.vercel.app/products",
                config
            );

            if (response.data.success) {
                setProducts(
                    response.data.products || []
                );
            } else {
                setProducts([]);
            }
        } catch (error) {
            console.error(
                "Fetch Products Error:",
                error
            );

            setProducts([]);
        } finally {
            setProductsLoading(false);
        }
    };

    // =====================================================
    // LOAD PRODUCTS WHEN PAGE LOADS
    // =====================================================

    useEffect(() => {
        fetchProducts();
    }, []);

    // =====================================================
    // IMAGE UPLOAD & AUTOMATIC COMPRESSOR (DEFAULT 50 KB)
    // =====================================================

    const handleImageChange = async (
        index,
        event
    ) => {
        const file =
            event.target.files?.[0];

        if (!file) {
            return;
        }

        // =================================================
        // IMAGE TYPE CHECK
        // =================================================

        if (!file.type || !file.type.startsWith("image/")) {
            Swal.fire({
                icon: "warning",
                title: "Invalid Image",
                text: "Please select a valid image file.",
                confirmButtonColor: "#2563EB",
            });

            event.target.value = "";
            return;
        }

        // Allow up to 20MB for source image before client-side compression
        if (file.size > 20 * 1024 * 1024) {
            Swal.fire({
                icon: "warning",
                title: "Image Too Large",
                text: "Source image must be less than 20MB.",
                confirmButtonColor: "#2563EB",
            });

            event.target.value = "";
            return;
        }

        setCompressingIndex(index);

        try {
            // Compress the image to target KB (by default 50 KB)
            const result = await compressImage(file, {
                targetSizeKB: targetSizeKB || 50,
                maxWidth: 1200,
                maxHeight: 1200,
                mimeType: "image/jpeg",
            });

            const finalFile = result.file;
            const savedPercent = Math.max(
                0,
                Math.round(
                    ((result.originalSize - result.compressedSize) /
                        result.originalSize) *
                        100
                )
            );

            // Clean up old preview if exists
            setImages((prev) => {
                const oldPreview = prev[index];
                if (oldPreview) {
                    URL.revokeObjectURL(oldPreview);
                }
                return prev;
            });

            const previewUrl = URL.createObjectURL(finalFile);

            setImages((prev) => {
                const updated = [...prev];
                updated[index] = previewUrl;
                return updated;
            });

            setImageFiles((prev) => {
                const updated = [...prev];
                updated[index] = finalFile;
                return updated;
            });

            setImageCompressionInfo((prev) => {
                const updated = [...prev];
                updated[index] = {
                    originalSize: result.originalSize,
                    compressedSize: result.compressedSize,
                    savedPercent,
                    width: result.width,
                    height: result.height,
                };
                return updated;
            });
        } catch (compressionError) {
            console.error("Image compression error:", compressionError);

            // Fallback: use original file if compression fails
            const fallbackPreview = URL.createObjectURL(file);

            setImages((prev) => {
                const updated = [...prev];
                updated[index] = fallbackPreview;
                return updated;
            });

            setImageFiles((prev) => {
                const updated = [...prev];
                updated[index] = file;
                return updated;
            });

            setImageCompressionInfo((prev) => {
                const updated = [...prev];
                updated[index] = {
                    originalSize: file.size,
                    compressedSize: file.size,
                    savedPercent: 0,
                };
                return updated;
            });
        } finally {
            setCompressingIndex(null);
            event.target.value = "";
        }
    };

    const handleRemoveImage = (index, e) => {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }

        setImages((prev) => {
            const oldPreview = prev[index];
            if (oldPreview) {
                URL.revokeObjectURL(oldPreview);
            }
            const updated = [...prev];
            updated[index] = null;
            return updated;
        });

        setImageFiles((prev) => {
            const updated = [...prev];
            updated[index] = null;
            return updated;
        });

        setImageCompressionInfo((prev) => {
            const updated = [...prev];
            updated[index] = null;
            return updated;
        });
    };

    // =====================================================
    // ADD KEY FEATURE
    // =====================================================

    const addKeyFeature = () => {
        setKeyFeatures((prev) => [
            ...prev,
            "",
        ]);
    };

    // =====================================================
    // CHANGE KEY FEATURE
    // =====================================================

    const handleFeatureChange = (
        index,
        value
    ) => {
        setKeyFeatures((prev) => {
            const updated = [...prev];

            updated[index] = value;

            return updated;
        });
    };

    // =====================================================
    // REMOVE KEY FEATURE
    // MINIMUM 1
    // =====================================================

    const removeKeyFeature = (index) => {
        if (keyFeatures.length === 1) {
            return;
        }

        setKeyFeatures((prev) =>
            prev.filter(
                (_, i) => i !== index
            )
        );
    };

    const addListItem = (setter) => {
        setter((prev) => [...prev, ""]);
    };

    const handleListItemChange = (index, value, setter) => {
        setter((prev) => {
            const updated = [...prev];
            updated[index] = value;
            return updated;
        });
    };

    const removeListItem = (index, list, setter) => {
        if (list.length === 1) {
            return;
        }

        setter((prev) => prev.filter((_, i) => i !== index));
    };

    // =====================================================
    // SPECIFICATIONS HANDLERS (GROUPED)
    // =====================================================

    const addSpecificationGroup = (
        groupName = "",
        fields = [{ key: "", value: "" }]
    ) => {
        setSpecifications((prev) => [
            ...prev,
            {
                groupName,
                fields: fields.length > 0 ? fields : [{ key: "", value: "" }],
            },
        ]);
    };

    const removeSpecificationGroup = (groupIndex) => {
        if (specifications.length === 1) {
            setSpecifications([
                { groupName: "", fields: [{ key: "", value: "" }] },
            ]);
            return;
        }
        setSpecifications((prev) => prev.filter((_, i) => i !== groupIndex));
    };

    const handleGroupNameChange = (groupIndex, name) => {
        setSpecifications((prev) => {
            const updated = [...prev];
            updated[groupIndex] = {
                ...updated[groupIndex],
                groupName: name,
            };
            return updated;
        });
    };

    const addFieldToGroup = (groupIndex, key = "", value = "") => {
        setSpecifications((prev) => {
            const updated = [...prev];
            const currentFields = updated[groupIndex]?.fields || [];
            updated[groupIndex] = {
                ...updated[groupIndex],
                fields: [...currentFields, { key, value }],
            };
            return updated;
        });
    };

    const handleFieldChange = (
        groupIndex,
        fieldIndex,
        fieldKeyOrVal,
        value
    ) => {
        setSpecifications((prev) => {
            const updated = [...prev];
            const currentGroup = updated[groupIndex];
            const currentFields = [...(currentGroup.fields || [])];
            currentFields[fieldIndex] = {
                ...currentFields[fieldIndex],
                [fieldKeyOrVal]: value,
            };
            updated[groupIndex] = {
                ...currentGroup,
                fields: currentFields,
            };
            return updated;
        });
    };

    const removeFieldFromGroup = (groupIndex, fieldIndex) => {
        setSpecifications((prev) => {
            const updated = [...prev];
            const currentGroup = updated[groupIndex];
            const currentFields = currentGroup.fields || [];
            if (currentFields.length === 1) {
                currentFields[0] = { key: "", value: "" };
                updated[groupIndex] = {
                    ...currentGroup,
                    fields: currentFields,
                };
                return updated;
            }
            updated[groupIndex] = {
                ...currentGroup,
                fields: currentFields.filter((_, i) => i !== fieldIndex),
            };
            return updated;
        });
    };

    const handleAddQuickTemplate = (template) => {
        const firstGroup = specifications[0];
        const isFirstGroupEmpty =
            specifications.length === 1 &&
            !firstGroup.groupName.trim() &&
            firstGroup.fields.every((f) => !f.key.trim() && !f.value.trim());

        if (isFirstGroupEmpty) {
            setSpecifications([
                {
                    groupName: template.groupName,
                    fields: template.fields.map((f) => ({ ...f })),
                },
            ]);
            return;
        }

        const existingIdx = specifications.findIndex(
            (g) =>
                g.groupName.trim().toLowerCase() ===
                template.groupName.trim().toLowerCase()
        );

        if (existingIdx !== -1) {
            setSpecifications((prev) => {
                const updated = [...prev];
                const group = updated[existingIdx];
                const existingKeys = new Set(
                    (group.fields || []).map((f) => f.key.trim().toLowerCase())
                );
                const newFields = template.fields.filter(
                    (f) => !existingKeys.has(f.key.trim().toLowerCase())
                );
                updated[existingIdx] = {
                    ...group,
                    fields: [
                        ...group.fields,
                        ...newFields.map((f) => ({ ...f })),
                    ],
                };
                return updated;
            });
        } else {
            addSpecificationGroup(
                template.groupName,
                template.fields.map((f) => ({ ...f }))
            );
        }
    };

    // =====================================================
    // RESET FORM
    // =====================================================

    const resetForm = () => {
        images.forEach((url) => {
            if (url) {
                URL.revokeObjectURL(url);
            }
        });

        setProductName("");
        setDescription("");
        setCategory("");

        setKeyFeatures([
            "",
            "",
            "",
            "",
            "",
        ]);

        setSpecifications([
            {
                groupName: "General",
                fields: [
                    { key: "Brand", value: "" },
                    { key: "Model", value: "" },
                    { key: "Capacity", value: "" },
                    { key: "Part No", value: "" },
                ],
            },
        ]);

        setQuantity("");
        setPrice("");
        setDiscount("");

        setHasSizes(false);
        setSizes([""]);

        setHasColors(false);
        setColors([""]);

        setImages([
            null,
            null,
            null,
        ]);

        setImageFiles([
            null,
            null,
            null,
        ]);

        setImageCompressionInfo([
            null,
            null,
            null,
        ]);
    };

    // =====================================================
    // ADD PRODUCT
    // AXIOS + FORMDATA
    // =====================================================

    const handleAddProduct = async (event) => {
        event.preventDefault();

        // =================================================
        // REQUIRED FIELD VALIDATION
        // =================================================

        if (
            !productName.trim() ||
            !category ||
            quantity === "" ||
            price === ""
        ) {
            Swal.fire({
                icon: "warning",
                title: "Required Fields",
                text: "Please fill in all required fields.",
                confirmButtonColor: "#2563EB",
            });

            return;
        }

        // =================================================
        // NUMBER CONVERSION
        // =================================================

        const productQuantity =
            Number(quantity);

        const productPrice =
            Number(price);

        const productDiscount =
            Number(discount) || 0;

        // =================================================
        // QUANTITY VALIDATION
        // =================================================

        if (
            !Number.isFinite(
                productQuantity
            ) ||
            productQuantity < 0
        ) {
            Swal.fire({
                icon: "error",
                title: "Invalid Quantity",
                text: "Please enter a valid quantity.",
                confirmButtonColor: "#2563EB",
            });

            return;
        }

        // =================================================
        // PCS WHOLE NUMBER
        // =================================================

        if (
            !Number.isInteger(
                productQuantity
            )
        ) {
            Swal.fire({
                icon: "warning",
                title: "Invalid Quantity",
                text: "Quantity must be a whole number.",
                confirmButtonColor: "#2563EB",
            });

            return;
        }

        // =================================================
        // PRICE VALIDATION
        // =================================================

        if (
            !Number.isFinite(
                productPrice
            ) ||
            productPrice < 0
        ) {
            Swal.fire({
                icon: "error",
                title: "Invalid Price",
                text: "Please enter a valid price in BDT.",
                confirmButtonColor: "#2563EB",
            });

            return;
        }

        // =================================================
        // DISCOUNT VALIDATION
        // =================================================

        if (
            !Number.isFinite(
                productDiscount
            ) ||
            productDiscount < 0 ||
            productDiscount > 100
        ) {
            Swal.fire({
                icon: "error",
                title: "Invalid Discount",
                text: "Discount must be between 0 and 100%.",
                confirmButtonColor: "#2563EB",
            });

            return;
        }

        const filteredSizes = sizes
            .map((size) => size.trim())
            .filter(Boolean);

        const filteredColors = colors
            .map((color) => color.trim())
            .filter(Boolean);

        if (hasSizes && filteredSizes.length === 0) {
            Swal.fire({
                icon: "warning",
                title: "Size Required",
                text: "This product has sizes. Please type at least one size.",
                confirmButtonColor: "#2563EB",
            });

            return;
        }

        if (hasColors && filteredColors.length === 0) {
            Swal.fire({
                icon: "warning",
                title: "Color Required",
                text: "This product has colors. Please type at least one color.",
                confirmButtonColor: "#2563EB",
            });

            return;
        }

        // =================================================
        // CONFIRMATION
        // =================================================

        const confirmation =
            await Swal.fire({
                title: "Add Product?",
                text: "Do you want to add this product?",
                icon: "question",

                showCancelButton: true,

                confirmButtonText:
                    "Yes, Add Product",

                cancelButtonText:
                    "Cancel",

                confirmButtonColor:
                    "#2563EB",

                cancelButtonColor:
                    "#6b7280",

                reverseButtons: true,
            });

        if (!confirmation.isConfirmed) {
            return;
        }

        try {
            setLoading(true);

            // =================================================
            // CREATE FORMDATA
            // =================================================

            const formData =
                new FormData();

            // =================================================
            // BASIC DATA
            // =================================================

            formData.append(
                "productName",
                productName.trim()
            );

            formData.append(
                "description",
                getCleanDescription(description)
            );

            formData.append(
                "category",
                category
            );

            formData.append(
                "quantity",
                productQuantity
            );

            formData.append(
                "price",
                productPrice
            );

            formData.append(
                "discount",
                productDiscount
            );

            formData.append(
                "hasSizes",
                hasSizes ? "true" : "false"
            );

            formData.append(
                "sizes",
                JSON.stringify(hasSizes ? filteredSizes : [])
            );

            formData.append(
                "hasColors",
                hasColors ? "true" : "false"
            );

            formData.append(
                "colors",
                JSON.stringify(hasColors ? filteredColors : [])
            );

            // =================================================
            // STOCK STATUS
            // =================================================

            formData.append(
                "stockStatus",
                productQuantity > 0
                    ? "in-stock"
                    : "out-of-stock"
            );

            // =================================================
            // KEY FEATURES
            // =================================================

            const filteredFeatures =
                keyFeatures
                    .map((feature) =>
                        feature.trim()
                    )
                    .filter(Boolean);

            filteredFeatures.forEach(
                (feature, index) => {
                    formData.append(
                        `keyFeatures[${index}]`,
                        feature
                    );
                }
            );

            // =================================================
            // SPECIFICATIONS (GROUPED)
            // =================================================

            const filteredSpecs = specifications
                .map((grp) => {
                    const groupName = String(grp.groupName || "").trim();
                    const validFields = (grp.fields || [])
                        .map((f) => ({
                            key: String(f.key || "").trim(),
                            value: String(f.value || "").trim(),
                        }))
                        .filter((f) => f.key && f.value);

                    return {
                        groupName: groupName || "General",
                        fields: validFields,
                    };
                })
                .filter((grp) => grp.fields.length > 0);

            formData.append(
                "specifications",
                JSON.stringify(filteredSpecs)
            );

            // =================================================
            // IMAGES
            // MAXIMUM 3
            // =================================================

            imageFiles.forEach((file) => {
                if (file) {
                    formData.append(
                        "images",
                        file
                    );
                }
            });

            // =================================================
            // AUTH CONFIG
            // =================================================

            const config =
                getAuthConfig();

            // =================================================
            // API REQUEST
            // =================================================

            const response =
                await axios.post(
                    "https://koly-server.vercel.app/products",
                    formData,
                    config
                );

            // =================================================
            // SUCCESS
            // =================================================

            if (
                response.data.success
            ) {
                const savedProduct =
                    response.data.product;

                // =================================================
                // REFRESH PRODUCTS
                // THIS UPDATES ALL TOP CARDS
                // =================================================

                clearProductsCache();
                await fetchProducts();

                // =================================================
                // RESET FORM
                // =================================================

                resetForm();

                // =================================================
                // SUCCESS MESSAGE
                // =================================================

                await Swal.fire({
                    icon: "success",

                    title:
                        "Product Added!",

                    html: `
                        <div>
                            <p>
                                Product added successfully.
                            </p>

                            ${
                                savedProduct?.productId
                                    ? `
                                        <p style="margin-top:8px;font-weight:600;">
                                            Product ID:
                                            ${savedProduct.productId}
                                        </p>
                                    `
                                    : ""
                            }
                        </div>
                    `,

                    confirmButtonColor:
                        "#2563EB",
                });
            } else {
                Swal.fire({
                    icon: "error",

                    title: "Failed",

                    text:
                        response.data.message ||
                        "Failed to add product.",

                    confirmButtonColor:
                        "#2563EB",
                });
            }
        } catch (error) {
            console.error(
                "Add Product Error:",
                error
            );

            if (error.response) {
                const status =
                    error.response.status;

                const message =
                    error.response.data
                        ?.message;

                // =============================================
                // 403
                // =============================================

                if (status === 403) {
                    Swal.fire({
                        icon: "error",

                        title:
                            "Access Denied",

                        text:
                            message ||
                            "Only admin can add products.",

                        confirmButtonColor:
                            "#2563EB",
                    });
                }

                // =============================================
                // 401
                // =============================================

                else if (
                    status === 401
                ) {
                    Swal.fire({
                        icon: "warning",

                        title:
                            "Unauthorized",

                        text:
                            message ||
                            "Please login again.",

                        confirmButtonColor:
                            "#2563EB",
                    });
                }

                // =============================================
                // 400
                // =============================================

                else if (
                    status === 400
                ) {
                    Swal.fire({
                        icon: "warning",

                        title:
                            "Invalid Data",

                        text:
                            message ||
                            "Please check your product information.",

                        confirmButtonColor:
                            "#2563EB",
                    });
                }

                // =============================================
                // OTHER SERVER ERROR
                // =============================================

                else {
                    Swal.fire({
                        icon: "error",

                        title:
                            "Server Error",

                        text:
                            message ||
                            "Failed to add product.",

                        confirmButtonColor:
                            "#2563EB",
                    });
                }
            } else {
                // =================================================
                // NETWORK ERROR
                // =================================================

                Swal.fire({
                    icon: "error",

                    title:
                        "Connection Error",

                    text:
                        "Could not connect to the server.",

                    confirmButtonColor:
                        "#2563EB",
                });
            }
        } finally {
            setLoading(false);
        }
    };

    // =====================================================
    // STOCK STATUS HELPER
    // Manual stockStatus has priority.
    // Old products fallback to quantity.
    // =====================================================

    const isProductOutOfStock = (
        product
    ) => {
        if (product?.stockStatus) {
            return (
                product.stockStatus ===
                "out-of-stock"
            );
        }

        return (
            Number(
                product?.quantity || 0
            ) <= 0
        );
    };

    // =====================================================
    // DASHBOARD CALCULATIONS
    // =====================================================

    // =====================================================
    // TOTAL PRODUCTS
    // =====================================================

    const totalProducts =
        products.length;

    // =====================================================
    // TOTAL PCS STOCK
    // Excludes Vegetables
    // Excludes manually Out of Stock products
    // =====================================================

    const totalPcsStock =
        products
            .filter(
                (product) =>
                    !isProductOutOfStock(
                        product
                    )
            )
            .reduce(
                (total, product) =>
                    total +
                    Number(
                        product.quantity ||
                            0
                    ),
                0
            );

    // =====================================================
    // OUT OF STOCK PRODUCTS
    // Uses stockStatus first
    // Quantity fallback for old products
    // =====================================================

    const outOfStockProducts =
        products.filter(
            (product) =>
                isProductOutOfStock(
                    product
                )
        ).length;

    // =====================================================
    // IN STOCK PRODUCTS
    // =====================================================

    const inStockProducts =
        products.filter(
            (product) =>
                !isProductOutOfStock(
                    product
                )
        ).length;

    // =====================================================
    // TOP CARDS
    // DYNAMIC
    // =====================================================

    const topCards = [
        {
            title: "Total Products",

            value: productsLoading
                ? "..."
                : totalProducts,

            subtitle:
                "Products in store",

            icon: FiPackage,

            bg:
                "bg-gradient-to-br from-[#7f1d1d] via-[#b91c1c] to-[#ef4444]",
        },

        {
            title: "Total Stock",

            value: productsLoading
                ? "..."
                : `${totalPcsStock} PCS`,

            subtitle:
                `${inStockProducts} products available`,

            icon: FiBox,

            bg:
                "bg-gradient-to-br from-[#14532d] via-[#2563EB] to-[#84cc16]",
        },

        {
            title:
                "Categories",

            value: productsLoading
                ? "..."
                : categories.length,

            subtitle:
                "Active product categories",

            icon: FiShoppingBag,

            bg:
                "bg-gradient-to-br from-[#064e3b] via-[#00897b] to-[#34d399]",
        },

        {
            title:
                "Out of Stock Product",

            value: productsLoading
                ? "..."
                : outOfStockProducts,

            subtitle:
                "Products out of stock",

            icon: FiAlertTriangle,

            bg:
                "bg-gradient-to-br from-[#581c1c] via-[#9c2c2c] to-[#f87171]",
        },
    ];

    // =====================================================
    // UI
    // =====================================================

    return (
        <div className="min-h-screen w-full bg-white">

            {/* =================================================
                TOP SUMMARY CARDS
            ================================================= */}

            <div className="w-full grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-6">
                {productsLoading ? (
                    Array.from({ length: 4 }).map((_, i) => (
                        <DashboardCardSkeleton key={`stat-skel-${i}`} />
                    ))
                ) : (
                    topCards.map((card, index) => {
                        const Icon = card.icon;

                        return (
                            <div
                                key={index}
                                className={`${card.bg}  p-5 text-white shadow-md`}
                            >
                                <div className="flex items-start justify-between">

                                    <div>

                                        <p className="text-sm font-semibold text-white/90">
                                            {
                                                card.title
                                            }
                                        </p>

                                        <h3 className="text-2xl font-bold mt-2">
                                            {
                                                card.value
                                            }
                                        </h3>

                                        <p className="text-xs text-white/80 mt-1">
                                            {
                                                card.subtitle
                                            }
                                        </p>

                                    </div>

                                    <div className="w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center">

                                        <Icon className="text-xl" />

                                    </div>

                                </div>
                            </div>
                        );
                    })
                )}
            </div>

            {/* =================================================
                MAIN FORM
            ================================================= */}

            <form
                onSubmit={
                    handleAddProduct
                }
                className="w-full bg-white shadow-md border border-gray-100 p-6"
            >

                {/* =================================================
                    PRODUCT IMAGES
                ================================================= */}

                <div className="mb-6">

                    {/* COMPRESSOR HEADER */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-4 pb-3 border-b border-gray-100">
                        <div>
                            <div className="flex items-center gap-2">
                                <label className="block text-sm font-bold text-gray-800">
                                    Product Images
                                </label>
                                <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-[#2563EB] bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-full">
                                    <FiZap className="text-[#2563EB]" size={11} /> Auto Compressor (50 KB)
                                </span>
                            </div>
                            <p className="text-xs text-gray-500 mt-1">
                                Upload up to 3 images. Automatic compression keeps images sharp while loading instantly.
                            </p>
                        </div>

                        {/* COMPRESSOR SETTINGS */}
                        <div className="flex items-center gap-2 bg-gray-50 border border-gray-200 px-3 py-1.5 rounded-lg self-start sm:self-auto">
                            <span className="text-xs font-medium text-gray-600">
                                Target Size:
                            </span>

                            <div className="flex items-center gap-1">
                                <input
                                    type="number"
                                    min="20"
                                    max="500"
                                    step="5"
                                    value={targetSizeKB}
                                    onChange={(e) =>
                                        setTargetSizeKB(
                                            Math.max(10, Number(e.target.value) || 50)
                                        )
                                    }
                                    className="w-14 px-1.5 py-0.5 text-xs text-center font-bold text-[#2563EB] bg-white border border-gray-300 rounded focus:border-[#2563EB] focus:outline-none"
                                />
                                <span className="text-xs font-semibold text-gray-500">
                                    KB
                                </span>
                            </div>

                            {/* Preset Buttons */}
                            <div className="flex items-center gap-1 pl-2 border-l border-gray-200">
                                {[30, 50, 80].map((size) => (
                                    <button
                                        key={size}
                                        type="button"
                                        onClick={() => setTargetSizeKB(size)}
                                        className={`px-1.5 py-0.5 text-[11px] font-semibold rounded transition ${
                                            targetSizeKB === size
                                                ? "bg-[#2563EB] text-white"
                                                : "text-gray-500 hover:bg-gray-200"
                                        }`}
                                    >
                                        {size}K
                                    </button>
                                ))}
                            </div>
                        </div>
                    </div>

                    {/* IMAGE SLOTS */}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                        {[0, 1, 2].map((index) => {
                            const isCompressing = compressingIndex === index;
                            const preview = images[index];
                            const info = imageCompressionInfo[index];

                            return (
                                <div
                                    key={index}
                                    className="relative flex flex-col rounded-lg border-2 border-dashed border-gray-300 bg-white overflow-hidden transition hover:border-[#2563EB]"
                                >
                                    <label className="h-44 flex flex-col items-center justify-center cursor-pointer overflow-hidden p-2 relative">

                                        {isCompressing ? (
                                            <div className="flex flex-col items-center justify-center gap-2 py-6">
                                                <div className="w-8 h-8 border-3 border-[#2563EB] border-t-transparent rounded-full animate-spin" />
                                                <span className="text-xs font-medium text-[#2563EB]">
                                                    Compressing to ~{targetSizeKB} KB...
                                                </span>
                                            </div>
                                        ) : preview ? (
                                            <img
                                                src={preview}
                                                alt={`Product ${index + 1}`}
                                                className="w-full h-full object-contain"
                                            />
                                        ) : (
                                            <>
                                                <span className="text-4xl text-gray-300">
                                                    +
                                                </span>

                                                <span className="text-sm font-medium text-gray-600 mt-2">
                                                    Image {index + 1}
                                                </span>

                                                <span className="text-xs text-gray-400 mt-1">
                                                    Click to upload & compress
                                                </span>

                                                <span className="inline-block mt-2 text-[10px] font-semibold text-[#2563EB] bg-blue-50 border border-blue-200 px-2 py-0.5 rounded-full">
                                                    Target ~{targetSizeKB} KB
                                                </span>
                                            </>
                                        )}

                                        <input
                                            type="file"
                                            accept="image/*"
                                            disabled={isCompressing}
                                            className="hidden"
                                            onChange={(event) =>
                                                handleImageChange(
                                                    index,
                                                    event
                                                )
                                            }
                                        />

                                    </label>

                                    {/* COMPRESSION STATS & REMOVE BUTTON */}
                                    {preview && !isCompressing && (
                                        <div className="flex items-center justify-between bg-gray-50 border-t border-gray-100 px-3 py-1.5 text-xs">
                                            <div className="flex items-center gap-1.5 flex-wrap truncate pr-2">
                                                {info ? (
                                                    <>
                                                        <span className="font-bold text-gray-800">
                                                            {formatFileSize(info.compressedSize)}
                                                        </span>
                                                        {info.originalSize !== info.compressedSize && (
                                                            <span className="text-[10px] text-gray-400 line-through">
                                                                {formatFileSize(info.originalSize)}
                                                            </span>
                                                        )}
                                                        {info.savedPercent > 0 && (
                                                            <span className="text-[10px] font-bold text-green-700 bg-green-100 px-1 py-0.2 rounded">
                                                                -{info.savedPercent}%
                                                            </span>
                                                        )}
                                                    </>
                                                ) : (
                                                    <span className="text-gray-500 font-medium">
                                                        Image {index + 1}
                                                    </span>
                                                )}
                                            </div>

                                            <button
                                                type="button"
                                                onClick={(e) => handleRemoveImage(index, e)}
                                                title="Remove Image"
                                                className="shrink-0 p-1 text-red-500 hover:text-red-700 hover:bg-red-50 rounded transition"
                                            >
                                                <FiTrash2 size={14} />
                                            </button>
                                        </div>
                                    )}

                                </div>
                            );
                        })}

                    </div>

                </div>

                {/* =================================================
                    PRODUCT NAME
                ================================================= */}

                <div className="mb-5">

                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Product Name
                    </label>

                    <input
                        type="text"
                        value={
                            productName
                        }
                        onChange={(e) =>
                            setProductName(
                                e.target.value
                            )
                        }
                        placeholder="Enter product name"
                        className="w-full border border-gray-300  px-4 py-3 outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                    />

                </div>

                {/* =================================================
                    DESCRIPTION
                ================================================= */}

                <div className="mb-5">

                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Description
                    </label>

                    <DescriptionEditor
                        value={description}
                        onChange={setDescription}
                        placeholder="Enter product description"
                    />

                </div>

                {/* =================================================
                    CATEGORY
                ================================================= */}

                <div className="mb-5">

                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                        Category
                    </label>

                    <select
                        value={
                            category
                        }
                        onChange={(e) =>
                            setCategory(
                                e.target.value
                            )
                        }
                        className="w-full border border-gray-300  px-4 py-3 outline-none bg-white focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                    >

                        <option value="">
                            Select Category
                        </option>

                        {categories.map(
                            (item) => (
                                <option
                                    key={
                                        item.name
                                    }
                                    value={
                                        item.name
                                    }
                                >
                                    {
                                        item.name
                                    }
                                </option>
                            )
                        )}

                    </select>

                </div>

                {/* =================================================
                    OPTIONAL SIZE
                ================================================= */}

                <div className="mb-6 p-4  border border-gray-200 bg-gray-50">

                    <label className="flex items-start gap-3 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={hasSizes}
                            onChange={(e) => {
                                setHasSizes(e.target.checked);
                                setSizes([""]);
                            }}
                            className="mt-1 w-4 h-4 accent-[#2563EB]"
                        />

                        <div>
                            <p className="text-sm font-semibold text-gray-700">
                                This product has sizes
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                                Turn this on only if the product needs size. Then type each size like key features.
                            </p>
                        </div>
                    </label>

                    {hasSizes && (
                        <div className="mt-4">
                            <div className="flex items-center justify-between mb-3">
                                <label className="block text-sm font-semibold text-gray-700">
                                    Sizes
                                </label>

                                <button
                                    type="button"
                                    onClick={() => addListItem(setSizes)}
                                    disabled={loading}
                                    className="px-4 py-2  bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition shadow-sm disabled:opacity-50"
                                >
                                    + Add Size
                                </button>
                            </div>

                            <div className="space-y-3">
                                {sizes.map((size, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center gap-3"
                                    >
                                        <div className="w-10 h-10 shrink-0  bg-[#2563EB] text-white flex items-center justify-center font-semibold">
                                            {index + 1}
                                        </div>

                                        <input
                                            type="text"
                                            value={size}
                                            onChange={(event) =>
                                                handleListItemChange(
                                                    index,
                                                    event.target.value,
                                                    setSizes
                                                )
                                            }
                                            placeholder={`Enter size ${index + 1}`}
                                            className="flex-1 border border-gray-300  px-4 py-3 outline-none bg-white focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                removeListItem(
                                                    index,
                                                    sizes,
                                                    setSizes
                                                )
                                            }
                                            disabled={
                                                sizes.length === 1 || loading
                                            }
                                            className={`w-10 h-10 shrink-0  text-white transition flex items-center justify-center text-lg font-semibold ${
                                                sizes.length === 1
                                                    ? "bg-gray-300 cursor-not-allowed"
                                                    : "bg-red-600 hover:bg-red-700"
                                            }`}
                                            title="Remove size"
                                        >
                                            ×
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                </div>

                {/* =================================================
                    OPTIONAL COLOR
                ================================================= */}

                <div className="mb-6 p-4  border border-gray-200 bg-gray-50">

                    <label className="flex items-start gap-3 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={hasColors}
                            onChange={(e) => {
                                setHasColors(e.target.checked);
                                setColors([""]);
                            }}
                            className="mt-1 w-4 h-4 accent-[#2563EB]"
                        />

                        <div>
                            <p className="text-sm font-semibold text-gray-700">
                                This product has colors
                            </p>
                            <p className="text-xs text-gray-500 mt-1">
                                Turn this on only if the product needs color. Then type each color like key features.
                            </p>
                        </div>
                    </label>

                    {hasColors && (
                        <div className="mt-4">
                            <div className="flex items-center justify-between mb-3">
                                <label className="block text-sm font-semibold text-gray-700">
                                    Colors
                                </label>

                                <button
                                    type="button"
                                    onClick={() => addListItem(setColors)}
                                    disabled={loading}
                                    className="px-4 py-2  bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition shadow-sm disabled:opacity-50"
                                >
                                    + Add Color
                                </button>
                            </div>

                            <div className="space-y-3">
                                {colors.map((color, index) => (
                                    <div
                                        key={index}
                                        className="flex items-center gap-3"
                                    >
                                        <div className="w-10 h-10 shrink-0  bg-[#2563EB] text-white flex items-center justify-center font-semibold">
                                            {index + 1}
                                        </div>

                                        <input
                                            type="text"
                                            value={color}
                                            onChange={(event) =>
                                                handleListItemChange(
                                                    index,
                                                    event.target.value,
                                                    setColors
                                                )
                                            }
                                            placeholder={`Enter color ${index + 1}`}
                                            className="flex-1 border border-gray-300  px-4 py-3 outline-none bg-white focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                                        />

                                        <button
                                            type="button"
                                            onClick={() =>
                                                removeListItem(
                                                    index,
                                                    colors,
                                                    setColors
                                                )
                                            }
                                            disabled={
                                                colors.length === 1 || loading
                                            }
                                            className={`w-10 h-10 shrink-0 text-white transition flex items-center justify-center text-lg font-semibold ${
                                                colors.length === 1
                                                    ? "bg-gray-300 cursor-not-allowed"
                                                    : "bg-red-600 hover:bg-red-700"
                                            }`}
                                            title="Remove color"
                                        >
                                            ×
                                        </button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    )}

                </div>

                {/* =================================================
                    KEY FEATURES
                ================================================= */}

                <div className="mb-6">

                    <div className="flex items-center justify-between mb-3">

                        <label className="block text-sm font-semibold text-gray-700">
                            Key Features
                        </label>

                        <button
                            type="button"
                            onClick={
                                addKeyFeature
                            }
                            disabled={
                                loading
                            }
                            className="px-4 py-2  bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition shadow-sm disabled:opacity-50"
                        >
                            + Add Key Feature
                        </button>

                    </div>

                    <div className="space-y-3">

                        {keyFeatures.map(
                            (
                                feature,
                                index
                            ) => (
                                <div
                                    key={
                                        index
                                    }
                                    className="flex items-center gap-3"
                                >

                                    <div className="w-10 h-10 shrink-0  bg-[#2563EB] text-white flex items-center justify-center font-semibold">
                                        {
                                            index +
                                            1
                                        }
                                    </div>

                                    <input
                                        type="text"
                                        value={
                                            feature
                                        }
                                        onChange={(
                                            event
                                        ) =>
                                            handleFeatureChange(
                                                index,
                                                event
                                                    .target
                                                    .value
                                            )
                                        }
                                        placeholder={`Enter key feature ${
                                            index +
                                            1
                                        }`}
                                        className="flex-1 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                                    />

                                    <button
                                        type="button"
                                        onClick={() =>
                                            removeKeyFeature(
                                                index
                                            )
                                        }
                                        disabled={
                                            keyFeatures.length ===
                                                1 ||
                                            loading
                                        }
                                        className={`w-10 h-10 shrink-0  text-white transition flex items-center justify-center text-lg font-semibold ${
                                            keyFeatures.length ===
                                            1
                                                ? "bg-gray-300 cursor-not-allowed"
                                                : "bg-red-600 hover:bg-red-700"
                                        }`}
                                        title="Remove feature"
                                    >
                                        ×
                                    </button>

                                </div>
                            )
                        )}

                    </div>

                </div>

                {/* =================================================
                    PRODUCT SPECIFICATIONS (GROUPED)
                ================================================= */}

                <div className="mb-6 border border-gray-200 bg-gray-50/60 p-4 sm:p-5">

                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3">

                        <div>
                            <label className="block text-sm font-semibold text-gray-800">
                                Product Specifications (Grouped)
                            </label>
                            <p className="text-xs text-gray-500 mt-0.5">
                                Add specifications grouped by category (e.g., General, Connectivity, Display, Technical Info).
                            </p>
                        </div>

                        <button
                            type="button"
                            onClick={() => addSpecificationGroup()}
                            disabled={loading}
                            className="self-start sm:self-auto px-4 py-2 bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition shadow-sm disabled:opacity-50"
                        >
                            + Add Specification Group
                        </button>

                    </div>

                    {/* QUICK SPEC TEMPLATES */}
                    <div className="mb-4">
                        <span className="text-xs font-semibold text-gray-600 block sm:inline mr-2 mb-1 sm:mb-0">
                            Quick Add Category:
                        </span>
                        <div className="inline-flex flex-wrap gap-1.5">
                            {QUICK_SPEC_TEMPLATES.map((tmpl) => (
                                <button
                                    key={tmpl.label}
                                    type="button"
                                    onClick={() => handleAddQuickTemplate(tmpl)}
                                    disabled={loading}
                                    className="px-2.5 py-1 text-xs font-medium bg-white border border-gray-300 text-gray-700 hover:border-[#2563EB] hover:text-[#2563EB] hover:bg-[#2563EB]/5 transition shadow-sm"
                                >
                                    + {tmpl.label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* SPECIFICATION GROUPS */}
                    <div className="space-y-4">
                        {specifications.map((group, groupIndex) => (
                            <div
                                key={groupIndex}
                                className="bg-white border border-gray-200 shadow-sm p-4"
                            >
                                {/* GROUP HEADER */}
                                <div className="flex items-center justify-between gap-3 pb-3 border-b border-gray-200 mb-3">
                                    <div className="flex items-center gap-2 flex-1">
                                        <span className="text-xs font-bold text-white bg-[#2563EB] px-2 py-1">
                                            Group {groupIndex + 1}
                                        </span>
                                        <input
                                            type="text"
                                            value={group.groupName}
                                            onChange={(e) =>
                                                handleGroupNameChange(
                                                    groupIndex,
                                                    e.target.value
                                                )
                                            }
                                            placeholder="Group Name (e.g. General, Connectivity, Display)"
                                            className="font-bold text-sm text-gray-800 border-b border-dashed border-gray-300 hover:border-[#2563EB] focus:border-[#2563EB] outline-none px-2 py-1 flex-1 max-w-md"
                                        />
                                    </div>

                                    <button
                                        type="button"
                                        onClick={() =>
                                            removeSpecificationGroup(groupIndex)
                                        }
                                        disabled={loading}
                                        className="text-xs font-semibold text-red-600 hover:text-red-800 hover:underline transition"
                                    >
                                        Delete Group
                                    </button>
                                </div>

                                {/* GROUP FIELDS */}
                                <div className="space-y-2.5 mb-3">
                                    {group.fields.map((field, fieldIndex) => (
                                        <div
                                            key={fieldIndex}
                                            className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-gray-50/70 p-2.5 border border-gray-100"
                                        >
                                            <div className="w-full sm:w-1/3">
                                                <input
                                                    type="text"
                                                    value={field.key}
                                                    onChange={(e) =>
                                                        handleFieldChange(
                                                            groupIndex,
                                                            fieldIndex,
                                                            "key",
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder="Attribute (e.g. Brand, Model, Capacity)"
                                                    className="w-full border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                                                />
                                            </div>

                                            <div className="flex-1">
                                                <input
                                                    type="text"
                                                    value={field.value}
                                                    onChange={(e) =>
                                                        handleFieldChange(
                                                            groupIndex,
                                                            fieldIndex,
                                                            "value",
                                                            e.target.value
                                                        )
                                                    }
                                                    placeholder="Value (e.g. Wiwu, 10000mAh, USB Type-C)"
                                                    className="w-full border border-gray-300 bg-white px-3 py-2 text-sm outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                                                />
                                            </div>

                                            <button
                                                type="button"
                                                onClick={() =>
                                                    removeFieldFromGroup(
                                                        groupIndex,
                                                        fieldIndex
                                                    )
                                                }
                                                disabled={loading}
                                                className="w-full sm:w-9 h-8 sm:h-9 shrink-0 text-gray-500 hover:text-red-600 hover:bg-red-50 border border-gray-200 transition flex items-center justify-center text-base font-semibold"
                                                title="Remove field"
                                            >
                                                ×
                                            </button>
                                        </div>
                                    ))}
                                </div>

                                {/* ADD FIELD TO GROUP BUTTON */}
                                <button
                                    type="button"
                                    onClick={() => addFieldToGroup(groupIndex)}
                                    disabled={loading}
                                    className="text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] hover:underline flex items-center gap-1"
                                >
                                    + Add Field to {group.groupName || "Group"}
                                </button>
                            </div>
                        ))}
                    </div>

                </div>

                {/* =================================================
                    QUANTITY / PRICE / DISCOUNT
                ================================================= */}

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">

                    {/* QUANTITY */}

                    <div>

                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Quantity
                        </label>

                        <div className="relative">

                            <input
                                type="number"
                                min="0"
                                step="1"
                                value={
                                    quantity
                                }
                                onChange={(e) =>
                                    setQuantity(
                                        e.target
                                            .value
                                    )
                                }
                                placeholder="0"
                                className="w-full border border-gray-300  px-4 py-3 pr-16 outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                            />

                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-semibold">
                                PCS
                            </span>

                        </div>

                    </div>

                    {/* PRICE */}

                    <div>

                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Price
                        </label>

                        <div className="relative">

                            <input
                                type="number"
                                min="0"
                                step="0.01"
                                value={
                                    price
                                }
                                onChange={(e) =>
                                    setPrice(
                                        e.target
                                            .value
                                    )
                                }
                                placeholder="0.00"
                                className="w-full border border-gray-300  px-4 py-3 pr-20 outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                            />

                            <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-semibold">
                                ৳
                            </span>

                        </div>

                    </div>

                    {/* DISCOUNT */}

                    <div>

                        <label className="block text-sm font-semibold text-gray-700 mb-2">
                            Discount %
                        </label>

                        <input
                            type="number"
                            min="0"
                            max="100"
                            step="0.01"
                            value={
                                discount
                            }
                            onChange={(e) =>
                                setDiscount(
                                    e.target
                                        .value
                                )
                            }
                            placeholder="0%"
                            className="w-full border border-gray-300  px-4 py-3 outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                        />

                    </div>

                </div>

                {/* =================================================
                    LIVE PRODUCT VALUE
                ================================================= */}

                {quantity &&
                    price && (
                        <div className="mt-5 p-4  bg-[#2563EB]/10 border border-[#2563EB]/20">

                            <div className="flex items-center justify-between">

                                <div>

                                    <p className="text-sm font-semibold text-gray-700">
                                        Product Value
                                    </p>

                                    <p className="text-xs text-gray-500 mt-1">
                                        {`${quantity} PCS × ${formatBDT(
                                            price
                                        )}`}
                                    </p>

                                    {Number(
                                        discount
                                    ) > 0 && (
                                        <p className="text-xs text-green-600 mt-1 font-medium">
                                            {
                                                discount
                                            }
                                            % discount applied
                                        </p>
                                    )}

                                </div>

                                <p className="text-xl font-bold text-[#2563EB]">

                                    {formatBDT(
                                        Number(
                                            quantity
                                        ) *
                                            (
                                                Number(
                                                    price
                                                ) -
                                                (
                                                    Number(
                                                        price
                                                    ) *
                                                    (
                                                        Number(
                                                            discount
                                                        ) ||
                                                        0
                                                    )
                                                ) /
                                                    100
                                            )
                                    )}

                                </p>

                            </div>

                        </div>
                    )}

                {/* =================================================
                    BUTTONS
                ================================================= */}

                <div className="flex justify-end gap-3 mt-8">

                    {/* CANCEL */}

                    <button
                        type="button"
                        onClick={
                            resetForm
                        }
                        disabled={
                            loading
                        }
                        className="px-6 py-3 border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition disabled:opacity-50"
                    >
                        Cancel
                    </button>

                    {/* ADD PRODUCT */}

                    <button
                        type="submit"
                        disabled={
                            loading
                        }
                        className={`px-8 py-3  text-white font-semibold transition ${
                            loading
                                ? "bg-gray-400 cursor-not-allowed"
                                : "bg-[#2563EB] hover:bg-[#1D4ED8]"
                        }`}
                    >

                        {loading
                            ? "Adding Product..."
                            : "Add Product"}

                    </button>

                </div>

            </form>

            {/* =================================================
                MANAGE PRODUCTS
            ================================================= */}

            <ManageProducts
                products={
                    products
                }
                onRefresh={
                    fetchProducts
                }
            />

        </div>
    );
};

export default AddProduct;
