import { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";

const LanguageContext = createContext(null);
// VITE_API_URL lets each deployment choose its own API. The localhost URL is
// only valid while developing on this computer.
const API_URL = import.meta.env.VITE_API_URL || (
    import.meta.env.DEV ? "https://api.kolystore.com" : "https://api.kolystore.com"
);

const LANGUAGES = {
    English: { code: "EN", documentLanguage: "en" },
    German: { code: "DE", documentLanguage: "de" },
};

const SKIPPED_TAGS = new Set(["SCRIPT", "STYLE", "NOSCRIPT", "SVG", "TEXTAREA"]);
const TRANSLATABLE_ATTRIBUTES = ["placeholder", "title", "aria-label", "alt"];
const isAdminPanel = () => window.location.pathname.startsWith("/Control_Panel/");

const shouldTranslate = (text) => {
    const value = text.trim();
    return (
        value.length > 0 &&
        /[A-Za-z]/.test(value) &&
        !/^(https?:|\/|#|[\d\s.,:+\-/%]+$)/.test(value)
    );
};

export const LanguageProvider = ({ children }) => {
    const [language, setLanguageState] = useState(
        () => localStorage.getItem("kolystore-language") || "English"
    );
    const originalText = useRef(new WeakMap());
    const originalAttributes = useRef(new WeakMap());
    const translationCache = useRef(new Map());
    const observer = useRef(null);
    const translateTimer = useRef(null);
    const translationRun = useRef(0);

    const restoreEnglish = useCallback(() => {
        document.querySelectorAll("*").forEach((element) => {
            const savedAttributes = originalAttributes.current.get(element);
            if (savedAttributes) {
                Object.entries(savedAttributes).forEach(([attribute, value]) => {
                    element.setAttribute(attribute, value);
                });
            }
        });

        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let node;
        while ((node = walker.nextNode())) {
            const original = originalText.current.get(node);
            if (original) node.nodeValue = original;
        }
    }, []);

    const collectTranslatableContent = useCallback(() => {
        const textNodes = [];
        const attributes = [];
        const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
        let node;

        while ((node = walker.nextNode())) {
            const parent = node.parentElement;
            if (!parent || SKIPPED_TAGS.has(parent.tagName) || parent.closest("[data-no-translate]")) continue;

            if (!originalText.current.has(node)) {
                originalText.current.set(node, node.nodeValue);
            }

            const source = originalText.current.get(node);
            if (shouldTranslate(source)) textNodes.push({ node, source });
        }

        document.querySelectorAll("[placeholder], [title], [aria-label], img[alt]").forEach((element) => {
            if (element.closest("[data-no-translate]")) return;
            let savedAttributes = originalAttributes.current.get(element);
            if (!savedAttributes) {
                savedAttributes = {};
                originalAttributes.current.set(element, savedAttributes);
            }

            TRANSLATABLE_ATTRIBUTES.forEach((attribute) => {
                if (!element.hasAttribute(attribute)) return;
                if (!(attribute in savedAttributes)) savedAttributes[attribute] = element.getAttribute(attribute);
                const source = savedAttributes[attribute];
                if (shouldTranslate(source)) attributes.push({ element, attribute, source });
            });
        });

        return { textNodes, attributes };
    }, []);

    const translatePage = useCallback(async () => {
        if (language === "English" || isAdminPanel()) return;
        const runId = translationRun.current;

        const { textNodes, attributes } = collectTranslatableContent();
        const items = [...textNodes, ...attributes];
        const missing = [...new Set(items.map(({ source }) => source).filter((source) => !translationCache.current.has(source)))];

        if (missing.length === 0) {
            items.forEach((item) => {
                const translated = translationCache.current.get(item.source);
                if ("node" in item) item.node.nodeValue = translated;
                else item.element.setAttribute(item.attribute, translated);
            });
            return;
        }

        try {
            for (let index = 0; index < missing.length; index += 40) {
                const texts = missing.slice(index, index + 40);
                const response = await fetch(`${API_URL}/translate`, {
                    method: "POST",
                    headers: { "Content-Type": "application/json" },
                    body: JSON.stringify({ texts, targetLanguage: LANGUAGES[language].code }),
                });
                const data = await response.json();
                if (!response.ok) throw new Error(data.message || "Translation failed");
                if (runId !== translationRun.current) return;
                texts.forEach((text, textIndex) => translationCache.current.set(text, data.translations[textIndex]));
            }

            if (runId !== translationRun.current) return;
            items.forEach((item) => {
                const translated = translationCache.current.get(item.source);
                if (!translated) return;
                if ("node" in item) item.node.nodeValue = translated;
                else item.element.setAttribute(item.attribute, translated);
            });
        } catch (error) {
            console.error("DeepL translation error:", error);
        }
    }, [collectTranslatableContent, language]);

    const setLanguage = useCallback((nextLanguage) => {
        if (!LANGUAGES[nextLanguage]) return;
        translationRun.current += 1;
        setLanguageState(nextLanguage);
        localStorage.setItem("kolystore-language", nextLanguage);
    }, []);

    useEffect(() => {
        document.documentElement.lang = LANGUAGES[language].documentLanguage;
        if (language === "English" || isAdminPanel()) {
            restoreEnglish();
            return undefined;
        }

        translatePage();
        observer.current = new MutationObserver(() => {
            window.clearTimeout(translateTimer.current);
            translateTimer.current = window.setTimeout(translatePage, 30);
        });
        observer.current.observe(document.body, { childList: true, subtree: true });

        return () => {
            observer.current?.disconnect();
            window.clearTimeout(translateTimer.current);
        };
    }, [language, restoreEnglish, translatePage]);

    return (
        <LanguageContext.Provider value={{ language, setLanguage, isTranslating: false }}>
            {children}
        </LanguageContext.Provider>
    );
};

export const useLanguage = () => {
    const context = useContext(LanguageContext);
    if (!context) throw new Error("useLanguage must be used within a LanguageProvider");
    return context;
};
