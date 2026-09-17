
import { useCallback, useEffect, useMemo, useState } from "react";
import axios from "axios";

import { useAdminLocale } from "../context/AdminLocaleContext";

import {
    FaUsers,
    FaBoxOpen,
    FaShoppingCart,
    FaUserFriends,
    FaCalendarAlt,
    FaChartLine,
    FaDollarSign,
    FaUserCheck,
    FaClock,
    FaCheckCircle,
    FaSpinner,
    FaTruck,
    FaBox,
    FaClipboardCheck,
    FaTimesCircle,
} from "react-icons/fa";

import {
    ResponsiveContainer,
    AreaChart,
    Area,
    BarChart,
    Bar,
    XAxis,
    YAxis,
    CartesianGrid,
    Tooltip,
} from "recharts";

/* =========================================================
   MAIN STAT CONFIG
========================================================= */

const STAT_CONFIG = [
    {
        key: "totalUsers",
        title: "Total Users",
        icon: FaUsers,
        description: "All registered users",
        gradient: "from-blue-600 to-cyan-500",
        format: "number",
    },
    {
        key: "totalProducts",
        title: "Total Products",
        icon: FaBoxOpen,
        description: "Products in store",
        gradient: "from-purple-600 to-pink-500",
        format: "number",
    },
    {
        key: "todaySales",
        title: "Today's Sales",
        icon: FaShoppingCart,
        description: "Sales made today",
        gradient: "from-emerald-600 to-green-400",
        format: "currency",
    },
    {
        key: "todayCustomers",
        title: "Today's Customers",
        icon: FaUserFriends,
        description: "Customers today",
        gradient: "from-orange-500 to-yellow-400",
        format: "number",
    },
    {
        key: "monthSales",
        title: "This Month's Sales",
        icon: FaCalendarAlt,
        description: "Sales this month",
        gradient: "from-indigo-600 to-blue-500",
        format: "currency",
    },
    {
        key: "yearSales",
        title: "This Year's Sales",
        icon: FaChartLine,
        description: "Sales this year",
        gradient: "from-teal-600 to-emerald-400",
        format: "currency",
    },
    {
        key: "totalSales",
        title: "Total Sales",
        icon: FaDollarSign,
        description: "All-time sales",
        gradient: "from-rose-600 to-red-400",
        format: "currency",
    },
    {
        key: "activeUsers",
        title: "Total Active Users",
        icon: FaUserCheck,
        description: "Currently active users",
        gradient: "from-violet-600 to-purple-400",
        format: "number",
    },
];

/* =========================================================
   ORDER STATUS CONFIG
========================================================= */

const ORDER_STATUS_CONFIG = [
    {
        key: "pending",
        title: "Pending",
        icon: FaClock,
        description: "Waiting for confirmation",
        gradient: "from-orange-600 to-yellow-400",
    },
    {
        key: "confirmed",
        title: "Confirmed",
        icon: FaCheckCircle,
        description: "Confirmed customer orders",
        gradient: "from-indigo-600 to-blue-500",
    },
    {
        key: "processing",
        title: "Processing",
        icon: FaSpinner,
        description: "Currently processing",
        gradient: "from-purple-700 to-fuchsia-500",
    },
    {
        key: "shipped",
        title: "Shipped",
        icon: FaTruck,
        description: "Orders on the way",
        gradient: "from-blue-700 to-blue-400",
    },
    {
        key: "delivered",
        title: "Delivered",
        icon: FaBox,
        description: "Successfully delivered",
        gradient: "from-green-700 to-lime-500",
    },
    {
        key: "completed",
        title: "Completed",
        icon: FaClipboardCheck,
        description: "Successfully completed",
        gradient: "from-teal-600 to-emerald-400",
    },
    {
        key: "cancelled",
        title: "Cancelled",
        icon: FaTimesCircle,
        description: "Cancelled orders",
        gradient: "from-rose-600 to-pink-500",
    },
];

/* =========================================================
   MAIN DASHBOARD CARD
========================================================= */

const DashboardCard = ({
    title,
    value,
    icon: Icon,
    description,
    gradient,
    compact = false,
}) => {
    return (
        <div
            className={`
                group
                relative
                overflow-hidden
                bg-gradient-to-r
                ${gradient}
                ${compact ? "px-3 py-3 sm:px-4 sm:py-3.5" : "p-4 sm:p-5"}
                text-white
                shadow-sm
                transition-all
                duration-300
                hover:-translate-y-0.5
                hover:shadow-md
                min-w-0
            `}
        >
            {/* Decorative circle */}
            <div
                className="
                    absolute
                    -right-6
                    -top-6
                    h-20
                    w-20
                    rounded-full
                    bg-white/10
                    transition-transform
                    duration-500
                    group-hover:scale-125
                "
            />

            {/* Second decorative circle */}
            <div
                className="
                    absolute
                    -bottom-8
                    -right-5
                    h-16
                    w-16
                    rounded-full
                    bg-white/5
                "
            />

            <div className="relative z-10 flex items-center justify-between gap-2 sm:gap-3">
                {/* Content */}
                <div className="min-w-0 flex-1">
                    <p
                        className={
                            compact
                                ? "truncate text-xs font-semibold text-white/90"
                                : "truncate text-xs font-semibold text-white sm:text-sm"
                        }
                    >
                        {title}
                    </p>

                    <h2
                        className={
                            compact
                                ? "mt-1 truncate text-xl font-bold tracking-tight sm:text-2xl"
                                : "mt-1 text-xl font-bold tracking-tight sm:mt-2 sm:text-2xl lg:text-3xl"
                        }
                    >
                        {value}
                    </h2>

                    {!compact && (
                        <p className="mt-1 hidden text-xs font-medium text-white/90 sm:mt-2 sm:block">
                            {description}
                        </p>
                    )}
                </div>

                {/* Icon */}
                <div
                    className={
                        compact
                            ? `
                                flex
                                h-8
                                w-8
                                shrink-0
                                items-center
                                justify-center
                                rounded-lg
                                bg-white/15
                                transition-all
                                duration-300
                                group-hover:bg-white/20
                                group-hover:scale-105
                                sm:h-9
                                sm:w-9
                              `
                            : `
                                flex
                                h-9
                                w-9
                                shrink-0
                                items-center
                                justify-center
                                rounded-lg
                                bg-white/20
                                backdrop-blur-sm
                                transition-all
                                duration-300
                                group-hover:scale-105
                                group-hover:bg-white/25
                                sm:h-12
                                sm:w-12
                                sm:rounded-xl
                              `
                    }
                >
                    <Icon
                        className={
                            compact
                                ? "text-sm text-white sm:text-base"
                                : "text-base text-white sm:text-xl"
                        }
                    />
                </div>
            </div>
        </div>
    );
};

/* =========================================================
   CARD SKELETON
========================================================= */

const DashboardCardSkeleton = ({ compact = false }) => (
    <div
        className={`
            relative
            min-w-0
            overflow-hidden
            bg-gray-200
            shadow-sm
            animate-pulse
            ${compact ? "px-3 py-3 sm:px-4 sm:py-3.5" : "p-4 sm:p-5"}
        `}
    >
        <div className="flex items-center justify-between gap-2 sm:gap-3">
            <div className="min-w-0 flex-1 space-y-2">
                <div
                    className={`
                        ${compact ? "h-3 w-16 sm:w-20" : "h-3 w-20 sm:h-4 sm:w-24"}
                        bg-gray-300
                    `}
                />

                <div
                    className={`
                        ${compact ? "h-6 w-10 sm:h-7 sm:w-12" : "h-7 w-16 sm:h-8 sm:w-20"}
                        bg-gray-300
                    `}
                />

                {!compact && (
                    <div className="hidden h-3 w-32 bg-gray-300 sm:block" />
                )}
            </div>

            <div
                className={`
                    shrink-0
                    bg-gray-300
                    ${compact ? "h-8 w-8 sm:h-9 sm:w-9" : "h-9 w-9 sm:h-12 sm:w-12"}
                `}
            />
        </div>
    </div>
);

/* =========================================================
   CHART SKELETON
========================================================= */

const ChartSkeleton = ({ tall = false }) => (
    <div
        className={`
            border
            border-gray-100
            bg-white
            p-4
            shadow-sm
            sm:p-5
            ${tall ? "xl:col-span-2" : ""}
        `}
    >
        <div className="mb-5 flex items-center justify-between">
            <div className="space-y-2">
                <div className="h-5 w-40 animate-pulse bg-gray-200 sm:w-48" />

                <div className="h-4 w-52 animate-pulse bg-gray-100 sm:w-64" />
            </div>

            <div className="h-9 w-9 animate-pulse bg-gray-200 sm:h-10 sm:w-10" />
        </div>

        <div
            className={`
                w-full
                animate-pulse
                bg-gray-100
                ${tall ? "h-[300px] sm:h-[340px]" : "h-[280px] sm:h-[320px]"}
            `}
        />
    </div>
);

/* =========================================================
   DASHBOARD PAGE
========================================================= */

const DashboardPage = () => {
    const {
        timeZone,
        liveDateTime,
        formatCurrency,
        formatChartAxis,
        formatNumber,
    } = useAdminLocale();

    const [dashboard, setDashboard] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    /* =====================================================
       FETCH DASHBOARD
    ===================================================== */

    const fetchDashboard = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await axios.get(
                "https://api.kolystore.com/admin/dashboard",
                {
                    withCredentials: true,
                }
            );

            if (response.data?.success) {
                setDashboard(response.data);
            } else {
                setError("Failed to load dashboard data");
            }
        } catch (err) {
            console.error("Dashboard fetch error:", err);

            if (err.response?.status === 401) {
                setError(
                    "Unauthorized access. Please log in as admin."
                );
            } else if (err.response?.status === 403) {
                setError(
                    "Only admin can access the dashboard."
                );
            } else {
                setError("Failed to load dashboard data");
            }
        } finally {
            setLoading(false);
        }
    }, []);

    /* =====================================================
       INITIAL LOAD
    ===================================================== */

    useEffect(() => {
        fetchDashboard();
    }, [fetchDashboard]);

    /* =====================================================
       MAIN STATS
    ===================================================== */

    const stats = useMemo(() => {
        const values = dashboard?.stats;

        if (!values) return [];

        return STAT_CONFIG.map((item) => {
            const raw = values[item.key] ?? 0;

            const value =
                item.format === "currency"
                    ? formatCurrency(raw)
                    : formatNumber(raw);

            return {
                title: item.title,
                value,
                icon: item.icon,
                description: item.description,
                gradient: item.gradient,
            };
        });
    }, [
        dashboard,
        formatCurrency,
        formatNumber,
    ]);

    /* =====================================================
       ORDER STATUS
    ===================================================== */

    const orderStatuses = useMemo(() => {
        const counts = dashboard?.orderStatuses;

        if (!counts) return [];

        return ORDER_STATUS_CONFIG.map((item) => ({
            title: item.title,
            value: formatNumber(counts[item.key] ?? 0),
            icon: item.icon,
            description: item.description,
            gradient: item.gradient,
        }));
    }, [
        dashboard,
        formatNumber,
    ]);

    /* =====================================================
       RAW CHART DATA
    ===================================================== */

    const monthlySales =
        dashboard?.monthlySales ?? [];

    const weeklySales =
        dashboard?.weeklySales ?? [];

    const rawDailySales =
        dashboard?.dailySales ?? [];

    const meta = dashboard?.meta;

    /* =====================================================
       CURRENT DATE
    ===================================================== */

    const now = new Date();

    const currentYear =
        meta?.currentYear ?? now.getFullYear();

    const currentMonthIndex = now.getMonth();

    const currentMonthName =
        meta?.currentMonthName ??
        now.toLocaleString("en-US", {
            month: "long",
        });

    /* =====================================================
       EXACT DAYS IN CURRENT MONTH
    ===================================================== */

    const daysInCurrentMonth = new Date(
        currentYear,
        currentMonthIndex + 1,
        0
    ).getDate();

    /* =====================================================
       TIMEZONE
    ===================================================== */

    const dashboardTimeZone =
        meta?.timeZone ?? timeZone;

    /* =====================================================
       NORMALIZE DAILY SALES
    ===================================================== */

    const dailySales = useMemo(() => {
        const salesMap = new Map();

        rawDailySales.forEach((item) => {
            const dayNumber = Number(item?.day);

            if (
                Number.isInteger(dayNumber) &&
                dayNumber >= 1 &&
                dayNumber <= daysInCurrentMonth
            ) {
                salesMap.set(
                    dayNumber,
                    Number(item?.sales ?? 0)
                );
            }
        });

        return Array.from(
            { length: daysInCurrentMonth },
            (_, index) => {
                const day = index + 1;

                return {
                    day,
                    sales: salesMap.get(day) ?? 0,
                };
            }
        );
    }, [
        rawDailySales,
        daysInCurrentMonth,
    ]);

    /* =====================================================
       ERROR SCREEN
    ===================================================== */

    if (error && !dashboard) {
        return (
            <div
                className="
                    flex
                    min-h-[320px]
                    flex-col
                    items-center
                    justify-center
                    border
                    border-red-100
                    bg-red-50
                    p-8
                    text-center
                "
            >
                <p className="font-medium text-red-700">
                    {error}
                </p>

                <button
                    type="button"
                    onClick={fetchDashboard}
                    className="
                        mt-4
                        bg-[#498520]
                        px-5
                        py-2.5
                        text-sm
                        font-semibold
                        text-white
                        transition
                        hover:bg-[#3d7019]
                    "
                >
                    Try again
                </button>
            </div>
        );
    }

    /* =====================================================
       MAIN DASHBOARD
    ===================================================== */

    return (
        <div className="min-h-screen w-full bg-white">

            {/* =================================================
                TIMEZONE / DATE
            ================================================= */}

            <div
                className="
                    mb-4
                    flex
                    flex-col
                    items-start
                    justify-between
                    gap-1
                    border
                    border-gray-100
                    bg-[#2d0e93]
                    px-3
                    py-3
                    text-xs
                    text-white
                    sm:flex-row
                    sm:items-center
                    sm:gap-2
                    sm:px-4
                    sm:text-sm
                "
            >
                <span>
                    Stats follow your login location timezone (
                    <span className="font-medium text-white">
                        {dashboardTimeZone}
                    </span>
                    )
                </span>

                <span
                    className="
                        font-medium
                        tabular-nums
                        text-white
                    "
                >
                    {liveDateTime}
                </span>
            </div>

            {/* =================================================
                MAIN STATISTICS

                MOBILE = 2 COLUMNS
                SMALL   = 2 COLUMNS
                LARGE   = 4 COLUMNS
            ================================================= */}

            <div
                className="
                    grid
                    grid-cols-2
                    gap-3
                    sm:grid-cols-2
                    sm:gap-4
                    lg:grid-cols-4
                "
            >
                {loading && !dashboard ? (
                    Array.from({ length: 8 }).map(
                        (_, i) => (
                            <DashboardCardSkeleton
                                key={`stat-skel-${i}`}
                            />
                        )
                    )
                ) : (
                    stats.map((stat) => (
                        <DashboardCard
                            key={stat.title}
                            title={stat.title}
                            value={stat.value}
                            icon={stat.icon}
                            description={stat.description}
                            gradient={stat.gradient}
                        />
                    ))
                )}
            </div>

            {/* =================================================
                ORDER STATUS

                MOBILE = 2 COLUMNS
                SMALL  = 3 COLUMNS
                MEDIUM = 4 COLUMNS
                LARGE  = 7 COLUMNS
            ================================================= */}

            <div className="mt-4 sm:mt-5">

                <div
                    className="
                        grid
                        grid-cols-2
                        gap-2
                        sm:grid-cols-3
                        sm:gap-3
                        md:grid-cols-4
                        lg:grid-cols-7
                    "
                >
                    {loading && !dashboard
                        ? Array.from({
                              length: 7,
                          }).map((_, i) => (
                              <DashboardCardSkeleton
                                  key={`order-skel-${i}`}
                                  compact
                              />
                          ))
                        : orderStatuses.map(
                              (status) => (
                                  <DashboardCard
                                      key={status.title}
                                      title={status.title}
                                      value={status.value}
                                      icon={status.icon}
                                      description={
                                          status.description
                                      }
                                      gradient={
                                          status.gradient
                                      }
                                      compact
                                  />
                              )
                          )}
                </div>
            </div>

            {/* =================================================
                CHARTS
            ================================================= */}

            <div
                className="
                    mt-5
                    grid
                    grid-cols-1
                    gap-4
                    sm:mt-6
                    sm:gap-6
                    xl:grid-cols-2
                "
            >
                {loading && !dashboard ? (
                    <>
                        <ChartSkeleton />
                        <ChartSkeleton />
                        <ChartSkeleton tall />
                    </>
                ) : (
                    <>
                        {/* =====================================
                            MONTHLY SALES
                        ===================================== */}

                        <div
                            className="
                                border
                                border-gray-100
                                bg-white
                                p-4
                                shadow-sm
                                sm:p-5
                            "
                        >
                            <div
                                className="
                                    mb-4
                                    flex
                                    items-center
                                    justify-between
                                    gap-3
                                    sm:mb-5
                                "
                            >
                                <div className="min-w-0">
                                    <h3
                                        className="
                                            truncate
                                            text-base
                                            font-bold
                                            text-gray-800
                                            sm:text-lg
                                        "
                                    >
                                        Monthly Sales Overview
                                    </h3>

                                    <p
                                        className="
                                            mt-1
                                            text-xs
                                            text-gray-500
                                            sm:text-sm
                                        "
                                    >
                                        Sales performance throughout{" "}
                                        {currentYear}
                                    </p>
                                </div>

                                <div
                                    className="
                                        shrink-0
                                        rounded-lg
                                        bg-emerald-50
                                        px-2.5
                                        py-2
                                        sm:px-3
                                    "
                                >
                                    <FaChartLine
                                        className="
                                            text-base
                                            text-emerald-600
                                            sm:text-lg
                                        "
                                    />
                                </div>
                            </div>

                            <div className="h-[280px] w-full sm:h-[320px]">
                                <ResponsiveContainer
                                    width="100%"
                                    height="100%"
                                >
                                    <AreaChart
                                        data={monthlySales}
                                        margin={{
                                            top: 10,
                                            right: 10,
                                            left: 0,
                                            bottom: 0,
                                        }}
                                    >
                                        <defs>
                                            <linearGradient
                                                id="monthlySalesGradient"
                                                x1="0"
                                                y1="0"
                                                x2="0"
                                                y2="1"
                                            >
                                                <stop
                                                    offset="0%"
                                                    stopColor="#10b981"
                                                    stopOpacity={0.5}
                                                />

                                                <stop
                                                    offset="100%"
                                                    stopColor="#10b981"
                                                    stopOpacity={0.03}
                                                />
                                            </linearGradient>
                                        </defs>

                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            vertical={false}
                                            stroke="#e5e7eb"
                                        />

                                        <XAxis
                                            dataKey="month"
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{
                                                fill: "#6b7280",
                                                fontSize: 11,
                                            }}
                                        />

                                        <YAxis
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{
                                                fill: "#6b7280",
                                                fontSize: 11,
                                            }}
                                            tickFormatter={
                                                formatChartAxis
                                            }
                                        />

                                        <Tooltip
                                            formatter={(value) => [
                                                formatCurrency(value),
                                                "Sales",
                                            ]}
                                            contentStyle={{
                                                borderRadius: "8px",
                                                border:
                                                    "1px solid #e5e7eb",
                                                boxShadow:
                                                    "0 10px 25px rgba(0,0,0,0.08)",
                                            }}
                                        />

                                        <Area
                                            type="monotone"
                                            dataKey="sales"
                                            stroke="#10b981"
                                            strokeWidth={3}
                                            fill="url(#monthlySalesGradient)"
                                            activeDot={{
                                                r: 6,
                                                strokeWidth: 3,
                                            }}
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* =====================================
                            WEEKLY SALES
                        ===================================== */}

                        <div
                            className="
                                border
                                border-gray-100
                                bg-white
                                p-4
                                shadow-sm
                                sm:p-5
                            "
                        >
                            <div
                                className="
                                    mb-4
                                    flex
                                    items-center
                                    justify-between
                                    gap-3
                                    sm:mb-5
                                "
                            >
                                <div className="min-w-0">
                                    <h3
                                        className="
                                            truncate
                                            text-base
                                            font-bold
                                            text-gray-800
                                            sm:text-lg
                                        "
                                    >
                                        Weekly Sales
                                    </h3>

                                    <p
                                        className="
                                            mt-1
                                            text-xs
                                            text-gray-500
                                            sm:text-sm
                                        "
                                    >
                                        Weekly sales for{" "}
                                        {currentMonthName}
                                    </p>
                                </div>

                                <div
                                    className="
                                        shrink-0
                                        rounded-lg
                                        bg-purple-50
                                        px-2.5
                                        py-2
                                        sm:px-3
                                    "
                                >
                                    <FaCalendarAlt
                                        className="
                                            text-base
                                            text-purple-600
                                            sm:text-lg
                                        "
                                    />
                                </div>
                            </div>

                            <div className="h-[280px] w-full sm:h-[320px]">
                                <ResponsiveContainer
                                    width="100%"
                                    height="100%"
                                >
                                    <BarChart
                                        data={weeklySales}
                                        margin={{
                                            top: 10,
                                            right: 10,
                                            left: 0,
                                            bottom: 0,
                                        }}
                                    >
                                        <defs>
                                            <linearGradient
                                                id="weeklySalesGradient"
                                                x1="0"
                                                y1="0"
                                                x2="0"
                                                y2="1"
                                            >
                                                <stop
                                                    offset="0%"
                                                    stopColor="#8b5cf6"
                                                    stopOpacity={1}
                                                />

                                                <stop
                                                    offset="100%"
                                                    stopColor="#ec4899"
                                                    stopOpacity={0.7}
                                                />
                                            </linearGradient>
                                        </defs>

                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            vertical={false}
                                            stroke="#e5e7eb"
                                        />

                                        <XAxis
                                            dataKey="week"
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{
                                                fill: "#6b7280",
                                                fontSize: 11,
                                            }}
                                        />

                                        <YAxis
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{
                                                fill: "#6b7280",
                                                fontSize: 11,
                                            }}
                                            tickFormatter={
                                                formatChartAxis
                                            }
                                        />

                                        <Tooltip
                                            formatter={(value) => [
                                                formatCurrency(value),
                                                "Sales",
                                            ]}
                                            contentStyle={{
                                                borderRadius: "8px",
                                                border:
                                                    "1px solid #e5e7eb",
                                                boxShadow:
                                                    "0 10px 25px rgba(0,0,0,0.08)",
                                            }}
                                        />

                                        <Bar
                                            dataKey="sales"
                                            fill="url(#weeklySalesGradient)"
                                            radius={[
                                                6,
                                                6,
                                                0,
                                                0,
                                            ]}
                                            barSize={50}
                                        />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* =====================================
                            DAILY SALES
                        ===================================== */}

                        <div
                            className="
                                border
                                border-gray-100
                                bg-white
                                p-4
                                shadow-sm
                                sm:p-5
                                xl:col-span-2
                            "
                        >
                            <div
                                className="
                                    mb-4
                                    flex
                                    items-center
                                    justify-between
                                    gap-3
                                    sm:mb-5
                                "
                            >
                                <div className="min-w-0">
                                    <h3
                                        className="
                                            truncate
                                            text-base
                                            font-bold
                                            text-gray-800
                                            sm:text-lg
                                        "
                                    >
                                        Daily Sales
                                    </h3>

                                    <p
                                        className="
                                            mt-1
                                            text-xs
                                            text-gray-500
                                            sm:text-sm
                                        "
                                    >
                                        Daily sales for{" "}
                                        {currentMonthName}{" "}
                                        {currentYear} —{" "}
                                        {daysInCurrentMonth} days
                                    </p>
                                </div>

                                <div
                                    className="
                                        shrink-0
                                        rounded-lg
                                        bg-blue-50
                                        px-2.5
                                        py-2
                                        sm:px-3
                                    "
                                >
                                    <FaShoppingCart
                                        className="
                                            text-base
                                            text-blue-600
                                            sm:text-lg
                                        "
                                    />
                                </div>
                            </div>

                            <div className="h-[300px] w-full sm:h-[340px]">
                                <ResponsiveContainer
                                    width="100%"
                                    height="100%"
                                >
                                    <AreaChart
                                        data={dailySales}
                                        margin={{
                                            top: 10,
                                            right: 10,
                                            left: 0,
                                            bottom: 0,
                                        }}
                                    >
                                        <defs>
                                            <linearGradient
                                                id="dailySalesGradient"
                                                x1="0"
                                                y1="0"
                                                x2="0"
                                                y2="1"
                                            >
                                                <stop
                                                    offset="0%"
                                                    stopColor="#3b82f6"
                                                    stopOpacity={0.5}
                                                />

                                                <stop
                                                    offset="50%"
                                                    stopColor="#06b6d4"
                                                    stopOpacity={0.25}
                                                />

                                                <stop
                                                    offset="100%"
                                                    stopColor="#8b5cf6"
                                                    stopOpacity={0.03}
                                                />
                                            </linearGradient>
                                        </defs>

                                        <CartesianGrid
                                            strokeDasharray="3 3"
                                            vertical={false}
                                            stroke="#e5e7eb"
                                        />

                                        <XAxis
                                            dataKey="day"
                                            axisLine={false}
                                            tickLine={false}
                                            interval="preserveStartEnd"
                                            tick={{
                                                fill: "#6b7280",
                                                fontSize: 10,
                                            }}
                                        />

                                        <YAxis
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{
                                                fill: "#6b7280",
                                                fontSize: 11,
                                            }}
                                            tickFormatter={
                                                formatChartAxis
                                            }
                                        />

                                        <Tooltip
                                            labelFormatter={(label) =>
                                                `Day ${label}`
                                            }
                                            formatter={(value) => [
                                                formatCurrency(value),
                                                "Sales",
                                            ]}
                                            contentStyle={{
                                                borderRadius: "8px",
                                                border:
                                                    "1px solid #e5e7eb",
                                                boxShadow:
                                                    "0 10px 25px rgba(0,0,0,0.08)",
                                            }}
                                        />

                                        <Area
                                            type="monotone"
                                            dataKey="sales"
                                            stroke="#3b82f6"
                                            strokeWidth={3}
                                            fill="url(#dailySalesGradient)"
                                            activeDot={{
                                                r: 6,
                                                strokeWidth: 3,
                                            }}
                                        />
                                    </AreaChart>
                                </ResponsiveContainer>
                            </div>
                        </div>
                    </>
                )}
            </div>
        </div>
    );
};

export default DashboardPage;

