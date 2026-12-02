export const DEFAULT_CATEGORIES = [
    "PU Leather (TPU)",
    "Non Woven Interlining",
    "Metal Item",
    "Plastic Item",
    "Printed Poly",
    "Jacquard Elastic",
    "Button",
    "Elastic",
    "Hang Tag",
    "Heat Transfer",
    "Label",
    "Mobilon Tape",
    "Plastic Clip",
    "Pom Pom",
    "Ring Slider",
    "Satin Tape",
    "Silica Gel",
    "Sticker",
    "Tissue Paper",
    "Twill Tape",
];

export const mergeWithDefaults = (list) => {
    const source = Array.isArray(list) ? list.filter(Boolean) : [];
    const seen = new Set(
        source.map((category) => String(category).trim().toLowerCase())
    );

    const extras = DEFAULT_CATEGORIES.filter(
        (category) => !seen.has(category.toLowerCase())
    );

    return [...source, ...extras];
};
