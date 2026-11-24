export const DEFAULT_CATEGORIES = [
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
