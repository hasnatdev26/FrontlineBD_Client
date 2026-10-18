/**
 * Utility for client-side image compression using HTML5 Canvas.
 * Compresses images to a target size (default: 50 KB) before uploading to server/Cloudinary.
 */

export const formatFileSize = (bytes) => {
    if (!bytes || bytes <= 0) return "0 B";
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
};

const canvasToBlob = (canvas, mimeType, quality) => {
    return new Promise((resolve) => {
        canvas.toBlob(
            (blob) => resolve(blob),
            mimeType,
            quality
        );
    });
};

const loadImage = (src) => {
    return new Promise((resolve, reject) => {
        const img = new Image();
        img.onload = () => resolve(img);
        img.onerror = (err) => reject(err);
        img.src = src;
    });
};

/**
 * Compresses an image file to a specified target size in KB (default: 50 KB).
 *
 * @param {File} file - Original image file
 * @param {Object} options
 * @param {number} options.targetSizeKB - Maximum desired size in KB (default: 50)
 * @param {number} options.maxWidth - Max width constraint (default: 1200)
 * @param {number} options.maxHeight - Max height constraint (default: 1200)
 * @param {string} options.mimeType - Output mime type (default: "image/jpeg")
 * @returns {Promise<{ file: File, originalSize: number, compressedSize: number, width: number, height: number }>}
 */
export const compressImage = async (
    file,
    {
        targetSizeKB = 50,
        maxWidth = 1200,
        maxHeight = 1200,
        mimeType = "image/jpeg",
    } = {}
) => {
    if (!file || !file.type || !file.type.startsWith("image/")) {
        throw new Error("Invalid image file");
    }

    const originalSize = file.size;
    const targetBytes = Math.max(10, targetSizeKB) * 1024;

    const objectUrl = URL.createObjectURL(file);

    try {
        const img = await loadImage(objectUrl);
        let currentWidth = img.naturalWidth || img.width || 800;
        let currentHeight = img.naturalHeight || img.height || 600;

        // Apply initial boundary constraints
        if (currentWidth > maxWidth || currentHeight > maxHeight) {
            const ratio = Math.min(maxWidth / currentWidth, maxHeight / currentHeight);
            currentWidth = Math.round(currentWidth * ratio);
            currentHeight = Math.round(currentHeight * ratio);
        }

        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d", { willReadFrequently: false });

        let bestBlob = null;
        const minDimension = 280;

        let scale = 1.0;
        let iteration = 0;
        const maxIterations = 8;

        while (iteration < maxIterations) {
            iteration++;
            const w = Math.max(minDimension, Math.round(currentWidth * scale));
            const h = Math.max(minDimension, Math.round(currentHeight * scale));

            canvas.width = w;
            canvas.height = h;

            // Fill white background for transparent images converted to JPEG
            if (mimeType === "image/jpeg") {
                ctx.fillStyle = "#ffffff";
                ctx.fillRect(0, 0, w, h);
            } else {
                ctx.clearRect(0, 0, w, h);
            }

            ctx.imageSmoothingEnabled = true;
            ctx.imageSmoothingQuality = "high";
            ctx.drawImage(img, 0, 0, w, h);

            // Binary search to find optimal quality that fits under targetBytes
            let low = 0.35;
            let high = 0.94;
            let bestForThisScale = null;

            for (let qStep = 0; qStep < 5; qStep++) {
                const mid = (low + high) / 2;
                const blob = await canvasToBlob(canvas, mimeType, mid);
                if (!blob) break;

                if (blob.size <= targetBytes) {
                    bestForThisScale = blob;
                    low = mid; // Try higher quality
                } else {
                    high = mid; // Need lower quality
                }
            }

            if (!bestForThisScale) {
                // Try minimum quality for this scale
                const lowBlob = await canvasToBlob(canvas, mimeType, 0.35);
                if (lowBlob) bestForThisScale = lowBlob;
            }

            if (bestForThisScale) {
                bestBlob = bestForThisScale;
                if (bestForThisScale.size <= targetBytes) {
                    break;
                }
            }

            // Downscale dimensions if still over targetBytes
            if (w * 0.8 < minDimension || h * 0.8 < minDimension) {
                break;
            }
            scale *= 0.8;
        }

        if (!bestBlob) {
            bestBlob = (await canvasToBlob(canvas, mimeType, 0.6)) || file;
        }

        const originalName = file.name || "image";
        const dotIndex = originalName.lastIndexOf(".");
        const baseName = dotIndex > 0 ? originalName.slice(0, dotIndex) : originalName;
        const ext = mimeType === "image/webp" ? "webp" : "jpg";
        const newFileName = `${baseName}.${ext}`;

        const compressedFile = new File([bestBlob], newFileName, {
            type: mimeType,
            lastModified: Date.now(),
        });

        return {
            file: compressedFile,
            originalSize,
            compressedSize: compressedFile.size,
            targetSizeKB,
            width: canvas.width,
            height: canvas.height,
        };
    } finally {
        URL.revokeObjectURL(objectUrl);
    }
};
