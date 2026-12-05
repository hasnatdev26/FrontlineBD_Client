import { useEffect, useRef, useState } from "react";
import axios from "axios";
import Swal from "sweetalert2";
import { FaArrowDown, FaArrowUp, FaGripVertical, FaImage, FaTrashAlt, FaUpload } from "react-icons/fa";

const API_BASE =
    typeof window !== "undefined" && window.location.hostname === "localhost"
        ? "https://koly-server-umber.vercel.app"
        : (import.meta.env.VITE_API_URL || "https://koly-server-umber.vercel.app");

const resolveImage = (image) =>
    image?.startsWith("http") ? image : `${API_BASE}${image || ""}`;

const ManageGallery = () => {
    const [gallery, setGallery] = useState([]);
    const [files, setFiles] = useState([]);
    const [loading, setLoading] = useState(true);
    const [uploading, setUploading] = useState(false);
    const [deletingId, setDeletingId] = useState("");
    const [draggedId, setDraggedId] = useState("");
    const [dragOverId, setDragOverId] = useState("");
    const [savingOrder, setSavingOrder] = useState(false);
    const fileInput = useRef(null);

    const loadGallery = async () => {
        try {
            const response = await axios.get(`${API_BASE}/admin/gallery`, {
                withCredentials: true,
            });
            setGallery(Array.isArray(response.data?.gallery) ? response.data.gallery : []);
        } catch (error) {
            console.error("Load admin gallery error:", error);
            throw error;
        }
    };

    const saveOrder = async (nextGallery, previousGallery = gallery) => {
        setGallery(nextGallery);
        setSavingOrder(true);
        try {
            await axios.put(
                `${API_BASE}/admin/gallery/reorder`,
                { ids: nextGallery.map((image) => image._id) },
                { withCredentials: true }
            );
        } catch (error) {
            setGallery(previousGallery);
            await Swal.fire({
                icon: "error",
                title: "Could not save image order",
                text: error.response?.data?.message || "Please reload the page and try again.",
                confirmButtonColor: "#2563EB",
            });
        } finally {
            setSavingOrder(false);
        }
    };

    const moveImage = (imageId, offset) => {
        if (savingOrder) return;
        const from = gallery.findIndex((image) => image._id === imageId);
        const to = from + offset;
        if (from < 0 || to < 0 || to >= gallery.length) return;

        const nextGallery = [...gallery];
        const [image] = nextGallery.splice(from, 1);
        nextGallery.splice(to, 0, image);
        void saveOrder(nextGallery, gallery);
    };

    const handleImageDrop = (event, targetId) => {
        event.preventDefault();
        setDragOverId("");
        const sourceId = draggedId || event.dataTransfer.getData("text/plain");
        setDraggedId("");
        if (!sourceId || sourceId === targetId || savingOrder) return;

        const nextGallery = [...gallery];
        const from = nextGallery.findIndex((image) => image._id === sourceId);
        const to = nextGallery.findIndex((image) => image._id === targetId);
        if (from < 0 || to < 0) return;

        const [image] = nextGallery.splice(from, 1);
        nextGallery.splice(to, 0, image);
        void saveOrder(nextGallery, gallery);
    };

    const handleFileDrop = (event) => {
        event.preventDefault();
        const droppedFiles = Array.from(event.dataTransfer.files || []);
        const imageFiles = droppedFiles.filter((file) => file.type.startsWith("image/"));
        if (imageFiles.length !== droppedFiles.length) {
            void Swal.fire({
                icon: "warning",
                title: "Some files were skipped",
                text: "Only image files can be added to the gallery.",
                confirmButtonColor: "#2563EB",
            });
        }
        setFiles((current) => [...current, ...imageFiles]);
    };

    useEffect(() => {
        let active = true;

        axios.get(`${API_BASE}/admin/gallery`, { withCredentials: true })
            .then((response) => {
                if (active) {
                    setGallery(Array.isArray(response.data?.gallery) ? response.data.gallery : []);
                }
            })
            .catch((error) => {
                if (!active) return;
                const status = error.response?.status;
                Swal.fire({
                    icon: "error",
                    title: status === 401 ? "Please log in" : "Could not load gallery",
                    text: status === 403
                        ? "Only admins can manage gallery images."
                        : error.response?.data?.message || "Please try again.",
                    confirmButtonColor: "#2563EB",
                });
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, []);

    const handleUpload = async () => {
        if (files.length === 0) return;

        setUploading(true);
        let uploadedCount = 0;
        let uploadError = null;

        for (const file of files) {
            const formData = new FormData();
            formData.append("image", file);
            formData.append("title", file.name.replace(/\.[^.]+$/, ""));

            try {
                await axios.post(`${API_BASE}/admin/gallery`, formData, {
                    withCredentials: true,
                    headers: { "Content-Type": "multipart/form-data" },
                });
                uploadedCount += 1;
            } catch (error) {
                uploadError = error;
                break;
            }
        }

        setFiles([]);
        if (fileInput.current) fileInput.current.value = "";

        try {
            await loadGallery();
        } catch (error) {
            console.error("Refresh gallery error:", error);
        }

        setUploading(false);

        if (uploadError) {
            await Swal.fire({
                icon: "error",
                title: "Some images could not be uploaded",
                text: `${uploadedCount} uploaded. ${uploadError.response?.data?.message || "Please check the remaining files and try again."}`,
                confirmButtonColor: "#2563EB",
            });
            return;
        }

        await Swal.fire({
            icon: "success",
            title: "Gallery updated",
            text: `${uploadedCount} image${uploadedCount === 1 ? "" : "s"} uploaded.`,
            timer: 1600,
            showConfirmButton: false,
        });
    };

    const handleDelete = async (image) => {
        const result = await Swal.fire({
            icon: "warning",
            title: "Delete this image?",
            text: `“${image.title || "Gallery image"}” will be removed from the gallery.`,
            showCancelButton: true,
            confirmButtonText: "Delete",
            confirmButtonColor: "#EF4444",
            cancelButtonColor: "#64748b",
        });

        if (!result.isConfirmed) return;

        try {
            setDeletingId(image._id);
            await axios.delete(`${API_BASE}/admin/gallery/${image._id}`, {
                withCredentials: true,
            });
            setGallery((current) => current.filter((item) => item._id !== image._id));
            await Swal.fire({
                icon: "success",
                title: "Image deleted",
                timer: 1200,
                showConfirmButton: false,
            });
        } catch (error) {
            await Swal.fire({
                icon: "error",
                title: "Delete failed",
                text: error.response?.data?.message || "Could not delete this image.",
                confirmButtonColor: "#2563EB",
            });
        } finally {
            setDeletingId("");
        }
    };

    return (
        <div className="w-full">
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
                <div>
                    <h1 className="text-xl font-bold text-gray-900 sm:text-2xl">Manage Gallery</h1>
                    <p className="mt-1 text-sm text-gray-500">Upload and manage images shown on the public Gallery page.</p>
                </div>
                <span className="border border-gray-200 bg-white px-3 py-2 text-xs font-semibold text-gray-600">
                    {gallery.length} image{gallery.length === 1 ? "" : "s"}
                </span>
            </div>

            <section className="mb-7 border border-gray-200 bg-white p-4 shadow-sm sm:p-6">
                <h2 className="flex items-center gap-2 text-base font-bold text-gray-900">
                    <FaImage className="text-[#2563EB]" /> Add Gallery Images
                </h2>
                <p className="mt-1 text-sm text-gray-500">Select one or more image files. The file name will be used as each image’s title.</p>

                <div className="mt-4 flex flex-col gap-3">
                    <div
                        onDragOver={(event) => event.preventDefault()}
                        onDrop={handleFileDrop}
                        className="flex min-h-36 flex-col items-center justify-center border-2 border-dashed border-gray-300 bg-gray-50 px-4 py-6 text-center transition hover:border-[#2563EB]"
                    >
                        <FaUpload className="text-xl text-[#2563EB]" />
                        <p className="mt-2 text-sm font-semibold text-gray-700">Drag and drop images here</p>
                        <p className="mt-1 text-xs text-gray-500">or choose image files from your device</p>
                        <label className="mt-3 cursor-pointer border border-gray-300 bg-white px-4 py-2 text-xs font-semibold text-gray-700 hover:border-[#2563EB] hover:text-[#2563EB]">
                            Browse Images
                            <input
                                ref={fileInput}
                                type="file"
                                accept="image/*"
                                multiple
                                onChange={(event) => setFiles(Array.from(event.target.files || []))}
                                className="hidden"
                            />
                        </label>
                    </div>
                    <button
                        type="button"
                        onClick={handleUpload}
                        disabled={!files.length || uploading}
                        className="flex h-11 items-center justify-center gap-2 bg-[#2563EB] px-5 text-sm font-semibold text-white transition hover:bg-[#1D4ED8] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                        <FaUpload size={13} />
                        {uploading ? "Uploading..." : `Upload ${files.length || ""} ${files.length === 1 ? "Image" : "Images"}`}
                    </button>
                </div>
                {files.length > 0 && (
                    <p className="mt-2 text-xs text-gray-500">{files.length} selected · Images upload one at a time.</p>
                )}
            </section>

            <section>
                <h2 className="mb-4 text-base font-bold text-gray-900">Current Gallery</h2>
                {loading ? (
                    <p className="border border-gray-200 bg-white p-8 text-center text-sm text-gray-500">Loading gallery...</p>
                ) : gallery.length === 0 ? (
                    <div className="border border-dashed border-gray-300 bg-white p-10 text-center">
                        <FaImage className="mx-auto text-3xl text-gray-300" />
                        <p className="mt-3 text-sm text-gray-500">No gallery images uploaded yet.</p>
                    </div>
                ) : (
                    <>
                    <div className="mb-4 flex items-center gap-2 text-xs text-gray-500">
                        <FaGripVertical className="text-[#2563EB]" />
                        <span>{savingOrder ? "Saving image order..." : "Drag and drop images to set their display order."}</span>
                    </div>
                    <div className="grid grid-cols-1 gap-4 min-[480px]:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                        {gallery.map((image, index) => (
                            <article
                                key={image._id}
                                draggable={!savingOrder}
                                onDragStart={(event) => {
                                    setDraggedId(image._id);
                                    event.dataTransfer.effectAllowed = "move";
                                    event.dataTransfer.setData("text/plain", image._id);
                                }}
                                onDragOver={(event) => {
                                    event.preventDefault();
                                    setDragOverId(image._id);
                                }}
                                onDragLeave={() => setDragOverId("")}
                                onDrop={(event) => handleImageDrop(event, image._id)}
                                onDragEnd={() => {
                                    setDraggedId("");
                                    setDragOverId("");
                                }}
                                className={`min-w-0 overflow-hidden border bg-white shadow-sm transition ${dragOverId === image._id ? "border-[#2563EB] ring-2 ring-[#2563EB]/20" : "border-gray-200"} ${savingOrder ? "cursor-wait" : "cursor-grab active:cursor-grabbing"}`}
                            >
                                <div className="flex aspect-[4/3] items-center justify-center bg-white p-3">
                                    <img src={resolveImage(image.image)} alt={image.title || "Gallery image"} className="h-full w-full object-contain" loading="lazy" />
                                </div>
                                <div className="flex items-center justify-between gap-3 border-t border-gray-100 p-3">
                                    <div className="flex min-w-0 items-center gap-2">
                                        <FaGripVertical className="shrink-0 text-gray-400" aria-hidden="true" />
                                        <p className="min-w-0 truncate text-sm font-semibold text-gray-800">{image.title || "Front Line BD"}</p>
                                    </div>
                                    <div className="flex shrink-0 items-center gap-1">
                                        <button type="button" onClick={() => moveImage(image._id, -1)} disabled={index === 0 || savingOrder} className="flex h-8 w-8 items-center justify-center border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40" aria-label={`Move ${image.title || "image"} earlier`}>
                                            <FaArrowUp size={12} />
                                        </button>
                                        <button type="button" onClick={() => moveImage(image._id, 1)} disabled={index === gallery.length - 1 || savingOrder} className="flex h-8 w-8 items-center justify-center border border-gray-200 text-gray-600 hover:bg-gray-50 disabled:opacity-40" aria-label={`Move ${image.title || "image"} later`}>
                                            <FaArrowDown size={12} />
                                        </button>
                                        <button type="button" onClick={() => handleDelete(image)} disabled={deletingId === image._id || savingOrder} className="flex h-8 w-8 items-center justify-center border border-red-100 text-red-500 transition hover:bg-red-50 disabled:opacity-50" aria-label={`Delete ${image.title || "gallery image"}`}>
                                            <FaTrashAlt size={12} />
                                        </button>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                    </>
                )}
            </section>
        </div>
    );
};

export default ManageGallery;
