import {
    createContext,
    useContext,
    useEffect,
    useMemo,
    useState,
} from "react";
import axios from "axios";

import {
    ADMIN_LOCALE,
    formatAdminChartAxis,
    formatAdminCurrency,
    formatAdminDate,
    formatAdminDateTime,
    formatAdminNumber,
    formatAdminTime,
    formatVisitorNowDateTime,
    getDateKeyInTimeZone,
    getVisitorTimeZone,
} from "../utils/adminLocale";

const AdminLocaleContext = createContext(null);

export const AdminLocaleProvider = ({ children }) => {
    const timeZone = useMemo(() => getVisitorTimeZone(), []);
    const [now, setNow] = useState(() => new Date());

    useEffect(() => {
        const timer = setInterval(() => {
            setNow(new Date());
        }, 1000);

        return () => clearInterval(timer);
    }, []);

    useEffect(() => {
        const interceptorId = axios.interceptors.request.use((config) => {
            const url = String(config.url || "");

            if (url.includes("/admin/") || url.endsWith("/admin")) {
                config.params = {
                    ...(config.params || {}),
                    timezone: timeZone,
                };
            }

            return config;
        });

        return () => {
            axios.interceptors.request.eject(interceptorId);
        };
    }, [timeZone]);

    const formatters = useMemo(() => {
        const opts = { timeZone };

        return {
            timeZone,
            locale: ADMIN_LOCALE,
            formatDate: (date) => formatAdminDate(date, opts),
            formatTime: (date) => formatAdminTime(date, opts),
            formatDateTime: (date) => formatAdminDateTime(date, opts),
            formatCurrency: formatAdminCurrency,
            formatChartAxis: formatAdminChartAxis,
            formatNumber: formatAdminNumber,
            getDateKey: (date) => getDateKeyInTimeZone(date, timeZone),
        };
    }, [timeZone]);

    const liveDateTime = useMemo(
        () => formatVisitorNowDateTime(now, timeZone),
        [now, timeZone]
    );

    const value = useMemo(
        () => ({
            ...formatters,
            now,
            liveDateTime,
        }),
        [formatters, now, liveDateTime]
    );

    return (
        <AdminLocaleContext.Provider value={value}>
            {children}
        </AdminLocaleContext.Provider>
    );
};

export const useAdminLocale = () => {
    const context = useContext(AdminLocaleContext);

    if (!context) {
        throw new Error(
            "useAdminLocale must be used within AdminLocaleProvider"
        );
    }

    return context;
};
