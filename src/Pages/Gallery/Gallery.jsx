import { useEffect, useState } from "react";
import axios from "axios";

const API_BASE =
    typeof window !== "undefined" && window.location.hostname === "localhost"
        ? "https://koly-server-umber.vercel.app"
        : (import.meta.env.VITE_API_URL || "https://koly-server-umber.vercel.app");

const resolveImage = (image) =>
    image?.startsWith("http") ? image : `${API_BASE}${image || ""}`;

const Gallery = () => {
    const [galleryImages, setGalleryImages] = useState([]);
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState("");
    const [selectedImage, setSelectedImage] = useState(null);

    useEffect(() => {
        let active = true;

        axios.get(`${API_BASE}/gallery`)
            .then((response) => {
                if (!active) return;
                setGalleryImages(Array.isArray(response.data?.gallery) ? response.data.gallery : []);
            })
            .catch((error) => {
                console.error("Gallery load error:", error);
                if (active) setLoadError("Gallery images could not be loaded.");
            })
            .finally(() => {
                if (active) setLoading(false);
            });

        return () => {
            active = false;
        };
    }, []);

    return (
        <main className="min-h-[60vh] w-full bg-gray-50 px-3 py-8 sm:px-4 sm:py-10 md:px-6 md:py-14">
            <div className="mx-auto w-full max-w-7xl">
                {loading ? (
                    <div className="columns-2 gap-3 min-[480px]:gap-4 lg:columns-3 xl:columns-4">
                        {Array.from({ length: 8 }).map((_, index) => (
                            <div key={index} className="mb-4 break-inside-avoid overflow-hidden rounded-md bg-gray-200">
                                <div className={`w-full animate-pulse ${index % 3 === 0 ? "aspect-[4/3]" : index % 3 === 1 ? "aspect-[3/4]" : "aspect-[5/3]"}`} />
                            </div>
                        ))}
                    </div>
                ) : loadError ? (
                    <p className="border border-red-200 bg-white px-4 py-8 text-center text-sm text-red-600">
                        {loadError}
                    </p>
                ) : galleryImages.length === 0 ? (
                    <p className="border border-gray-200 bg-white px-4 py-8 text-center text-sm text-gray-500">
                        Gallery photos will appear here soon.
                    </p>
                ) : (
                    <div className="columns-2 gap-3 min-[480px]:gap-4 lg:columns-3 xl:columns-4">
                    {galleryImages.map((image) => (
                        <button
                            key={image._id}
                            type="button"
                            onClick={() => setSelectedImage(image)}
                            className="mb-4 block w-full break-inside-avoid overflow-hidden rounded-md bg-white shadow-sm transition-shadow hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
                            aria-label={`View ${image.title || "Gallery image"}`}
                        >
                            <img
                                src={resolveImage(image.image)}
                                alt={image.title || "Front Line BD gallery"}
                                loading="lazy"
                                className="block h-auto w-full transition-transform duration-300 group-hover:scale-[1.02]"
                            />
                        </button>
                    ))}
                    </div>
                )}
            </div>

            {selectedImage && (
                <div
                    className="fixed inset-0 z-[10050] flex items-center justify-center bg-black/80 p-3 sm:p-6"
                    onClick={() => setSelectedImage(null)}
                    role="presentation"
                >
                    <button
                        type="button"
                        onClick={() => setSelectedImage(null)}
                        className="absolute right-3 top-3 flex h-10 w-10 items-center justify-center bg-white text-2xl text-gray-900 sm:right-6 sm:top-6"
                        aria-label="Close image preview"
                    >
                        ×
                    </button>
                    <figure
                        className="flex max-h-full max-w-5xl items-center justify-center"
                        onClick={(event) => event.stopPropagation()}
                    >
                        <img
                            src={resolveImage(selectedImage.image)}
                            alt={selectedImage.title || "Front Line BD gallery"}
                            className="max-h-[78vh] max-w-full object-contain"
                        />
                    </figure>
                </div>
            )}
        </main>
    );
};

export default Gallery;
