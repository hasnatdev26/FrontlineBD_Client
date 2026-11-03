export const ADMIN_TIMEZONE = "Asia/Dhaka";
export const ADMIN_LOCALE = "en-US";
export const ADMIN_CURRENCY = "BDT";

export const getVisitorTimeZone = () => {
    return ADMIN_TIMEZONE;
};

const toDate = (value) => {
    if (!value) return null;
    const date = value instanceof Date ? value : new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
};

export const getDateKeyInTimeZone = (value, timeZone = getVisitorTimeZone()) => {
    const date = toDate(value);
    if (!date) return null;

    return new Intl.DateTimeFormat("en-CA", {
        timeZone,
        year: "numeric",
        month: "2-digit",
        day: "2-digit",
    }).format(date);
};

export const formatAdminDate = (
    value,
    { timeZone = getVisitorTimeZone(), locale = ADMIN_LOCALE } = {}
) => {
    const date = toDate(value);
    if (!date) return "N/A";

    return date.toLocaleDateString(locale, {
        timeZone,
        day: "2-digit",
        month: "short",
        year: "numeric",
    });
};

export const formatAdminTime = (
    value,
    {
        timeZone = getVisitorTimeZone(),
        locale = ADMIN_LOCALE,
        withSeconds = true,
    } = {}
) => {
    const date = toDate(value);
    if (!date) return "N/A";

    return date.toLocaleTimeString(locale, {
        timeZone,
        hour: "2-digit",
        minute: "2-digit",
        second: withSeconds ? "2-digit" : undefined,
        hour12: true,
    });
};

export const formatAdminDateTime = (
    value,
    { timeZone = getVisitorTimeZone(), locale = ADMIN_LOCALE } = {}
) => {
    const date = toDate(value);
    if (!date) return "N/A";

    return date.toLocaleString(locale, {
        timeZone,
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: true,
    });
};

export const formatVisitorNowDateTime = (
    now = new Date(),
    timeZone = getVisitorTimeZone()
) => {
    return now.toLocaleString(ADMIN_LOCALE, {
        timeZone,
        weekday: "short",
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: true,
    });
};

export const formatAdminCurrency = (value) => {
    return new Intl.NumberFormat(ADMIN_LOCALE, {
        style: "currency",
        currency: ADMIN_CURRENCY,
        currencyDisplay: "narrowSymbol",
    }).format(Number(value) || 0);
};

export const formatAdminChartAxis = (value) => {
    const num = Number(value) || 0;
    if (Math.abs(num) >= 1000) {
        return `${(num / 1000).toLocaleString(ADMIN_LOCALE, {
            maximumFractionDigits: 1,
        })}\u00A0k\u00A0৳`;
    }
    return formatAdminCurrency(num);
};

export const formatAdminNumber = (value) => {
    return Number(value || 0).toLocaleString(ADMIN_LOCALE);
};
