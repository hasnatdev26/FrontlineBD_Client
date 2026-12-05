import { useEffect, useState } from "react";
import Table from "./Table";
import Card from "./Card";

const PurchaseHistory = () => {
    const [orders, setOrders] = useState([]);
    const [loading, setLoading] = useState(true);
    const [activeTab, setActiveTab] = useState("All");
    const [error, setError] = useState("");

    /* =========================================
       FETCH PURCHASE HISTORY
    ========================================= */

    useEffect(() => {
        const fetchOrders = async () => {
            try {
                setLoading(true);
                setError("");

                const token =
                    localStorage.getItem("token") ||
                    localStorage.getItem("access-token") ||
                    localStorage.getItem("jwt-token");

                const headers = {
                    "Content-Type": "application/json",
                };

                if (token) {
                    headers["Authorization"] = `Bearer ${token}`;
                }

                const response = await fetch(
                    "https://koly-server-umber.vercel.app/customer-only",
                    {
                        method: "GET",
                        credentials: "include",
                        headers,
                    }
                );

                const data = await response.json();

                if (!response.ok || !data.success) {
                    throw new Error(
                        data.message ||
                            "Failed to load orders"
                    );
                }

                setOrders(
                    Array.isArray(data.orders)
                        ? data.orders
                        : []
                );
            } catch (error) {
                console.error(
                    "Purchase history error:",
                    error
                );

                setError(
                    error.message ||
                        "Failed to load purchase history"
                );
            } finally {
                setLoading(false);
            }
        };

        fetchOrders();
    }, []);

    /* =========================================
       STATUS COUNT
    ========================================= */

    const getStatusCount = (status) => {
        return orders.filter(
            (order) =>
                String(
                    order?.orderStatus || ""
                ).toLowerCase() ===
                status.toLowerCase()
        ).length;
    };

    /* =========================================
       FILTER ORDERS
    ========================================= */

    const filteredOrders =
        activeTab === "All"
            ? orders
            : orders.filter(
                  (order) =>
                      String(
                          order?.orderStatus || ""
                      ).toLowerCase() ===
                      activeTab.toLowerCase()
              );

    /* =========================================
       TABS
    ========================================= */

    const tabs = [
        {
            label: "All Orders",
            value: "All",
            count: orders.length,
        },
        {
            label: "Pending",
            value: "Pending",
            count: getStatusCount("Pending"),
        },
        {
            label: "Confirmed",
            value: "Confirmed",
            count: getStatusCount("Confirmed"),
        },
        {
            label: "Processing",
            value: "Processing",
            count: getStatusCount("Processing"),
        },
        {
            label: "Shipped",
            value: "Shipped",
            count: getStatusCount("Shipped"),
        },
        {
            label: "Delivered",
            value: "Delivered",
            count: getStatusCount("Delivered"),
        },
        {
            label: "Completed",
            value: "Completed",
            count: getStatusCount("Completed"),
        },
        {
            label: "Cancelled",
            value: "Cancelled",
            count: getStatusCount("Cancelled"),
        },
    ];

    /* =========================================
       SKELETON ROW
    ========================================= */

    const SkeletonRow = ({ index }) => {
        return (
            <div
                className="skeleton-order-row"
                key={index}
            >

                {/* ORDER */}

                <div className="skeleton-order-content">
                    <div className="skeleton skeleton-order-id" />
                </div>

                {/* DATE */}

                <div className="skeleton-date-content">
                    <div className="skeleton skeleton-date" />
                    <div className="skeleton skeleton-time" />
                </div>

                {/* PRODUCTS */}

                <div className="skeleton-products">

                    <div className="skeleton-product">
                        <div className="skeleton skeleton-product-image" />
                        <div className="skeleton skeleton-quantity" />
                    </div>

                    <div className="skeleton-product">
                        <div className="skeleton skeleton-product-image" />
                        <div className="skeleton skeleton-quantity" />
                    </div>

                    <div className="skeleton-product">
                        <div className="skeleton skeleton-product-image" />
                        <div className="skeleton skeleton-quantity" />
                    </div>

                </div>

                {/* TOTAL */}

                <div className="skeleton-total-content">
                    <div className="skeleton skeleton-total" />
                </div>

                {/* STATUS */}

                <div className="skeleton-status-content">
                    <div className="skeleton skeleton-status" />
                </div>

            </div>
        );
    };

    /* =========================================
       DESKTOP SKELETON
    ========================================= */

    const PurchaseHistorySkeleton = () => {
        return (
            <div className="skeleton-card">

                {/* HEADER */}

                <div className="skeleton-table-header">

                    <div className="skeleton skeleton-header-order" />

                    <div className="skeleton skeleton-header-date" />

                    <div className="skeleton skeleton-header-products" />

                    <div className="skeleton skeleton-header-total" />

                    <div className="skeleton skeleton-header-status" />

                </div>

                {/* ROWS */}

                <div className="skeleton-body">

                    {Array.from(
                        { length: 5 },
                        (_, index) => (
                            <SkeletonRow
                                index={index}
                                key={index}
                            />
                        )
                    )}

                </div>

                {/* FOOTER */}

                <div className="skeleton-footer">

                    <div className="skeleton skeleton-showing" />

                    <div className="skeleton-pagination">

                        <div className="skeleton skeleton-page" />

                        <div className="skeleton skeleton-page active-page" />

                        <div className="skeleton skeleton-page" />

                        <div className="skeleton skeleton-page" />

                    </div>

                </div>

            </div>
        );
    };

    /* =========================================
       MOBILE CARD SKELETON
    ========================================= */

    const MobileSkeletonCard = ({ index }) => {
        return (
            <div
                className="mobile-skeleton-card"
                key={index}
            >
                {/* HEADER */}
                <div className="mobile-skeleton-header">
                    <div className="mobile-skeleton-header-info">
                        <div className="skeleton skeleton-mobile-label" />
                        <div className="skeleton skeleton-mobile-id" />
                    </div>
                    <div className="skeleton skeleton-mobile-status" />
                </div>

                {/* DATE */}
                <div className="mobile-skeleton-date">
                    <div className="skeleton skeleton-mobile-date-label" />
                    <div className="skeleton skeleton-mobile-date-val" />
                </div>

                {/* PRODUCTS */}
                <div className="mobile-skeleton-products-section">
                    <div className="skeleton skeleton-mobile-section-title" />
                    <div className="mobile-skeleton-products-list">
                        <div className="mobile-skeleton-product">
                            <div className="skeleton skeleton-mobile-product-img" />
                            <div className="mobile-skeleton-product-info">
                                <div className="skeleton skeleton-mobile-product-title" />
                                <div className="skeleton skeleton-mobile-product-qty" />
                            </div>
                        </div>
                        <div className="mobile-skeleton-product">
                            <div className="skeleton skeleton-mobile-product-img" />
                            <div className="mobile-skeleton-product-info">
                                <div className="skeleton skeleton-mobile-product-title-short" />
                                <div className="skeleton skeleton-mobile-product-qty" />
                            </div>
                        </div>
                    </div>
                </div>

                {/* FOOTER */}
                <div className="mobile-skeleton-footer">
                    <div className="mobile-skeleton-total">
                        <div className="skeleton skeleton-mobile-total-label" />
                        <div className="skeleton skeleton-mobile-total-val" />
                    </div>
                    <div className="skeleton skeleton-mobile-btn" />
                </div>
            </div>
        );
    };

    const MobilePurchaseHistorySkeleton = () => {
        return (
            <div className="mobile-skeleton-wrapper">
                {Array.from(
                    { length: 3 },
                    (_, index) => (
                        <MobileSkeletonCard
                            index={index}
                            key={index}
                        />
                    )
                )}
            </div>
        );
    };

    return (
        <div className="purchase-history-page">

            <div className="purchase-history-container">

                {/* =====================================
                    HEADER
                ===================================== */}

                <div className="purchase-header">

                    <h1>
                        Purchase History
                    </h1>

                    <p>
                        Here are your past orders.
                        You can view details, track
                        status and reorder.
                    </p>

                </div>

                {/* =====================================
                    STATUS TABS
                ===================================== */}

                <div className="order-tabs">

                    {tabs.map((tab) => (
                        <button
                            key={tab.value}
                            type="button"
                            className={
                                activeTab ===
                                tab.value
                                    ? "order-tab active"
                                    : "order-tab"
                            }
                            onClick={() =>
                                setActiveTab(
                                    tab.value
                                )
                            }
                        >
                            {tab.label} ({tab.count})
                        </button>
                    ))}

                </div>

                {/* =====================================
                    LOADING
                ===================================== */}

                {loading && (
                    <>
                        <div className="desktop-skeleton-container">
                            <PurchaseHistorySkeleton />
                        </div>
                        <div className="mobile-skeleton-container">
                            <MobilePurchaseHistorySkeleton />
                        </div>
                    </>
                )}

                {/* =====================================
                    ERROR
                ===================================== */}

                {!loading && error && (
                    <div className="error-box">

                        <strong>
                            Unable to load orders
                        </strong>

                        <span>
                            {error}
                        </span>

                    </div>
                )}

                {/* =====================================
                    DESKTOP TABLE
                ===================================== */}

                {!loading && !error && (
                    <>
                        <div className="desktop-table">
                            <Table
                                orders={
                                    filteredOrders
                                }
                            />
                        </div>

                        {/* =================================
                            MOBILE CARD
                        ================================= */}

                        <div className="mobile-cards">
                            <Card
                                orders={
                                    filteredOrders
                                }
                            />
                        </div>
                    </>
                )}

            </div>

            <style>{`

                /* =========================================
                   GLOBAL
                ========================================= */

                * {
                    box-sizing: border-box;
                }

                /* =========================================
                   PAGE
                ========================================= */

                .purchase-history-page {
                    width: 100%;
                    min-height: 100vh;

                    background: #f7f8f9;

                    font-family:
                        Inter,
                        Arial,
                        Helvetica,
                        sans-serif;
                }

                .purchase-history-container {
                    width: 100%;
                    /* Match the homepage's max-w-7xl content width while
                       keeping the page's 16px horizontal gutters. */
                    max-width: 1312px;

                    margin: 0 auto;

                    padding:
                        28px
                        16px
                        40px;
                }

                /* =========================================
                   HEADER
                ========================================= */

                .purchase-header {
                    margin-bottom: 18px;
                }

                .purchase-header h1 {
                    margin: 0;

                    color: #101828;

                    font-size: 28px;
                    line-height: 1.2;
                    font-weight: 700;

                    letter-spacing: -0.5px;
                }

                .purchase-header p {
                    margin: 6px 0 0;

                    color: #667085;

                    font-size: 13px;
                    line-height: 1.5;
                }

                /* =========================================
                   TABS
                ========================================= */

                .order-tabs {
                    width: 100%;

                    display: flex;
                    align-items: center;

                    gap: 7px;

                    margin-bottom: 12px;

                    overflow-x: auto;
                    overflow-y: hidden;

                    scrollbar-width: none;

                    -webkit-overflow-scrolling:
                        touch;
                }

                .order-tabs::-webkit-scrollbar {
                    display: none;
                }

                .order-tab {
                    flex: 0 0 auto;

                    height: 34px;

                    padding:
                        0
                        17px;

                    border:
                        1px
                        solid
                        #e2e8ee;

                    background: #f8fafb;

                    color: #344054;

                    font-size: 11px;
                    font-weight: 500;

                    white-space: nowrap;

                    cursor: pointer;

                    transition:
                        background 0.2s ease,
                        border-color 0.2s ease,
                        color 0.2s ease;
                }

                .order-tab:hover {
                    border-color: #2563EB;
                    color: #2563EB;
                }

                .order-tab.active {
                    background: #2563EB;
                    border-color: #2563EB;
                    color: #ffffff;
                }

                /* =========================================
                   DESKTOP / MOBILE
                ========================================= */

                .desktop-table {
                    display: block;
                }

                .mobile-cards {
                    display: none;
                }

                .desktop-skeleton-container {
                    display: block;
                }

                .mobile-skeleton-container {
                    display: none;
                }

                /* =========================================
                   MOBILE SKELETON CARD
                ========================================= */

                .mobile-skeleton-wrapper {
                    display: flex;
                    flex-direction: column;
                    gap: 12px;
                    width: 100%;
                }

                .mobile-skeleton-card {
                    width: 100%;
                    background: #ffffff;
                    border: 1px solid #e1e5e9;
                    padding: 14px;
                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                }

                .mobile-skeleton-header {
                    display: flex;
                    align-items: flex-start;
                    justify-content: space-between;
                    gap: 10px;
                    padding-bottom: 11px;
                    border-bottom: 1px solid #edf0f2;
                }

                .mobile-skeleton-header-info {
                    display: flex;
                    flex-direction: column;
                    gap: 6px;
                }

                .skeleton-mobile-label {
                    width: 42px;
                    height: 9px;
                    border-radius: 0;
                }

                .skeleton-mobile-id {
                    width: 85px;
                    height: 14px;
                    border-radius: 0;
                }

                .skeleton-mobile-status {
                    width: 70px;
                    height: 24px;
                    border-radius: 0;
                }

                .mobile-skeleton-date {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 10px;
                    padding: 4px 0 8px 0;
                }

                .skeleton-mobile-date-label {
                    width: 60px;
                    height: 10px;
                    border-radius: 0;
                }

                .skeleton-mobile-date-val {
                    width: 110px;
                    height: 10px;
                    border-radius: 0;
                }

                .mobile-skeleton-products-section {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                    padding-top: 2px;
                }

                .skeleton-mobile-section-title {
                    width: 70px;
                    height: 10px;
                    border-radius: 0;
                }

                .mobile-skeleton-products-list {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }

                .mobile-skeleton-product {
                    display: flex;
                    align-items: center;
                    gap: 9px;
                }

                .skeleton-mobile-product-img {
                    width: 42px;
                    height: 42px;
                    border-radius: 0;
                    flex-shrink: 0;
                }

                .mobile-skeleton-product-info {
                    display: flex;
                    flex-direction: column;
                    gap: 6px;
                    flex: 1;
                }

                .skeleton-mobile-product-title {
                    width: 140px;
                    max-width: 80%;
                    height: 11px;
                    border-radius: 0;
                }

                .skeleton-mobile-product-title-short {
                    width: 90px;
                    max-width: 60%;
                    height: 11px;
                    border-radius: 0;
                }

                .skeleton-mobile-product-qty {
                    width: 35px;
                    height: 9px;
                    border-radius: 0;
                }

                .mobile-skeleton-footer {
                    margin-top: 4px;
                    padding-top: 11px;
                    border-top: 1px solid #edf0f2;
                    display: flex;
                    align-items: center;
                    justify-content: space-between;
                    gap: 10px;
                }

                .mobile-skeleton-total {
                    display: flex;
                    flex-direction: column;
                    gap: 5px;
                }

                .skeleton-mobile-total-label {
                    width: 55px;
                    height: 9px;
                    border-radius: 0;
                }

                .skeleton-mobile-total-val {
                    width: 75px;
                    height: 15px;
                    border-radius: 0;
                }

                .skeleton-mobile-btn {
                    width: 92px;
                    height: 32px;
                    border-radius: 0;
                }

                /* =========================================
                   SKELETON
                ========================================= */

                .skeleton-card {
                    width: 100%;

                    background: #ffffff;

                    border:
                        1px
                        solid
                        #e1e5e9;

                    overflow: hidden;
                }

                .skeleton {
                    position: relative;

                    overflow: hidden;

                    background: #eaecf0;
                }

                .skeleton::after {
                    content: "";

                    position: absolute;

                    top: 0;
                    left: -100%;

                    width: 100%;
                    height: 100%;

                    background:
                        linear-gradient(
                            90deg,
                            transparent,
                            rgba(
                                255,
                                255,
                                255,
                                0.65
                            ),
                            transparent
                        );

                    animation:
                        skeleton-shimmer
                        1.4s
                        infinite;
                }

                @keyframes skeleton-shimmer {

                    100% {
                        left: 100%;
                    }

                }

                /* =========================================
                   SKELETON HEADER
                ========================================= */

                .skeleton-table-header {
                    min-height: 46px;

                    padding:
                        0
                        10px;

                    background: #f7f8fa;

                    display: grid;

                    grid-template-columns:
                        1fr
                        1.2fr
                        2.2fr
                        0.9fr
                        1fr;

                    gap: 12px;

                    align-items: center;
                }

                .skeleton-header-order {
                    width: 55px;
                    height: 9px;
                }

                .skeleton-header-date {
                    width: 42px;
                    height: 9px;
                }

                .skeleton-header-products {
                    width: 58px;
                    height: 9px;
                }

                .skeleton-header-total {
                    width: 32px;
                    height: 9px;
                }

                .skeleton-header-status {
                    width: 38px;
                    height: 9px;
                }

                /* =========================================
                   SKELETON BODY
                ========================================= */

                .skeleton-order-row {
                    min-height: 74px;

                    padding:
                        8px
                        10px;

                    border-top:
                        1px
                        solid
                        #edf0f2;

                    display: grid;

                    grid-template-columns:
                        1fr
                        1.2fr
                        2.2fr
                        0.9fr
                        1fr;

                    gap: 12px;

                    align-items: center;
                }

                .skeleton-order-content {
                    display: flex;
                    align-items: center;
                }

                .skeleton-order-id {
                    width: 70px;
                    height: 11px;
                }

                /* =========================================
                   DATE SKELETON
                ========================================= */

                .skeleton-date-content {
                    display: flex;
                    flex-direction: column;

                    gap: 6px;
                }

                .skeleton-date {
                    width: 75px;
                    height: 10px;
                }

                .skeleton-time {
                    width: 48px;
                    height: 8px;
                }

                /* =========================================
                   PRODUCT SKELETON
                ========================================= */

                .skeleton-products {
                    display: flex;

                    align-items: flex-start;

                    gap: 7px;
                }

                .skeleton-product {
                    display: flex;

                    flex-direction: column;

                    align-items: center;

                    gap: 4px;
                }

                .skeleton-product-image {
                    width: 38px;
                    height: 38px;
                }

                .skeleton-quantity {
                    width: 13px;
                    height: 7px;
                }

                /* =========================================
                   TOTAL
                ========================================= */

                .skeleton-total-content {
                    display: flex;
                    align-items: center;
                }

                .skeleton-total {
                    width: 50px;
                    height: 11px;
                }

                /* =========================================
                   STATUS
                ========================================= */

                .skeleton-status-content {
                    display: flex;
                    align-items: center;
                }

                .skeleton-status {
                    width: 65px;
                    height: 25px;
                }

                /* =========================================
                   SKELETON FOOTER
                ========================================= */

                .skeleton-footer {
                    min-height: 55px;

                    padding:
                        0
                        22px;

                    border-top:
                        1px
                        solid
                        #edf0f2;

                    display: flex;

                    align-items: center;

                    justify-content:
                        space-between;

                    gap: 15px;
                }

                .skeleton-showing {
                    width: 145px;
                    height: 9px;
                }

                .skeleton-pagination {
                    display: flex;

                    align-items: center;

                    gap: 5px;
                }

                .skeleton-page {
                    width: 28px;
                    height: 28px;
                }

                .active-page {
                    background: #dce8d6;
                }

                /* =========================================
                   ERROR
                ========================================= */

                .error-box {
                    width: 100%;

                    padding:
                        18px
                        20px;

                    background: #fff5f5;

                    border:
                        1px
                        solid
                        #ffd4d4;

                    color: #c62828;

                    font-size: 13px;

                    display: flex;

                    flex-direction: column;

                    gap: 5px;
                }

                .error-box strong {
                    font-size: 13px;
                }

                .error-box span {
                    font-size: 12px;
                }

                /* =========================================
                   LARGE TABLET
                ========================================= */

                @media (max-width: 1100px) {

                    .purchase-history-container {
                        padding-left: 18px;
                        padding-right: 18px;
                    }

                    .skeleton-table-header,
                    .skeleton-order-row {
                        grid-template-columns:
                            0.9fr
                            1.1fr
                            2fr
                            0.8fr
                            0.9fr;

                        gap: 9px;
                    }

                }

                /* =========================================
                   TABLET
                ========================================= */

                @media (max-width: 900px) {

                    .purchase-history-container {
                        padding:
                            24px
                            15px
                            35px;
                    }

                    .purchase-header h1 {
                        font-size: 25px;
                    }

                    .purchase-header p {
                        font-size: 12px;
                    }

                    .order-tab {
                        padding:
                            0
                            14px;
                    }

                    .skeleton-card {
                        overflow-x: auto;
                    }

                    .skeleton-table-header,
                    .skeleton-body,
                    .skeleton-footer {
                        min-width: 760px;
                    }

                }

                /* =========================================
                   MOBILE
                ========================================= */

                @media (max-width: 600px) {

                    .purchase-history-container {
                        padding:
                            20px
                            10px
                            30px;
                    }

                    .purchase-header {
                        margin-bottom: 14px;
                    }

                    .purchase-header h1 {
                        font-size: 23px;

                        letter-spacing:
                            -0.3px;
                    }

                    .purchase-header p {
                        max-width: 100%;

                        font-size: 11px;

                        line-height: 1.55;
                    }

                    .order-tabs {
                        gap: 5px;

                        margin-bottom: 10px;

                        padding-bottom: 2px;
                    }

                    .order-tab {
                        height: 32px;

                        padding:
                            0
                            12px;

                        font-size: 10px;
                    }

                    /* TABLE HIDDEN */

                    .desktop-table {
                        display: none;
                    }

                    /* MOBILE CARD SHOW */

                    .mobile-cards {
                        display: block;
                    }

                    /* SKELETON DISPLAY SWITCH */

                    .desktop-skeleton-container {
                        display: none;
                    }

                    .mobile-skeleton-container {
                        display: block;
                    }

                }

                /* =========================================
                   SMALL MOBILE
                ========================================= */

                @media (max-width: 380px) {

                    .purchase-history-container {
                        padding-left: 8px;
                        padding-right: 8px;
                    }

                    .purchase-header h1 {
                        font-size: 21px;
                    }

                    .purchase-header p {
                        font-size: 10px;
                    }

                    .order-tab {
                        height: 30px;

                        padding:
                            0
                            10px;

                        font-size: 9px;
                    }

                }

            `}</style>

        </div>
    );
};

export default PurchaseHistory;
