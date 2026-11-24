import { useEffect, useState } from "react";

import {
    FiEdit,
    FiTrash2,
    FiPackage,
    FiX,
    FiUpload,
    FiPlus,
    FiCheckCircle,
    FiXCircle,
    FiZap,
} from "react-icons/fi";

import axios from "axios";
import Swal from "sweetalert2";

import DescriptionEditor, {
    getCleanDescription,
} from "../Add Product/DescriptionEditor";
import {
    clearProductsCache,
    removeProductFromStorage,
} from "../../services/catalogApi";
import { compressImage, formatFileSize } from "../../utils/imageCompressor";

const Table = ({ products, onRefresh }) => {
    // =====================================================
    // EDIT PRODUCT
    // =====================================================

    const [editProduct, setEditProduct] = useState(null);

    const [saving, setSaving] = useState(false);

    const [stockLoading, setStockLoading] = useState(null);

    // =====================================================
    // FORM DATA
    // =====================================================

    const [formData, setFormData] = useState({
        productName: "",
        description: "",
        category: "",
        quantity: "",
        price: "",
        discount: "",
    });

    const [hasSizes, setHasSizes] = useState(false);
    const [sizes, setSizes] = useState([""]);

    const [hasColors, setHasColors] = useState(false);
    const [colors, setColors] = useState([""]);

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
    // SPECIFICATIONS (GROUPED)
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
    // IMAGE CHANGES
    // =====================================================

    const [imageChanges, setImageChanges] = useState([
        null,
        null,
        null,
    ]);

    // =====================================================
    // IMAGE PREVIEWS
    // =====================================================

    const [imagePreviews, setImagePreviews] = useState([
        null,
        null,
        null,
    ]);

    const [compressingSingleIndex, setCompressingSingleIndex] = useState(null);
    const [editTargetSizeKB, setEditTargetSizeKB] = useState(50);
    const [editImageCompressionInfo, setEditImageCompressionInfo] = useState([
        null,
        null,
        null,
    ]);

    // =====================================================
    // BDT FORMAT
    // =====================================================

    const formatBDT = (value) => {
        return `৳${new Intl.NumberFormat("de-DE", {
            minimumFractionDigits: 2,
            maximumFractionDigits: 2,
        }).format(Number(value) || 0)}`;
    };

    // =====================================================
    // CATEGORIES
    // =====================================================

    const categories = [
        "Laptop",
        "Desktop",
        "Printer",
        "CCTV",
        "Router",
        "Monitor",
        "Accessories",
        "Gaming",
        "Display",
        "Office Equipment",
        "Gadgets",
    ];

    // =====================================================
    // UNIT
    // =====================================================

    const getUnit = () => "PCS";

    // =====================================================
    // GET STOCK STATUS
    // =====================================================

    const isProductOutOfStock = (product) => {
        /*
         * If backend has stockStatus,
         * use it first.
         *
         * Otherwise fallback to quantity.
         */

        if (product.stockStatus) {
            return (
                product.stockStatus ===
                "out-of-stock"
            );
        }

        return (
            Number(product.quantity || 0) <= 0
        );
    };

    // =====================================================
    // DELETE PRODUCT
    // =====================================================

    const handleDelete = async (product) => {
        const confirmation =
            await Swal.fire({
                title: "Delete Product?",

                text: `Are you sure you want to delete "${product.productName}"?`,

                icon: "warning",

                showCancelButton: true,

                confirmButtonColor:
                    "#991b1b",

                cancelButtonColor:
                    "#6b7280",

                confirmButtonText:
                    "Yes, Delete",

                cancelButtonText:
                    "Cancel",

                reverseButtons: true,
            });

        if (!confirmation.isConfirmed) {
            return;
        }

        try {
            const response =
                await axios.delete(
                    `https://koly-server.vercel.app/admin/products/${product._id}`,
                    {
                        withCredentials:
                            true,
                    }
                );

            if (
                response.data.success
            ) {
                await Swal.fire({
                    icon: "success",

                    title: "Deleted!",

                    text:
                        "Product deleted successfully.",

                    confirmButtonColor:
                        "#2563EB",
                });

                clearProductsCache();
                removeProductFromStorage(product._id);
                if (onRefresh) {
                    await onRefresh();
                }
            } else {
                await Swal.fire({
                    icon: "error",

                    title: "Delete Failed",

                    text:
                        response.data
                            .message ||
                        "Failed to delete product.",

                    confirmButtonColor:
                        "#2563EB",
                });
            }
        } catch (error) {
            console.error(
                "Delete Product Error:",
                error
            );

            if (
                error.response
                    ?.status === 401
            ) {
                await Swal.fire({
                    icon: "warning",

                    title: "Unauthorized",

                    text:
                        error.response
                            .data
                            ?.message ||
                        "Please login again.",

                    confirmButtonColor:
                        "#2563EB",
                });
            } else if (
                error.response
                    ?.status === 403
            ) {
                await Swal.fire({
                    icon: "error",

                    title: "Access Denied",

                    text:
                        error.response
                            .data
                            ?.message ||
                        "Only admin can delete products.",

                    confirmButtonColor:
                        "#2563EB",
                });
            } else if (
                error.response
                    ?.status === 404
            ) {
                await Swal.fire({
                    icon: "error",

                    title: "Product Not Found",

                    text:
                        error.response
                            .data
                            ?.message ||
                        "Product was not found.",

                    confirmButtonColor:
                        "#2563EB",
                });
            } else {
                await Swal.fire({
                    icon: "error",

                    title: "Delete Failed",

                    text:
                        error.response
                            ?.data
                            ?.message ||
                        "Failed to delete product.",

                    confirmButtonColor:
                        "#2563EB",
                });
            }
        }
    };

    // =====================================================
    // OUT OF STOCK / IN STOCK
    // =====================================================

  // =====================================================
// OUT OF STOCK / IN STOCK
// =====================================================

const handleStockToggle = async (product) => {
    const currentlyOutOfStock =
        isProductOutOfStock(product);

    const newStockStatus =
        currentlyOutOfStock
            ? "in-stock"
            : "out-of-stock";

    const confirmation =
        await Swal.fire({
            title: currentlyOutOfStock
                ? "Mark In Stock?"
                : "Mark Out of Stock?",

            text: currentlyOutOfStock
                ? `Do you want to make "${product.productName}" available again?`
                : `Do you want to mark "${product.productName}" as out of stock?`,

            icon: "question",

            showCancelButton: true,

            confirmButtonText:
                currentlyOutOfStock
                    ? "Yes, In Stock"
                    : "Yes, Out of Stock",

            cancelButtonText: "Cancel",

            confirmButtonColor:
                currentlyOutOfStock
                    ? "#2563EB"
                    : "#f97316",

            cancelButtonColor: "#6b7280",

            reverseButtons: true,
        });

    if (!confirmation.isConfirmed) {
        return;
    }

    try {
        setStockLoading(product._id);

        // =================================================
        // SEND JSON
        // =================================================

        const response =
            await axios.patch(
                `https://koly-server.vercel.app/admin/products/${product._id}/stock-status`,
                {
                    stockStatus: newStockStatus,
                },
                {
                    withCredentials: true,
                }
            );

        // =================================================
        // SUCCESS
        // =================================================

        if (response.data.success) {
            await Swal.fire({
                icon: "success",

                title:
                    newStockStatus === "out-of-stock"
                        ? "Out of Stock!"
                        : "In Stock!",

                text:
                    newStockStatus === "out-of-stock"
                        ? "Product has been marked as out of stock."
                        : "Product is available again.",

                confirmButtonColor: "#2563EB",
            });

            clearProductsCache();
            if (onRefresh) {
                await onRefresh();
            }
        } else {
            await Swal.fire({
                icon: "error",

                title: "Stock Update Failed",

                text:
                    response.data?.message ||
                    "Failed to update stock status.",

                confirmButtonColor: "#2563EB",
            });
        }
    } catch (error) {
        console.error(
            "Stock Status Error:",
            error
        );

        if (
            error.response?.status === 401
        ) {
            await Swal.fire({
                icon: "warning",

                title: "Unauthorized",

                text:
                    error.response?.data?.message ||
                    "Please login again.",

                confirmButtonColor: "#2563EB",
            });
        } else if (
            error.response?.status === 403
        ) {
            await Swal.fire({
                icon: "error",

                title: "Access Denied",

                text:
                    error.response?.data?.message ||
                    "Only admin can change stock status.",

                confirmButtonColor: "#2563EB",
            });
        } else if (
            error.response?.status === 404
        ) {
            await Swal.fire({
                icon: "error",

                title: "Product Not Found",

                text:
                    error.response?.data?.message ||
                    "Product was not found.",

                confirmButtonColor: "#2563EB",
            });
        } else {
            await Swal.fire({
                icon: "error",

                title: "Stock Update Failed",

                text:
                    error.response?.data?.message ||
                    "Failed to change product stock status.",

                confirmButtonColor: "#2563EB",
            });
        }
    } finally {
        setStockLoading(null);
    }
};

    // =====================================================
    // OPEN EDIT MODAL
    // =====================================================

    const handleEdit = (product) => {
        setEditProduct(product);

        // =================================================
        // FEATURES
        // =================================================

        let features =
            product.keyFeatures || [];

        if (!Array.isArray(features)) {
            if (
                typeof features ===
                "string"
            ) {
                try {
                    const parsed =
                        JSON.parse(
                            features
                        );

                    if (
                        Array.isArray(
                            parsed
                        )
                    ) {
                        features = parsed;
                    } else {
                        features =
                            features
                                .split(
                                    "\n"
                                )
                                .map(
                                    (
                                        item
                                    ) =>
                                        item.trim()
                                )
                                .filter(
                                    Boolean
                                );
                    }
                } catch {
                    features =
                        features
                            .split("\n")
                            .map(
                                (item) =>
                                    item.trim()
                            )
                            .filter(
                                Boolean
                            );
                }
            } else {
                features = [];
            }
        }

        // =================================================
        // KEEP AT LEAST 5 FEATURES
        // =================================================

        const featureList = [
            ...features,
            "",
            "",
            "",
            "",
            "",
        ].slice(
            0,
            Math.max(
                5,
                features.length
            )
        );

        setKeyFeatures(
            featureList
        );

        // =================================================
        // FORM
        // =================================================

        setFormData({
            productName:
                product.productName ||
                "",

            description:
                product.description ||
                "",

            category:
                product.category ||
                "",

            quantity:
                product.quantity !==
                    undefined &&
                product.quantity !==
                    null
                    ? product.quantity
                    : "",

            price:
                product.price !==
                    undefined &&
                product.price !==
                    null
                    ? product.price
                    : "",

            discount:
                product.discount !==
                    undefined &&
                product.discount !==
                    null
                    ? product.discount
                    : "",

        });

        const productSizes = Array.isArray(product.sizes)
            ? product.sizes
            : [];
        const productColors = Array.isArray(product.colors)
            ? product.colors
            : [];

        const sizeEnabled =
            product.hasSizes === true || productSizes.length > 0;
        const colorEnabled =
            product.hasColors === true || productColors.length > 0;

        setHasSizes(sizeEnabled);
        setSizes(sizeEnabled ? (productSizes.length ? productSizes : [""]) : [""]);

        setHasColors(colorEnabled);
        setColors(
            colorEnabled ? (productColors.length ? productColors : [""]) : [""]
        );

        // =================================================
        // SPECIFICATIONS (GROUPED)
        // =================================================

        let specs = product.specifications || [];
        if (typeof specs === "string") {
            try {
                specs = JSON.parse(specs);
            } catch {
                specs = [];
            }
        }
        if (!Array.isArray(specs)) specs = [];

        const normalized = [];
        specs.forEach((item) => {
            if (!item) return;
            if (Array.isArray(item.fields)) {
                const validFields = item.fields
                    .map((f) => ({
                        key: typeof f?.key === "string" ? f.key.trim() : "",
                        value: typeof f?.value === "string" ? f.value.trim() : "",
                    }))
                    .filter((f) => f.key || f.value);

                normalized.push({
                    groupName: item.groupName || "General",
                    fields:
                        validFields.length > 0
                            ? validFields
                            : [{ key: "", value: "" }],
                });
            } else if (item.key || item.value) {
                const groupName = item.group || "General";
                const existing = normalized.find(
                    (g) => g.groupName.toLowerCase() === groupName.toLowerCase()
                );
                const fieldObj = {
                    key: typeof item.key === "string" ? item.key.trim() : "",
                    value:
                        typeof item.value === "string"
                            ? item.value.trim()
                            : "",
                };
                if (existing) {
                    existing.fields.push(fieldObj);
                } else {
                    normalized.push({
                        groupName,
                        fields: [fieldObj],
                    });
                }
            }
        });

        setSpecifications(
            normalized.length > 0
                ? normalized
                : [
                      {
                          groupName: "General",
                          fields: [
                              { key: "Brand", value: "" },
                              { key: "Model", value: "" },
                          ],
                      },
                  ]
        );

        // =================================================
        // RESET IMAGE CHANGES
        // =================================================

        setImageChanges([
            null,
            null,
            null,
        ]);

        setImagePreviews([
            null,
            null,
            null,
        ]);
    };

    // =====================================================
    // CLOSE EDIT MODAL
    // =====================================================

    const closeEditModal = () => {
        if (saving) {
            return;
        }

        setEditProduct(null);

        setFormData({
            productName: "",
            description: "",
            category: "",
            quantity: "",
            price: "",
            discount: "",
        });

        setHasSizes(false);
        setSizes([""]);
        setHasColors(false);
        setColors([""]);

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
                ],
            },
        ]);

        setImageChanges([
            null,
            null,
            null,
        ]);

        setImagePreviews([
            null,
            null,
            null,
        ]);

        setEditImageCompressionInfo([
            null,
            null,
            null,
        ]);
    };

    // =====================================================
    // FORM CHANGE
    // =====================================================

    const handleChange = (e) => {
        const {
            name,
            value,
        } = e.target;

        setFormData((prev) => ({
            ...prev,

            [name]: value,
        }));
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
            const updated = [
                ...prev,
            ];

            updated[index] =
                value;

            return updated;
        });
    };

    // =====================================================
    // REMOVE KEY FEATURE
    // =====================================================

    const removeKeyFeature = (
        index
    ) => {
        if (
            keyFeatures.length ===
            1
        ) {
            return;
        }

        setKeyFeatures((prev) =>
            prev.filter(
                (_, i) =>
                    i !== index
            )
        );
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
    // CHANGE ONE IMAGE
    // =====================================================

    const handleSingleImageChange = async (
        index,
        e
    ) => {
        const file =
            e.target.files?.[0];

        if (!file) {
            return;
        }

        // =================================================
        // IMAGE TYPE
        // =================================================

        if (
            !file.type ||
            !file.type.startsWith(
                "image/"
            )
        ) {
            Swal.fire({
                icon: "warning",
                title: "Invalid Image",
                text: "Please select a valid image file.",
                confirmButtonColor: "#2563EB",
            });

            e.target.value = "";
            return;
        }

        if (file.size > 20 * 1024 * 1024) {
            Swal.fire({
                icon: "warning",
                title: "Image Too Large",
                text: "Source image must be less than 20MB.",
                confirmButtonColor: "#2563EB",
            });

            e.target.value = "";
            return;
        }

        setCompressingSingleIndex(index);

        try {
            // Compress to target size (default 50 KB)
            const result = await compressImage(file, {
                targetSizeKB: editTargetSizeKB || 50,
                maxWidth: 1200,
                maxHeight: 1200,
                mimeType: "image/jpeg",
            });

            const finalFile = result.file;
            const preview = URL.createObjectURL(finalFile);
            const savedPercent = Math.max(
                0,
                Math.round(
                    ((result.originalSize - result.compressedSize) /
                        result.originalSize) *
                        100
                )
            );

            setImageChanges((prev) => {
                const updated = [...prev];
                updated[index] = finalFile;
                return updated;
            });

            setImagePreviews((prev) => {
                const updated = [...prev];
                if (updated[index]) {
                    URL.revokeObjectURL(updated[index]);
                }
                updated[index] = preview;
                return updated;
            });

            setEditImageCompressionInfo((prev) => {
                const updated = [...prev];
                updated[index] = {
                    originalSize: result.originalSize,
                    compressedSize: result.compressedSize,
                    savedPercent,
                };
                return updated;
            });
        } catch (compressionErr) {
            console.error("Compression error:", compressionErr);
            const preview = URL.createObjectURL(file);

            setImageChanges((prev) => {
                const updated = [...prev];
                updated[index] = file;
                return updated;
            });

            setImagePreviews((prev) => {
                const updated = [...prev];
                if (updated[index]) {
                    URL.revokeObjectURL(updated[index]);
                }
                updated[index] = preview;
                return updated;
            });

            setEditImageCompressionInfo((prev) => {
                const updated = [...prev];
                updated[index] = {
                    originalSize: file.size,
                    compressedSize: file.size,
                    savedPercent: 0,
                };
                return updated;
            });
        } finally {
            setCompressingSingleIndex(null);
            e.target.value = "";
        }
    };

    const handleRevertSingleImage = (index, e) => {
        if (e) {
            e.preventDefault();
            e.stopPropagation();
        }

        setImageChanges((prev) => {
            const updated = [...prev];
            updated[index] = null;
            return updated;
        });

        setImagePreviews((prev) => {
            const updated = [...prev];
            if (updated[index]) {
                URL.revokeObjectURL(updated[index]);
            }
            updated[index] = null;
            return updated;
        });

        setEditImageCompressionInfo((prev) => {
            const updated = [...prev];
            updated[index] = null;
            return updated;
        });
    };

    // =====================================================
    // GET CURRENT IMAGE
    // =====================================================

    const getCurrentImage = (
        index
    ) => {
        return (
            editProduct?.images?.[
                index
            ] || null
        );
    };

    // =====================================================
    // UPDATE PRODUCT
    // =====================================================

    const handleUpdate = async (
        e
    ) => {
        e.preventDefault();

        if (!editProduct) {
            return;
        }

        // =================================================
        // PRODUCT NAME
        // =================================================

        if (
            !formData.productName.trim()
        ) {
            Swal.fire({
                icon: "warning",

                title:
                    "Product Name Required",

                text:
                    "Please enter product name.",

                confirmButtonColor:
                    "#2563EB",
            });

            return;
        }

        // =================================================
        // CATEGORY
        // =================================================

        if (
            !formData.category
        ) {
            Swal.fire({
                icon: "warning",

                title:
                    "Category Required",

                text:
                    "Please select a category.",

                confirmButtonColor:
                    "#2563EB",
            });

            return;
        }

        // =================================================
        // QUANTITY
        // =================================================

        if (
            formData.quantity ===
                "" ||
            !Number.isFinite(
                Number(
                    formData.quantity
                )
            ) ||
            Number(
                formData.quantity
            ) < 0
        ) {
            Swal.fire({
                icon: "warning",

                title:
                    "Invalid Quantity",

                text:
                    "Please enter a valid quantity.",

                confirmButtonColor:
                    "#2563EB",
            });

            return;
        }

        // =================================================
        // PCS WHOLE NUMBER
        // =================================================

        if (
            !Number.isInteger(
                Number(
                    formData.quantity
                )
            )
        ) {
            Swal.fire({
                icon: "warning",

                title:
                    "Invalid Quantity",

                text:
                    "Quantity must be a whole number.",

                confirmButtonColor:
                    "#2563EB",
            });

            return;
        }

        // =================================================
        // PRICE
        // =================================================

        if (
            formData.price ===
                "" ||
            !Number.isFinite(
                Number(
                    formData.price
                )
            ) ||
            Number(
                formData.price
            ) < 0
        ) {
            Swal.fire({
                icon: "warning",

                title:
                    "Invalid Price",

                text:
                    "Please enter a valid price.",

                confirmButtonColor:
                    "#2563EB",
            });

            return;
        }

        // =================================================
        // DISCOUNT
        // =================================================

        const discountValue =
            formData.discount ===
            ""
                ? 0
                : Number(
                      formData.discount
                  );

        if (
            !Number.isFinite(
                discountValue
            ) ||
            discountValue < 0 ||
            discountValue > 100
        ) {
            Swal.fire({
                icon: "warning",

                title:
                    "Invalid Discount",

                text:
                    "Discount must be between 0 and 100%.",

                confirmButtonColor:
                    "#2563EB",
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
                title:
                    "Update Product?",

                text:
                    "Do you want to update this product?",

                icon: "question",

                showCancelButton:
                    true,

                confirmButtonText:
                    "Yes, Update Product",

                cancelButtonText:
                    "Cancel",

                confirmButtonColor:
                    "#2563EB",

                cancelButtonColor:
                    "#6b7280",
            });

        if (
            !confirmation.isConfirmed
        ) {
            return;
        }

        try {
            setSaving(true);

            // =================================================
            // FORM DATA
            // =================================================

            const data =
                new FormData();

            // =================================================
            // BASIC DATA
            // =================================================

            data.append(
                "productName",
                formData.productName.trim()
            );

            data.append(
                "description",
                getCleanDescription(formData.description)
            );

            data.append(
                "category",
                formData.category
            );

            data.append(
                "quantity",
                Number(
                    formData.quantity
                )
            );

            data.append(
                "price",
                Number(
                    formData.price
                )
            );

            data.append(
                "discount",
                discountValue
            );

            data.append(
                "hasSizes",
                hasSizes ? "true" : "false"
            );

            data.append(
                "sizes",
                JSON.stringify(hasSizes ? filteredSizes : [])
            );

            data.append(
                "hasColors",
                hasColors ? "true" : "false"
            );

            data.append(
                "colors",
                JSON.stringify(hasColors ? filteredColors : [])
            );

            data.append(
                "unit",
                "pcs"
            );

            // =================================================
            // KEEP STOCK STATUS
            // =================================================

            data.append(
                "stockStatus",
                editProduct.stockStatus ||
                    (
                        Number(
                            editProduct.quantity ||
                                0
                        ) <= 0
                            ? "out-of-stock"
                            : "in-stock"
                    )
            );

            // =================================================
            // KEY FEATURES
            // =================================================

            const filteredFeatures =
                keyFeatures
                    .map(
                        (feature) =>
                            feature.trim()
                    )
                    .filter(
                        Boolean
                    );

            data.append(
                "keyFeatures",
                JSON.stringify(
                    filteredFeatures
                )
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

            data.append(
                "specifications",
                JSON.stringify(filteredSpecs)
            );

            // =================================================
            // IMAGE UPDATE
            // =================================================

            if (
                imageChanges[0]
            ) {
                data.append(
                    "image1",
                    imageChanges[0]
                );
            }

            if (
                imageChanges[1]
            ) {
                data.append(
                    "image2",
                    imageChanges[1]
                );
            }

            if (
                imageChanges[2]
            ) {
                data.append(
                    "image3",
                    imageChanges[2]
                );
            }

            // =================================================
            // UPDATE API
            // =================================================

            const response =
                await axios.patch(
                    `https://koly-server.vercel.app/admin/products/${editProduct._id}`,
                    data,
                    {
                        withCredentials:
                            true,

                        headers: {
                            "Content-Type":
                                "multipart/form-data",
                        },
                    }
                );

            // =================================================
            // SUCCESS
            // =================================================

            if (
                response.data.success
            ) {
                // Cleanup previews
                imagePreviews.forEach(
                    (url) => {
                        if (url) {
                            URL.revokeObjectURL(
                                url
                            );
                        }
                    }
                );

                setEditProduct(
                    null
                );

                setImageChanges([
                    null,
                    null,
                    null,
                ]);

                setImagePreviews([
                    null,
                    null,
                    null,
                ]);

                setEditImageCompressionInfo([
                    null,
                    null,
                    null,
                ]);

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
                ],
            },
        ]);

                setFormData({
                    productName:
                        "",
                    description:
                        "",
                    category: "",
                    quantity: "",
                    price: "",
                    discount: "",
                });

                setHasSizes(false);
                setSizes([""]);
                setHasColors(false);
                setColors([""]);

                await Swal.fire({
                    icon: "success",

                    title: "Updated!",

                    text:
                        "Product updated successfully.",

                    confirmButtonColor:
                        "#2563EB",
                });

                clearProductsCache();
                if (onRefresh) {
                    await onRefresh();
                }
            } else {
                await Swal.fire({
                    icon: "error",

                    title:
                        "Update Failed",

                    text:
                        response.data
                            .message ||
                        "Failed to update product.",

                    confirmButtonColor:
                        "#2563EB",
                });
            }
        } catch (error) {
            console.error(
                "Edit Product Error:",
                error
            );

            if (
                error.response
                    ?.status === 401
            ) {
                await Swal.fire({
                    icon: "warning",

                    title:
                        "Unauthorized",

                    text:
                        error.response
                            .data
                            ?.message ||
                        "Please login again.",

                    confirmButtonColor:
                        "#2563EB",
                });
            } else if (
                error.response
                    ?.status === 403
            ) {
                await Swal.fire({
                    icon: "error",

                    title:
                        "Access Denied",

                    text:
                        error.response
                            .data
                            ?.message ||
                        "Only admin can edit products.",

                    confirmButtonColor:
                        "#2563EB",
                });
            } else if (
                error.response
                    ?.status === 404
            ) {
                await Swal.fire({
                    icon: "error",

                    title:
                        "Product Not Found",

                    text:
                        error.response
                            .data
                            ?.message ||
                        "Product was not found.",

                    confirmButtonColor:
                        "#2563EB",
                });
            } else {
                await Swal.fire({
                    icon: "error",

                    title:
                        "Update Failed",

                    text:
                        error.response
                            ?.data
                            ?.message ||
                        "Failed to update product.",

                    confirmButtonColor:
                        "#2563EB",
                });
            }
        } finally {
            setSaving(false);
        }
    };

    // =====================================================
    // CLEANUP IMAGE PREVIEWS
    // =====================================================

    useEffect(() => {
        return () => {
            imagePreviews.forEach(
                (url) => {
                    if (url) {
                        URL.revokeObjectURL(
                            url
                        );
                    }
                }
            );
        };
    }, [imagePreviews]);

    // =====================================================
    // RENDER
    // =====================================================

    return (
        <>
            {/* =================================================
                PRODUCT TABLE
            ================================================= */}

            <div className="w-full bg-white  shadow-sm overflow-hidden">

                <div className="w-full overflow-x-auto">

                    <table className="w-full">

                        {/* =================================================
                            HEADER
                        ================================================= */}

                        <thead className="bg-[#2563EB]">

                            <tr>

                                <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-white">
                                    Product
                                </th>

                                <th className="px-6 py-4 text-center text-xs font-semibold uppercase text-white">
                                    Category
                                </th>

                                <th className="px-6 py-4 text-center text-xs font-semibold uppercase text-white">
                                    Quantity
                                </th>

                                <th className="px-6 py-4 text-center text-xs font-semibold uppercase text-white">
                                    Price
                                </th>

                                <th className="px-6 py-4 text-center text-xs font-semibold uppercase text-white">
                                    Discount
                                </th>

                                <th className="px-6 py-4 text-center text-xs font-semibold uppercase text-white">
                                    Final Price
                                </th>

                                <th className="px-6 py-4 text-center text-xs font-semibold uppercase text-white">
                                    Stock
                                </th>

                                <th className="px-6 py-4 text-center text-xs font-semibold uppercase text-white">
                                    Action
                                </th>

                            </tr>

                        </thead>

                        {/* =================================================
                            BODY
                        ================================================= */}

                       <tbody className="divide-y divide-gray-200">
    {products.length === 0 ? (
        <tr>
            <td
                colSpan="8"
                className="px-6 py-12 text-center text-gray-500"
            >
                No products found
            </td>
        </tr>
    ) : (
        products.map((product) => {
            const outOfStock =
                isProductOutOfStock(product);

            const stockChanging =
                stockLoading === product._id;

            return (
                <tr
                    key={product._id}
                    className={`transition ${
                        outOfStock
                            ? "bg-red-50/50"
                            : "hover:bg-gray-50"
                    }`}
                >
                    {/* PRODUCT */}
                    <td className="px-6 py-4 text-left">
                        <div className="flex items-center justify-start gap-3">
                            {product.images?.[0] ? (
                                <img
                                    src={product.images[0].startsWith("http") ? product.images[0] : `https://koly-server.vercel.app${product.images[0]}`}
                                    alt={product.productName}
                                    className={`w-12 h-12 rounded-lg object-cover ${
                                        outOfStock
                                            ? "grayscale opacity-60"
                                            : ""
                                    }`}
                                />
                            ) : (
                                <div className="w-12 h-12 rounded-lg bg-gray-100 flex items-center justify-center">
                                    <FiPackage className="text-gray-400" />
                                </div>
                            )}

                          <div>
    <p
        className={`font-medium ${
            outOfStock
                ? "text-gray-500"
                : "text-gray-800"
        }`}
    >
        {(() => {
            const words =
                product.productName?.trim().split(/\s+/) || [];

            if (words.length <= 2) {
                return product.productName;
            }

            return words.slice(0, 2).join(" ") + "...";
        })()}
    </p>

    <p className="text-xs text-gray-400">
        {product.productId}
    </p>

    {(product.hasSizes ||
        product.sizes?.length > 0 ||
        product.hasColors ||
        product.colors?.length > 0) && (
        <p className="text-xs text-gray-500 mt-1">
            {product.hasSizes ||
            product.sizes?.length > 0
                ? `Size: ${
                      product.sizes?.length
                          ? product.sizes.join(", ")
                          : "Yes"
                  }`
                : "No size"}

            {" · "}

            {product.hasColors ||
            product.colors?.length > 0
                ? `Color: ${
                      product.colors?.length
                          ? product.colors.join(", ")
                          : "Yes"
                  }`
                : "No color"}
        </p>
    )}
</div>
                        </div>
                    </td>

                    {/* CATEGORY */}
                    <td className="px-6 py-4 text-center">
                        <span className="px-3 py-1  bg-[#1D4ED8] text-white text-sm font-medium">
                            {product.category}
                        </span>
                    </td>

                    {/* QUANTITY */}
                    <td className="px-6 py-4 text-center text-gray-700">
                        {product.quantity}{" "}
                        {product.unit?.toUpperCase()}
                    </td>

                    {/* PRICE */}
                    <td className="px-6 py-4 text-center font-medium text-gray-800">
                        {formatBDT(product.price)}
                    </td>

                    {/* DISCOUNT */}
                    <td className="px-6 py-4 text-center">
                        {Number(product.discount) > 0 ? (
                            <span className="text-green-600 font-medium">
                                {product.discount}%
                            </span>
                        ) : (
                            <span className="text-gray-400">
                                0%
                            </span>
                        )}
                    </td>

                    {/* FINAL PRICE */}
                    <td className="px-6 py-4 text-center font-semibold text-gray-800">
                        {formatBDT(product.discountedPrice)}
                    </td>

                    {/* STOCK STATUS */}
                    <td className="px-6 py-4 text-center">
                        {outOfStock ? (
                            <span
                                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-red-600 text-white"
                                title="Out of Stock"
                            >
                                <FiXCircle className="text-lg" />
                            </span>
                        ) : (
                            <span
                                className="inline-flex items-center justify-center w-9 h-9 rounded-full bg-blue-600 text-white"
                                title="In Stock"
                            >
                                <FiCheckCircle className="text-lg" />
                            </span>
                        )}
                    </td>

                    {/* ACTION */}
                    <td className="px-6 py-4 text-center">
                        <div className="flex items-center justify-center gap-2">

                            {/* EDIT */}
                            <button
                                type="button"
                                onClick={() =>
                                    handleEdit(product)
                                }
                                disabled={stockChanging}
                                className="p-2 rounded-lg bg-[#1D4ED8] text-white hover:bg-[#1E40AF] transition disabled:opacity-50"
                                title="Edit Product"
                            >
                                <FiEdit />
                            </button>

                            {/* STOCK TOGGLE - ICON ONLY */}
                            <button
                                type="button"
                                onClick={() =>
                                    handleStockToggle(product)
                                }
                                disabled={stockChanging}
                                className={`p-2.5 rounded-lg text-white transition flex items-center justify-center disabled:opacity-60 ${
                                    outOfStock
                                        ? "bg-green-600 hover:bg-green-700"
                                        : "bg-orange-500 hover:bg-orange-600"
                                }`}
                                title={
                                    outOfStock
                                        ? "Mark In Stock"
                                        : "Mark Out of Stock"
                                }
                            >
                                {stockChanging ? (
                                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin"></span>
                                ) : outOfStock ? (
                                    <FiCheckCircle className="text-lg" />
                                ) : (
                                    <FiXCircle className="text-lg" />
                                )}
                            </button>

                            {/* DELETE */}
                            <button
                                type="button"
                                onClick={() =>
                                    handleDelete(product)
                                }
                                disabled={stockChanging}
                                className="p-2 rounded-lg bg-[#991b1b] text-white hover:bg-[#7f1d1d] transition disabled:opacity-50"
                                title="Delete Product"
                            >
                                <FiTrash2 />
                            </button>

                        </div>
                    </td>
                </tr>
            );
        })
    )}
</tbody>

                    </table>

                </div>

            </div>

            {/* =========================================================
                EDIT MODAL
            ========================================================= */}

            {editProduct && (

                <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">

                    <div className="w-full max-w-5xl max-h-[95vh] overflow-y-auto bg-white rounded-2xl shadow-2xl">

                        {/* =================================================
                            HEADER
                        ================================================= */}

                        <div className="sticky top-0 z-20 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">

                            <div>

                                <h2 className="text-xl font-bold text-gray-800">
                                    Edit Product
                                </h2>

                                <p className="text-sm text-gray-500 mt-1">

                                    Product ID:{" "}

                                    <span className="font-semibold text-[#2563EB]">

                                        {
                                            editProduct.productId
                                        }

                                    </span>

                                </p>

                            </div>

                            <button
                                type="button"
                                onClick={
                                    closeEditModal
                                }
                                disabled={
                                    saving
                                }
                                className="w-10 h-10 rounded-lg bg-gray-100 text-gray-600 hover:bg-gray-200 flex items-center justify-center transition disabled:opacity-50"
                            >
                                <FiX
                                    size={22}
                                />
                            </button>

                        </div>

                        {/* =================================================
                            FORM
                        ================================================= */}

                        <form
                            onSubmit={
                                handleUpdate
                            }
                            className="p-6"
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
                                            You can change each image separately. Replaced images are automatically compressed to 50 KB.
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
                                                value={editTargetSizeKB}
                                                onChange={(e) =>
                                                    setEditTargetSizeKB(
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
                                                    onClick={() => setEditTargetSizeKB(size)}
                                                    className={`px-1.5 py-0.5 text-[11px] font-semibold rounded transition ${
                                                        editTargetSizeKB === size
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

                                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                                    {[0, 1, 2].map(
                                        (
                                            index
                                        ) => {

                                            const currentImage =
                                                getCurrentImage(
                                                    index
                                                );

                                            const preview =
                                                imagePreviews[
                                                    index
                                                ];

                                            const isCompressing =
                                                compressingSingleIndex ===
                                                index;

                                            const info =
                                                editImageCompressionInfo[
                                                    index
                                                ];

                                            return (
                                                <div
                                                    key={
                                                        index
                                                    }
                                                    className="border border-gray-200 rounded-xl overflow-hidden bg-white shadow-sm flex flex-col"
                                                >

                                                    {/* IMAGE */}

                                                    <div className="relative h-44 bg-gray-50 flex items-center justify-center p-2">

                                                        {isCompressing ? (
                                                            <div className="flex flex-col items-center justify-center gap-2 py-6">
                                                                <div className="w-8 h-8 border-3 border-[#2563EB] border-t-transparent rounded-full animate-spin" />
                                                                <span className="text-xs font-medium text-[#2563EB]">
                                                                    Compressing to ~{editTargetSizeKB} KB...
                                                                </span>
                                                            </div>
                                                        ) : preview ? (
                                                            <img
                                                                src={
                                                                    preview
                                                                }
                                                                alt={`New Image ${
                                                                    index +
                                                                    1
                                                                }`}
                                                                className="w-full h-full object-contain"
                                                            />
                                                        ) : currentImage ? (
                                                            <img
                                                                src={currentImage.startsWith("http") ? currentImage : `https://koly-server.vercel.app${currentImage}`}
                                                                alt={`Product ${
                                                                    index +
                                                                    1
                                                                }`}
                                                                className="w-full h-full object-contain"
                                                            />
                                                        ) : (
                                                            <div className="w-full h-full flex flex-col items-center justify-center">

                                                                <FiPackage
                                                                    size={
                                                                        35
                                                                    }
                                                                    className="text-gray-300"
                                                                />

                                                                <span className="text-sm text-gray-400 mt-2">
                                                                    No Image
                                                                </span>

                                                            </div>
                                                        )}

                                                        {/* IMAGE NUMBER */}

                                                        <div className="absolute top-2 left-2 px-2.5 py-0.5 rounded-full bg-black/60 text-white text-xs font-semibold">
                                                            Image{" "}
                                                            {index +
                                                                1}
                                                        </div>

                                                        {/* NEW BADGE */}

                                                        {preview && !isCompressing && (
                                                            <div className="absolute top-2 right-2 px-2.5 py-0.5 rounded-full bg-[#2563EB] text-white text-xs font-semibold shadow">
                                                                New (~{editTargetSizeKB} KB)
                                                            </div>
                                                        )}

                                                    </div>

                                                    {/* CHANGE BUTTON & STATS */}

                                                    <div className="p-3 bg-white flex flex-col gap-2 mt-auto border-t border-gray-100">

                                                        {info && preview && !isCompressing && (
                                                            <div className="flex items-center justify-between text-xs bg-green-50 px-2.5 py-1 rounded border border-green-100">
                                                                <span className="font-bold text-gray-800">
                                                                    {formatFileSize(info.compressedSize)}
                                                                </span>
                                                                {info.originalSize !== info.compressedSize && (
                                                                    <span className="text-[10px] text-gray-400 line-through">
                                                                        {formatFileSize(info.originalSize)}
                                                                    </span>
                                                                )}
                                                                {info.savedPercent > 0 && (
                                                                    <span className="text-[10px] font-bold text-green-700">
                                                                        -{info.savedPercent}%
                                                                    </span>
                                                                )}
                                                            </div>
                                                        )}

                                                        <div className="flex items-center gap-2">
                                                            <label
                                                                className={`flex-1 px-3 py-2 rounded-lg text-white text-xs font-semibold transition cursor-pointer flex items-center justify-center gap-1.5 ${
                                                                    isCompressing
                                                                        ? "bg-gray-400 cursor-not-allowed"
                                                                        : "bg-[#2563EB] hover:bg-[#1D4ED8]"
                                                                }`}
                                                            >

                                                                <FiUpload size={14} />

                                                                {isCompressing
                                                                    ? "Compressing..."
                                                                    : preview
                                                                    ? "Change Again"
                                                                    : currentImage
                                                                    ? "Change Image"
                                                                    : "Upload Image"}

                                                                <input
                                                                    type="file"
                                                                    accept="image/*"
                                                                    disabled={isCompressing}
                                                                    className="hidden"
                                                                    onChange={(
                                                                        e
                                                                    ) =>
                                                                        handleSingleImageChange(
                                                                            index,
                                                                            e
                                                                        )
                                                                    }
                                                                />

                                                            </label>

                                                            {preview && !isCompressing && (
                                                                <button
                                                                    type="button"
                                                                    onClick={(e) =>
                                                                        handleRevertSingleImage(
                                                                            index,
                                                                            e
                                                                        )
                                                                    }
                                                                    title="Revert to original image"
                                                                    className="px-2.5 py-2 text-xs font-medium text-gray-600 bg-gray-100 hover:bg-gray-200 rounded-lg transition"
                                                                >
                                                                    Revert
                                                                </button>
                                                            )}
                                                        </div>

                                                    </div>

                                                </div>
                                            );
                                        }
                                    )}

                                </div>

                                <div className="mt-3 p-3 rounded-lg bg-green-50 border border-green-100">

                                    <p className="text-xs text-green-700">

                                        <strong>
                                            Note:
                                        </strong>{" "}

                                        You can change each image separately. Images you do not change will remain unchanged.

                                    </p>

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
                                    name="productName"
                                    value={
                                        formData.productName
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    placeholder="Enter product name"
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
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
                                    value={
                                        formData.description
                                    }
                                    onChange={(html) =>
                                        setFormData((prev) => ({
                                            ...prev,
                                            description: html,
                                        }))
                                    }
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
                                    name="category"
                                    value={
                                        formData.category
                                    }
                                    onChange={
                                        handleChange
                                    }
                                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none bg-white focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                                >

                                    <option value="">
                                        Select Category
                                    </option>

                                    {categories.map(
                                        (
                                            item
                                        ) => (
                                            <option
                                                key={
                                                    item
                                                }
                                                value={
                                                    item
                                                }
                                            >
                                                {
                                                    item
                                                }
                                            </option>
                                        )
                                    )}

                                </select>

                            </div>

                            <div className="mb-6 p-4 rounded-xl border border-gray-200 bg-gray-50">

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
                                                onClick={() =>
                                                    addListItem(setSizes)
                                                }
                                                disabled={saving}
                                                className="px-4 py-2 rounded-lg bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition shadow-sm disabled:opacity-50 flex items-center gap-2"
                                            >
                                                <FiPlus />
                                                Add Size
                                            </button>
                                        </div>

                                        <div className="space-y-3">
                                            {sizes.map((size, index) => (
                                                <div
                                                    key={index}
                                                    className="flex items-center gap-3"
                                                >
                                                    <div className="w-10 h-10 shrink-0 rounded-lg bg-[#2563EB] text-white flex items-center justify-center font-semibold">
                                                        {index + 1}
                                                    </div>
                                                    <input
                                                        type="text"
                                                        value={size}
                                                        onChange={(e) =>
                                                            handleListItemChange(
                                                                index,
                                                                e.target.value,
                                                                setSizes
                                                            )
                                                        }
                                                        placeholder={`Enter size ${index + 1}`}
                                                        className="flex-1 border border-gray-300 rounded-lg px-4 py-3 outline-none bg-white focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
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
                                                            sizes.length ===
                                                                1 || saving
                                                        }
                                                        className={`w-10 h-10 shrink-0 rounded-lg text-white transition flex items-center justify-center text-lg font-semibold ${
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

                            <div className="mb-6 p-4 rounded-xl border border-gray-200 bg-gray-50">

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
                                                onClick={() =>
                                                    addListItem(setColors)
                                                }
                                                disabled={saving}
                                                className="px-4 py-2 rounded-lg bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition shadow-sm disabled:opacity-50 flex items-center gap-2"
                                            >
                                                <FiPlus />
                                                Add Color
                                            </button>
                                        </div>

                                        <div className="space-y-3">
                                            {colors.map((color, index) => (
                                                <div
                                                    key={index}
                                                    className="flex items-center gap-3"
                                                >
                                                    <div className="w-10 h-10 shrink-0 rounded-lg bg-[#2563EB] text-white flex items-center justify-center font-semibold">
                                                        {index + 1}
                                                    </div>
                                                    <input
                                                        type="text"
                                                        value={color}
                                                        onChange={(e) =>
                                                            handleListItemChange(
                                                                index,
                                                                e.target.value,
                                                                setColors
                                                            )
                                                        }
                                                        placeholder={`Enter color ${index + 1}`}
                                                        className="flex-1 border border-gray-300 rounded-lg px-4 py-3 outline-none bg-white focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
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
                                                            colors.length ===
                                                                1 || saving
                                                        }
                                                        className={`w-10 h-10 shrink-0 rounded-lg text-white transition flex items-center justify-center text-lg font-semibold ${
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
                                            saving
                                        }
                                        className="px-4 py-2 rounded-lg bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition shadow-sm disabled:opacity-50 flex items-center gap-2"
                                    >

                                        <FiPlus />

                                        Add Key Feature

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

                                                <div className="w-10 h-10 shrink-0 rounded-lg bg-[#2563EB] text-white flex items-center justify-center font-semibold">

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
                                                        e
                                                    ) =>
                                                        handleFeatureChange(
                                                            index,
                                                            e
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
                                                        saving
                                                    }
                                                    className={`w-10 h-10 shrink-0 rounded-lg text-white transition flex items-center justify-center text-lg font-semibold ${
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

                            <div className="mb-6 border border-gray-200 bg-gray-50/60 p-4 sm:p-5 rounded-lg">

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
                                        disabled={saving}
                                        className="self-start sm:self-auto px-4 py-2 rounded-lg bg-[#2563EB] text-white text-sm font-semibold hover:bg-[#1D4ED8] transition shadow-sm disabled:opacity-50 flex items-center gap-2"
                                    >
                                        <FiPlus />
                                        Add Specification Group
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
                                                disabled={saving}
                                                className="px-2.5 py-1 text-xs font-medium bg-white border border-gray-300 rounded text-gray-700 hover:border-[#2563EB] hover:text-[#2563EB] hover:bg-[#2563EB]/5 transition shadow-sm"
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
                                            className="bg-white border border-gray-200 rounded-lg shadow-sm p-4"
                                        >
                                            {/* GROUP HEADER */}
                                            <div className="flex items-center justify-between gap-3 pb-3 border-b border-gray-200 mb-3">
                                                <div className="flex items-center gap-2 flex-1">
                                                    <span className="text-xs font-bold text-white bg-[#2563EB] px-2 py-1 rounded">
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
                                                    disabled={saving}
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
                                                        className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 bg-gray-50/70 p-2.5 border border-gray-100 rounded-lg"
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
                                                                className="w-full border border-gray-300 rounded-lg bg-white px-3 py-2 text-sm outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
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
                                                                className="w-full border border-gray-300 rounded-lg bg-white px-3 py-2 text-sm outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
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
                                                            disabled={saving}
                                                            className="w-full sm:w-9 h-8 sm:h-9 shrink-0 text-gray-500 hover:text-red-600 hover:bg-red-50 border border-gray-200 rounded-lg transition flex items-center justify-center text-base font-semibold"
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
                                                onClick={() =>
                                                    addFieldToGroup(groupIndex)
                                                }
                                                disabled={saving}
                                                className="text-xs font-semibold text-[#2563EB] hover:text-[#1D4ED8] hover:underline flex items-center gap-1"
                                            >
                                                <FiPlus size={14} />
                                                Add Field to {group.groupName || "Group"}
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
                                            name="quantity"
                                            min="0"
                                            step="1"
                                            value={
                                                formData.quantity
                                            }
                                            onChange={
                                                handleChange
                                            }
                                            placeholder="0"
                                            className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-16 outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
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
                                            name="price"
                                            min="0"
                                            step="0.01"
                                            value={
                                                formData.price
                                            }
                                            onChange={
                                                handleChange
                                            }
                                            placeholder="0.00"
                                            className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-16 outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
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

                                    <div className="relative">

                                        <input
                                            type="number"
                                            name="discount"
                                            min="0"
                                            max="100"
                                            step="0.01"
                                            value={
                                                formData.discount
                                            }
                                            onChange={
                                                handleChange
                                            }
                                            placeholder="0"
                                            className="w-full border border-gray-300 rounded-lg px-4 py-3 pr-12 outline-none focus:border-[#2563EB] focus:ring-1 focus:ring-[#2563EB]"
                                        />

                                        <span className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-500 text-sm font-semibold">
                                            %
                                        </span>

                                    </div>

                                </div>

                            </div>

                            {/* =================================================
                                LIVE PRODUCT VALUE
                            ================================================= */}

                            {formData.quantity !==
                                "" &&
                                formData.price !==
                                    "" && (

                                    <div className="mt-5 p-4 rounded-lg bg-[#2563EB]/10 border border-[#2563EB]/20">

                                        <div className="flex items-center justify-between">

                                            <div>

                                                <p className="text-sm font-semibold text-gray-700">
                                                    Product Value
                                                </p>

                                                <p className="text-xs text-gray-500 mt-1">
                                                    {`${formData.quantity} PCS × ${formatBDT(
                                                        formData.price
                                                    )}`}
                                                </p>

                                                {Number(
                                                    formData.discount
                                                ) >
                                                    0 && (

                                                    <p className="text-xs text-green-600 mt-1 font-medium">

                                                        {
                                                            formData.discount
                                                        }
                                                        % discount applied

                                                    </p>

                                                )}

                                            </div>

                                            <p className="text-xl font-bold text-[#2563EB]">

                                                {formatBDT(
                                                    Number(
                                                        formData.quantity
                                                    ) *
                                                        (
                                                            Number(
                                                                formData.price
                                                            ) -
                                                            (
                                                                Number(
                                                                    formData.price
                                                                ) *
                                                                (
                                                                    Number(
                                                                        formData.discount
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

                                <button
                                    type="button"
                                    onClick={
                                        closeEditModal
                                    }
                                    disabled={
                                        saving
                                    }
                                    className="px-6 py-3 rounded-lg border border-gray-300 text-gray-700 font-semibold hover:bg-gray-50 transition disabled:opacity-50"
                                >
                                    Cancel
                                </button>

                                <button
                                    type="submit"
                                    disabled={
                                        saving
                                    }
                                    className={`px-8 py-3 rounded-lg text-white font-semibold transition flex items-center gap-2 ${
                                        saving
                                            ? "bg-gray-400 cursor-not-allowed"
                                            : "bg-[#2563EB] hover:bg-[#1D4ED8]"
                                    }`}
                                >

                                    {saving ? (
                                        <>
                                            <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>

                                            Updating...
                                        </>
                                    ) : (
                                        "Update Product"
                                    )}

                                </button>

                            </div>

                        </form>

                    </div>

                </div>

            )}

        </>
    );
};

export default Table;
