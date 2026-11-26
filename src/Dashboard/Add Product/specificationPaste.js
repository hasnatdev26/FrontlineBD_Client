const cleanInlineText = (value) =>
    String(value ?? "")
        .replace(/(\*\*|__)(.*?)\1/g, "$2")
        .replace(/`([^`]*)`/g, "$1")
        .replace(/\u00a0/g, " ")
        .trim();

const cleanKey = (value) =>
    cleanInlineText(value)
        .replace(/^\s*(?:[-*+•]|\d+[.)])\s*/, "")
        .replace(/[:\s]+$/, "")
        .trim();

const cleanGroupName = (value) =>
    cleanInlineText(value)
        .replace(/^#{1,6}\s*/, "")
        .replace(/^\s*(?:[-*+•]|\d+[.)])\s*/, "")
        .replace(/[:\s]+$/, "")
        .trim();

const createGroups = () => {
    const groups = [];

    const getGroup = (groupName) => {
        const normalizedName = cleanGroupName(groupName) || "General";
        let group = groups.find(
            (item) => item.groupName.toLowerCase() === normalizedName.toLowerCase()
        );

        if (!group) {
            group = { groupName: normalizedName, fields: [] };
            groups.push(group);
        }

        return group;
    };

    const addField = (key, value, groupName) => {
        const normalizedKey = cleanKey(key);
        const normalizedValue = cleanInlineText(value);

        if (!normalizedKey || !normalizedValue) return;

        const group = getGroup(groupName);
        const existing = group.fields.find(
            (field) => field.key.toLowerCase() === normalizedKey.toLowerCase()
        );

        if (existing) {
            existing.value = normalizedValue;
        } else {
            group.fields.push({ key: normalizedKey, value: normalizedValue });
        }
    };

    return { groups, addField };
};

const parseJsonSpecifications = (text) => {
    const jsonText = text
        .replace(/^```(?:json)?\s*/i, "")
        .replace(/\s*```$/i, "")
        .trim();

    if (!jsonText.startsWith("[") && !jsonText.startsWith("{")) return null;

    let data;
    try {
        data = JSON.parse(jsonText);
    } catch {
        return null;
    }

    if (Array.isArray(data?.specifications)) {
        data = data.specifications;
    }

    const { groups, addField } = createGroups();

    if (Array.isArray(data)) {
        data.forEach((item) => {
            if (Array.isArray(item?.fields)) {
                const groupName = cleanGroupName(item.groupName) || "General";
                item.fields.forEach((field) => {
                    addField(field?.key, field?.value, groupName);
                });
            } else if (item?.key && item?.value) {
                addField(item.key, item.value, item.group || item.groupName);
            }
        });
    } else if (data && typeof data === "object") {
        if (Array.isArray(data.fields)) {
            data.fields.forEach((field) => {
                addField(field?.key, field?.value, data.groupName || data.group);
            });
        } else {
            Object.entries(data).forEach(([key, value]) => {
                if (value !== null && value !== undefined && typeof value !== "object") {
                    addField(key, value, "General");
                }
            });
        }
    }

    return groups.length > 0 ? groups : null;
};

const splitTableRow = (line) => {
    if (line.includes("|")) {
        const cells = line.split("|").map((cell) => cleanInlineText(cell));
        if (line.trim().startsWith("|")) cells.shift();
        if (line.trim().endsWith("|")) cells.pop();
        return cells;
    }

    if (line.includes("\t")) {
        return line.split("\t").map((cell) => cleanInlineText(cell));
    }

    return null;
};

const isTableSeparator = (cells) =>
    cells.length > 0 &&
    cells.every((cell) => /^:?-{3,}:?$/.test(cell.replace(/\s/g, "")));

const getTableHeader = (cells) => {
    const normalized = cells.map((cell) => cell.toLowerCase());
    const groupIndex = normalized.findIndex((cell) =>
        ["group", "category", "section"].includes(cell)
    );
    const keyIndex = normalized.findIndex((cell) =>
        [
            "attribute",
            "feature",
            "property",
            "parameter",
            "item",
            "name",
            "specification",
        ].includes(cell)
    );
    const valueIndex = normalized.findIndex(
        (cell, index) =>
            index !== keyIndex &&
            ["value", "details", "description", "specification", "info"].includes(cell)
    );

    if (keyIndex === -1 || valueIndex === -1) return null;
    return { groupIndex, keyIndex, valueIndex };
};

const parseSingleField = (line) => {
    const normalized = cleanInlineText(line).replace(
        /^\s*(?:[-*+•]|\d+[.)])\s*/,
        ""
    );

    if (!normalized) return null;

    const tabIndex = normalized.indexOf("\t");
    if (tabIndex > 0) {
        return {
            key: cleanKey(normalized.slice(0, tabIndex)),
            value: cleanInlineText(normalized.slice(tabIndex + 1).replace(/\t/g, " ")),
        };
    }

    const colonIndex = normalized.search(/[:：=]/);
    const dashMatch = normalized.match(/\s[–—-]\s/);
    const delimiterIndex =
        colonIndex !== -1 && dashMatch
            ? Math.min(colonIndex, dashMatch.index)
            : colonIndex !== -1
              ? colonIndex
              : dashMatch?.index ?? -1;

    if (delimiterIndex <= 0) return null;

    const delimiterLength = dashMatch?.index === delimiterIndex ? 3 : 1;
    const key = cleanKey(normalized.slice(0, delimiterIndex));
    const value = cleanInlineText(
        normalized.slice(delimiterIndex + delimiterLength)
    );

    return key ? { key, value } : null;
};

const parseFieldLine = (line) => {
    const parts = line
        .split(/\s*;\s*/)
        .map((part) => parseSingleField(part))
        .filter(Boolean);

    if (parts.length > 1 && parts.every((part) => part.value)) {
        return parts;
    }

    const single = parseSingleField(line);
    return single ? [single] : [];
};

const getNextContentLine = (lines, startIndex) => {
    for (let index = startIndex + 1; index < lines.length; index += 1) {
        const line = lines[index];
        if (line && !/^```/.test(line)) return line;
    }
    return "";
};

const getGroupHeading = (line, nextLine) => {
    const markdownHeading = line.match(/^#{1,6}\s+(.+)$/);
    if (markdownHeading) {
        return cleanGroupName(markdownHeading[1]);
    }

    const field = parseSingleField(line);
    if (field?.value) return null;

    if (field && !field.value && nextLine) {
        const nextIsField =
            parseFieldLine(nextLine).length > 0 || splitTableRow(nextLine);
        if (nextIsField) return cleanGroupName(field.key);
        return null;
    }

    const normalized = cleanGroupName(line);
    const nextIsField =
        nextLine &&
        (parseFieldLine(nextLine).length > 0 || splitTableRow(nextLine));

    if (
        nextIsField &&
        normalized.length <= 60 &&
        !/[.!?]$/.test(normalized) &&
        !/^(here|below)\b/i.test(normalized)
    ) {
        return normalized;
    }

    return null;
};

export const parseSpecificationPaste = (rawText) => {
    const text = String(rawText || "")
        .replace(/\r\n/g, "\n")
        .trim();

    if (!text) return [];

    const jsonGroups = parseJsonSpecifications(text);
    if (jsonGroups) return jsonGroups;

    const lines = text
        .split("\n")
        .map((line) => cleanInlineText(line))
        .filter((line) => line && !/^```/.test(line));

    const { groups, addField } = createGroups();
    let currentGroupName = "";
    let pendingKey = "";
    let tableHeader = null;

    lines.forEach((line, index) => {
        const tableCells = splitTableRow(line);

        if (tableCells) {
            if (isTableSeparator(tableCells)) return;

            const detectedHeader = getTableHeader(tableCells);
            if (detectedHeader) {
                tableHeader = detectedHeader;
                return;
            }

            const header = tableHeader || { groupIndex: -1, keyIndex: 0, valueIndex: 1 };
            const groupName =
                header.groupIndex !== -1
                    ? tableCells[header.groupIndex]
                    : currentGroupName;
            const key = tableCells[header.keyIndex];
            const value = tableCells[header.valueIndex];

            addField(key, value, groupName);
            pendingKey = "";
            return;
        }

        tableHeader = null;

        if (pendingKey) {
            const nextFields = parseFieldLine(line);
            if (nextFields.length === 0 && !splitTableRow(line)) {
                addField(pendingKey, line, currentGroupName);
                pendingKey = "";
                return;
            }
            pendingKey = "";
        }

        const nextLine = getNextContentLine(lines, index);
        const groupHeading = getGroupHeading(line, nextLine);

        if (groupHeading) {
            currentGroupName = groupHeading;
            pendingKey = "";
            return;
        }

        const emptyField = parseSingleField(line);
        if (emptyField && !emptyField.value) {
            pendingKey = emptyField.key;
            return;
        }

        const fields = parseFieldLine(line);
        if (fields.length > 0) {
            fields.forEach((field) => {
                addField(field.key, field.value, currentGroupName);
            });
            pendingKey = "";
            return;
        }

        if (pendingKey) {
            addField(pendingKey, line, currentGroupName);
            pendingKey = "";
        }
    });

    return groups;
};

const escapeHtml = (value) =>
    String(value ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

export const specificationsToHtml = (groups) =>
    groups
        .map((group) => {
            const heading = escapeHtml(group.groupName || "General");
            const fields = group.fields
                .map(
                    (field) =>
                        `<li><strong>${escapeHtml(field.key)}:</strong> ${escapeHtml(field.value)}</li>`
                )
                .join("");

            return `<h2>${heading}</h2><ul>${fields}</ul>`;
        })
        .join("");

const htmlToSpecificationText = (html) => {
    const parsedDocument = new DOMParser().parseFromString(
        String(html || ""),
        "text/html"
    );

    const renderChildren = (node) =>
        Array.from(node.childNodes).map(renderNode).join("");

    const renderNode = (node) => {
        if (node.nodeType === Node.TEXT_NODE) return node.textContent || "";
        if (node.nodeType !== Node.ELEMENT_NODE) return "";

        const tag = node.tagName.toLowerCase();
        if (tag === "br") return "\n";

        if (/^h[1-6]$/.test(tag)) {
            return `\n## ${node.textContent.trim()}\n`;
        }

        if (tag === "li") {
            return `\n- ${node.textContent.trim()}\n`;
        }

        if (tag === "table") {
            const rows = Array.from(node.querySelectorAll("tr")).map((row) => {
                const cells = Array.from(row.querySelectorAll("th,td")).map((cell) =>
                    cell.textContent.trim().replace(/\|/g, "/")
                );
                return `| ${cells.join(" | ")} |`;
            });
            return `\n${rows.join("\n")}\n`;
        }

        if (["p", "div", "blockquote"].includes(tag)) {
            return `\n${renderChildren(node).trim()}\n`;
        }

        return renderChildren(node);
    };

    return renderChildren(parsedDocument.body)
        .replace(/\n{3,}/g, "\n\n")
        .trim();
};

export const parseSpecificationHtml = (html) =>
    parseSpecificationPaste(htmlToSpecificationText(html));
