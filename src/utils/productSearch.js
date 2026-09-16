/**
 * German <-> English search dictionary for product search.
 */
const GERMAN_DICTIONARY = {
    // Categories
    "samen": ["seed", "seeds"],
    "saat": ["seed", "seeds"],
    "saatgut": ["seed", "seeds"],
    "pflanze": ["plant", "plants"],
    "pflanzen": ["plant", "plants"],
    "gemüse": ["vegetable", "vegetables"],
    "gemuse": ["vegetable", "vegetables"],
    "gemuese": ["vegetable", "vegetables"],
    "spielzeug": ["toy", "toys"],
    "spielsachen": ["toy", "toys"],
    "kleidung": ["cloth", "clothes", "clothing"],
    "kleider": ["cloth", "clothes", "clothing"],
    "klamotten": ["cloth", "clothes", "clothing"],
    "kosmetik": ["cosmetic", "cosmetics"],
    "kosmetika": ["cosmetic", "cosmetics"],

    // Common Seeds, Plants & Vegetables
    "tomate": ["tomato", "tomatoes"],
    "tomaten": ["tomato", "tomatoes"],
    "chili": ["chili", "pepper", "peppers"],
    "pfeffer": ["pepper", "peppers"],
    "paprika": ["pepper", "peppers", "paprika"],
    "gurke": ["cucumber", "cucumbers"],
    "gurken": ["cucumber", "cucumbers"],
    "karotte": ["carrot", "carrots"],
    "karotten": ["carrot", "carrots"],
    "möhre": ["carrot", "carrots"],
    "mohre": ["carrot", "carrots"],
    "moehre": ["carrot", "carrots"],
    "zwiebel": ["onion", "onions"],
    "zwiebeln": ["onion", "onions"],
    "knoblauch": ["garlic"],
    "kartoffel": ["potato", "potatoes"],
    "kartoffeln": ["potato", "potatoes"],
    "salat": ["salad", "lettuce"],
    "kraut": ["herb", "herbs", "cabbage"],
    "kräuter": ["herb", "herbs"],
    "krauter": ["herb", "herbs"],
    "kraeuter": ["herb", "herbs"],
    "rose": ["rose", "roses"],
    "rosen": ["rose", "roses"],
    "blume": ["flower", "flowers"],
    "blumen": ["flower", "flowers"],
    "baum": ["tree", "trees"],
    "bäume": ["tree", "trees"],
    "baeume": ["tree", "trees"],
    "obst": ["fruit", "fruits"],
    "frucht": ["fruit", "fruits"],
    "früchte": ["fruit", "fruits"],
    "apfel": ["apple", "apples"],
    "äpfel": ["apple", "apples"],
    "erdbeere": ["strawberry", "strawberries"],
    "erdbeeren": ["strawberry", "strawberries"],
    "mango": ["mango", "mangoes"],
    "zitrone": ["lemon", "lemons"],
    "zitronen": ["lemon", "lemons"],
    "orange": ["orange", "oranges"],
    "orangen": ["orange", "oranges"],

    // Attributes
    "bio": ["organic"],
    "organisch": ["organic"],
    "frisch": ["fresh"],
    "hybrid": ["hybrid"],
    "groß": ["large", "big"],
    "gross": ["large", "big"],
    "klein": ["small"],
    "mittel": ["medium"],

    // Colors
    "rot": ["red"],
    "blau": ["blue"],
    "grün": ["green"],
    "grun": ["green"],
    "gruen": ["green"],
    "gelb": ["yellow"],
    "weiß": ["white"],
    "weiss": ["white"],
    "schwarz": ["black"],
    "rosa": ["pink"],
    "lila": ["purple"],
    "violett": ["purple", "violet"],
    "braun": ["brown"],
    "grau": ["gray", "grey"],

    // Clothes, Toys & Cosmetics
    "hemd": ["shirt"],
    "t-shirt": ["tshirt", "shirt"],
    "hose": ["pants", "trousers"],
    "hosen": ["pants", "trousers"],
    "kleid": ["dress"],
    "kleider": ["dress", "dresses"],
    "rock": ["skirt"],
    "jacke": ["jacket"],
    "jacken": ["jacket", "jackets"],
    "schuhe": ["shoes", "shoe"],
    "socken": ["socks"],
    "hut": ["hat"],
    "mütze": ["cap", "hat"],
    "muetze": ["cap", "hat"],
    "puppe": ["doll", "dolls"],
    "puppen": ["doll", "dolls"],
    "auto": ["car", "cars"],
    "autos": ["car", "cars"],
    "spiel": ["game", "play"],
    "spiele": ["games"],
    "creme": ["cream"],
    "cremes": ["creams"],
    "seife": ["soap"],
    "seifen": ["soaps"],
    "öl": ["oil"],
    "oel": ["oil"],
    "öle": ["oils"],
    "lippenstift": ["lipstick"],
    "parfüm": ["perfume"],
    "parfum": ["perfume"],
    "makeup": ["makeup", "make-up"],
};

/**
 * Normalizes German umlauts and special characters for insensitive comparison.
 */
const normalizeText = (text) => {
    if (!text) return "";
    return String(text)
        .toLowerCase()
        .replace(/ä/g, "ae")
        .replace(/ö/g, "oe")
        .replace(/ü/g, "ue")
        .replace(/ß/g, "ss")
        .trim();
};

/**
 * Checks if a product matches a search query in English or German.
 *
 * @param {Object} product - Product object
 * @param {string} searchQuery - Search query string
 * @returns {boolean} True if product matches search query
 */
export const matchProductSearch = (product, searchQuery) => {
    if (!searchQuery || !product) return false;

    const queryRaw = searchQuery.trim().toLowerCase();
    if (!queryRaw) return false;

    const queryNormalized = normalizeText(queryRaw);
    const queryTokens = queryRaw.split(/\s+/).filter(Boolean);

    const extractValues = (val) => {
        if (!val) return [];
        if (Array.isArray(val)) return val.flatMap(extractValues);
        if (typeof val === "object") return Object.values(val).flatMap(extractValues);
        return [String(val)];
    };

    const productFields = [
        product.productName,
        product.name,
        product.category,
        product.description,
        product.keyFeatures,
        product.productId,
        product.sku,
        product.colors,
        product.sizes,
        product.tags,
        product.productNameDe,
        product.categoryDe,
        product.descriptionDe,
    ];

    const allProductTexts = extractValues(productFields);
    const rawCombinedProductText = allProductTexts.join(" ").toLowerCase();
    const normalizedCombinedProductText = normalizeText(rawCombinedProductText);

    // 1. Direct check: exact substring match in raw or normalized product text
    if (
        rawCombinedProductText.includes(queryRaw) ||
        normalizedCombinedProductText.includes(queryNormalized)
    ) {
        return true;
    }

    // 2. Check tokens with dictionary translation
    const allTokensMatch = queryTokens.every((token) => {
        const tokenNormalized = normalizeText(token);

        // Direct token match
        if (
            rawCombinedProductText.includes(token) ||
            normalizedCombinedProductText.includes(tokenNormalized)
        ) {
            return true;
        }

        // German -> English terms match
        const englishTerms = GERMAN_DICTIONARY[token] || GERMAN_DICTIONARY[tokenNormalized];
        if (englishTerms) {
            if (
                englishTerms.some(
                    (term) =>
                        rawCombinedProductText.includes(term) ||
                        normalizedCombinedProductText.includes(normalizeText(term))
                )
            ) {
                return true;
            }
        }

        // Fuzzy key search in dictionary
        for (const [gerKey, engList] of Object.entries(GERMAN_DICTIONARY)) {
            if (tokenNormalized.includes(gerKey) || gerKey.includes(tokenNormalized)) {
                if (engList.some((term) => rawCombinedProductText.includes(term))) {
                    return true;
                }
            }
        }

        return false;
    });

    return allTokensMatch;
};
