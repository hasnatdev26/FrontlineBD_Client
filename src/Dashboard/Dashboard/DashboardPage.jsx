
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

const ORDER_STATUS_CONFIG = [
    {
        key: "pending",
        title: "Pending Orders",
        icon: FaClock,
        description: "Waiting for confirmation",
        gradient: "from-orange-600 to-yellow-400",
    },
    {
        key: "confirmed",
        title: "Confirmed Orders",
        icon: FaCheckCircle,
        description: "Confirmed customer orders",
        gradient: "from-indigo-600 to-blue-500",
    },
    {
        key: "processing",
        title: "Processing ",
        icon: FaSpinner,
        description: "Currently processing",
        gradient: "from-purple-700 to-fuchsia-500",
    },
    {
        key: "shipped",
        title: "Shipped Orders",
        icon: FaTruck,
        description: "Orders on the way",
        gradient: "from-blue-700 to-blue-400",
    },
    {
        key: "delivered",
        title: "Delivered Orders",
        icon: FaBox,
        description: "Successfully delivered",
        gradient: "from-green-700 to-lime-500",
    },
    {
        key: "completed",
        title: "Completed Orders",
        icon: FaClipboardCheck,
        description: "Successfully completed",
        gradient: "from-teal-600 to-emerald-400",
    },
    {
        key: "cancelled",
        title: "Cancelled Orders",
        icon: FaTimesCircle,
        description: "Cancelled orders",
        gradient: "from-rose-600 to-pink-500",
    },
];

const DashboardCard = ({
    title,
    value,
    icon: Icon,
    description,
    gradient,
}) => {
    return (
        <div
            className={`
                group
                relative
                overflow-hidden
                bg-gradient-to-r
                ${gradient}
                p-5
                text-white
                shadow-sm
                transition-all
                duration-300
                hover:-translate-y-1
                hover:shadow-xl
            `}
        >
            <div
                className="
                    absolute
                    -right-8
                    -top-8
                    h-24
                    w-24
                    bg-white/10
                    transition-transform
                    duration-500
                    group-hover:scale-125
                "
            />

            <div
                className="
                    absolute
                    -bottom-12
                    -right-4
                    h-28
                    w-28
                    bg-white/5
                "
            />

            <div className="relative z-10 flex items-start justify-between gap-4">
                <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">
                        {title}
                    </p>

                    <h2 className="mt-2 text-2xl font-bold tracking-tight sm:text-3xl">
                        {value}
                    </h2>

                    <p className="mt-2 text-xs font-medium text-white/90">
                        {description}
                    </p>
                </div>

                <div
                    className="
                        flex
                        h-12
                        w-12
                        shrink-0
                        items-center
                        justify-center
                        bg-white/20
                        backdrop-blur-sm
                        transition-all
                        duration-300
                        group-hover:scale-105
                        group-hover:bg-white/25
                    "
                >
                    <Icon className="text-xl text-white" />
                </div>
            </div>
        </div>
    );
};

const DashboardCardSkeleton = () => (
    <div className="relative overflow-hidden bg-gray-200 p-5 shadow-sm animate-pulse">
        <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1 space-y-3">
                <div className="h-4 w-24 bg-gray-300" />
                <div className="h-8 w-20 bg-gray-300" />
                <div className="h-3 w-32 bg-gray-300" />
            </div>

            <div className="h-12 w-12 shrink-0 bg-gray-300" />
        </div>
    </div>
);

const ChartSkeleton = ({ tall = false }) => (
    <div
        className={`border border-gray-100 bg-white p-5 shadow-sm ${
            tall ? "xl:col-span-2" : ""
        }`}
    >
        <div className="mb-5 flex items-center justify-between">
            <div className="space-y-2">
                <div className="h-5 w-48 bg-gray-200 animate-pulse" />
                <div className="h-4 w-64 bg-gray-100 animate-pulse" />
            </div>

            <div className="h-10 w-10 bg-gray-200 animate-pulse" />
        </div>

        <div
            className={`w-full bg-gray-100 animate-pulse ${
                tall ? "h-[340px]" : "h-[320px]"
            }`}
        />
    </div>
);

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

    const fetchDashboard = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await axios.get(
                "http://localhost:5000/admin/dashboard",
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

    useEffect(() => {
        fetchDashboard();
    }, [fetchDashboard]);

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
    }, [dashboard, formatCurrency, formatNumber]);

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
    }, [dashboard, formatNumber]);

    const monthlySales = dashboard?.monthlySales ?? [];
    const weeklySales = dashboard?.weeklySales ?? [];
    const dailySales = dashboard?.dailySales ?? [];

    const meta = dashboard?.meta;

    const now = new Date();

    const currentYear =
        meta?.currentYear ?? now.getFullYear();

    const currentMonthName =
        meta?.currentMonthName ??
        now.toLocaleString("en-US", {
            month: "long",
        });

    const daysInCurrentMonth =
        meta?.daysInCurrentMonth ??
        new Date(
            now.getFullYear(),
            now.getMonth() + 1,
            0
        ).getDate();

    const dashboardTimeZone =
        meta?.timeZone ?? timeZone;

    if (error && !dashboard) {
        return (
            <div className="flex min-h-[320px] flex-col items-center justify-center border border-red-100 bg-red-50 p-8 text-center">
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

    return (
        <div className="min-h-screen w-full bg-white">
            {/* Timezone / Date */}
            <div className="mb-4 flex flex-wrap items-center justify-between gap-2 border border-gray-100 bg-gray-50 px-4 py-3 text-sm text-gray-600">
                <span>
                    Stats follow your login location timezone (
                    <span className="font-medium text-gray-800">
                        {dashboardTimeZone}
                    </span>
                    )
                </span>

                <span className="font-medium tabular-nums text-gray-800">
                    {liveDateTime}
                </span>
            </div>

            {/* Main Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {loading && !dashboard
                    ? Array.from({ length: 8 }).map((_, i) => (
                          <DashboardCardSkeleton
                              key={`stat-skel-${i}`}
                          />
                      ))
                    : stats.map((stat) => (
                          <DashboardCard
                              key={stat.title}
                              title={stat.title}
                              value={stat.value}
                              icon={stat.icon}
                              description={stat.description}
                              gradient={stat.gradient}
                          />
                      ))}
            </div>

            {/* Order Status */}
            <div className="mt-6">
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7">
                    {loading && !dashboard
                        ? Array.from({ length: 7 }).map((_, i) => (
                              <DashboardCardSkeleton
                                  key={`order-skel-${i}`}
                              />
                          ))
                        : orderStatuses.map((status) => (
                              <DashboardCard
                                  key={status.title}
                                  title={status.title}
                                  value={status.value}
                                  icon={status.icon}
                                  description={status.description}
                                  gradient={status.gradient}
                              />
                          ))}
                </div>
            </div>

            {/* Charts */}
            <div className="mt-6 grid grid-cols-1 gap-6 xl:grid-cols-2">
                {loading && !dashboard ? (
                    <>
                        <ChartSkeleton />
                        <ChartSkeleton />
                        <ChartSkeleton tall />
                    </>
                ) : (
                    <>
                        {/* Monthly Sales */}
                        <div className="border border-gray-100 bg-white p-5 shadow-sm">
                            <div className="mb-5 flex items-center justify-between">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800">
                                        Monthly Sales Overview
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-500">
                                        Sales performance throughout{" "}
                                        {currentYear}
                                    </p>
                                </div>

                                <div className="bg-emerald-50 px-3 py-2">
                                    <FaChartLine className="text-lg text-emerald-600" />
                                </div>
                            </div>

                            <div className="h-[320px] w-full">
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
                                                fontSize: 12,
                                            }}
                                        />

                                        <YAxis
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{
                                                fill: "#6b7280",
                                                fontSize: 12,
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
                                                borderRadius: "0px",
                                                border: "1px solid #e5e7eb",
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

                        {/* Weekly Sales */}
                        <div className="border border-gray-100 bg-white p-5 shadow-sm">
                            <div className="mb-5 flex items-center justify-between">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800">
                                        Weekly Sales
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-500">
                                        Weekly sales for{" "}
                                        {currentMonthName}
                                    </p>
                                </div>

                                <div className="bg-purple-50 px-3 py-2">
                                    <FaCalendarAlt className="text-lg text-purple-600" />
                                </div>
                            </div>

                            <div className="h-[320px] w-full">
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
                                                fontSize: 12,
                                            }}
                                        />

                                        <YAxis
                                            axisLine={false}
                                            tickLine={false}
                                            tick={{
                                                fill: "#6b7280",
                                                fontSize: 12,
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
                                                borderRadius: "0px",
                                                border: "1px solid #e5e7eb",
                                                boxShadow:
                                                    "0 10px 25px rgba(0,0,0,0.08)",
                                            }}
                                        />

                                        <Bar
                                            dataKey="sales"
                                            fill="url(#weeklySalesGradient)"
                                            radius={[0, 0, 0, 0]}
                                            barSize={50}
                                        />
                                    </BarChart>
                                </ResponsiveContainer>
                            </div>
                        </div>

                        {/* Daily Sales */}
                        <div className="border border-gray-100 bg-white p-5 shadow-sm xl:col-span-2">
                            <div className="mb-5 flex items-center justify-between">
                                <div>
                                    <h3 className="text-lg font-bold text-gray-800">
                                        Daily Sales
                                    </h3>

                                    <p className="mt-1 text-sm text-gray-500">
                                        Daily sales for{" "}
                                        {currentMonthName}{" "}
                                        {currentYear} —{" "}
                                        {daysInCurrentMonth} days
                                    </p>
                                </div>

                                <div className="bg-blue-50 px-3 py-2">
                                    <FaShoppingCart className="text-lg text-blue-600" />
                                </div>
                            </div>

                            <div className="h-[340px] w-full">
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
                                            interval={
                                                daysInCurrentMonth > 20
                                                    ? 1
                                                    : 0
                                            }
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
                                                fontSize: 12,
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
                                                borderRadius: "0px",
                                                border: "1px solid #e5e7eb",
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
