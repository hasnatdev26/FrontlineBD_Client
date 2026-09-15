import React from "react";

const API = "https://api.kolystore.com";

const Card = ({ orders = [] }) => {
    /* =========================================
       DATE FORMAT
    ========================================= */

    const formatDate = (date) => {
        if (!date) {
            return "N/A";
        }

        const d = new Date(date);

        if (isNaN(d.getTime())) {
            return "N/A";
        }

        const timeZone =
            Intl.DateTimeFormat()
                .resolvedOptions()
                .timeZone;

        const dateText =
            new Intl.DateTimeFormat(
                "en-US",
                {
                    month: "short",
                    day: "2-digit",
                    year: "numeric",
                    timeZone,
                }
            ).format(d);

        const timeText =
            new Intl.DateTimeFormat(
                "en-US",
                {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                    timeZone,
                }
            ).format(d);

        return `${dateText} • ${timeText}`;
    };

    /* =========================================
       STATUS COLOR
    ========================================= */

    const getStatusStyle = (status) => {
        const value =
            String(status).toLowerCase();

        if (value === "delivered") {
            return {
                background: "#059669",
                borderColor: "#059669",
            };
        }

        if (value === "completed") {
            return {
                background: "#16a34a",
                borderColor: "#16a34a",
            };
        }

        if (value === "shipped") {
            return {
                background: "#2563eb",
                borderColor: "#2563eb",
            };
        }

        if (value === "processing") {
            return {
                background: "#9333ea",
                borderColor: "#9333ea",
            };
        }

        if (value === "confirmed") {
            return {
                background: "#4f46e5",
                borderColor: "#4f46e5",
            };
        }

        if (
            value === "cancelled" ||
            value === "canceled"
        ) {
            return {
                background: "#dc2626",
                borderColor: "#dc2626",
            };
        }

        if (value === "pending") {
            return {
                background: "#d97706",
                borderColor: "#d97706",
            };
        }

        return {
            background: "#4b5563",
            borderColor: "#4b5563",
        };
    };

    /* =========================================
       PRODUCT IMAGE
    ========================================= */

    const getProductImage = (item) => {
        if (!item) {
            return "";
        }

        const image =
            item?.image ||
            item?.productImage ||
            item?.images?.[0] ||
            item?.thumbnail ||
            item?.product?.image ||
            item?.product?.productImage ||
            item?.product?.images?.[0] ||
            "";

        if (!image) {
            return "";
        }

        if (
            image.startsWith("http://") ||
            image.startsWith("https://")
        ) {
            return image;
        }

        if (image.startsWith("/")) {
            return `${API}${image}`;
        }

        if (image.startsWith("uploads/")) {
            return `${API}/${image}`;
        }

        return `${API}/uploads/${image}`;
    };

    /* =========================================
       PRODUCT NAME
    ========================================= */

    const getProductName = (item) => {
        return (
            item?.productName ||
            item?.name ||
            item?.title ||
            item?.product?.productName ||
            item?.product?.name ||
            "Product"
        );
    };

    /* =========================================
       TOTAL ITEMS
    ========================================= */

    const getTotalItems = (items = []) => {
        return items.reduce(
            (total, item) =>
                total +
                Number(item?.quantity || 0),
            0
        );
    };

    /* =========================================
       IMAGE ERROR
    ========================================= */

    const handleImageError = (event) => {
        event.currentTarget.style.display =
            "none";

        const parent =
            event.currentTarget.parentElement;

        if (parent) {
            parent.innerHTML = "🛍️";
        }
    };

    /* =========================================
       RENDER
    ========================================= */

    return (
        <div className="mobile-card-wrapper">

            {orders.length > 0 ? (
                orders.map(
                    (order, index) => {

                        const items =
                            Array.isArray(
                                order?.items
                            )
                                ? order.items
                                : [];

                        const totalItems =
                            getTotalItems(items);

                        const visibleItems =
                            items.slice(0, 4);

                        const remainingProducts =
                            Math.max(
                                items.length -
                                    visibleItems.length,
                                0
                            );

                        const statusStyle =
                            getStatusStyle(
                                order?.orderStatus
                            );

                        return (
                            <div
                                className="purchase-card"
                                key={
                                    order?._id ||
                                    order?.orderId ||
                                    index
                                }
                            >

                                {/* =================================
                                    CARD HEADER
                                ================================= */}

                                <div className="card-header">

                                    <div>
                                        <span className="card-label">
                                            Order
                                        </span>

                                        <strong className="card-order-number">
                                            #
                                            {order?.orderId ||
                                                order?._id?.slice(
                                                    -8
                                                ) ||
                                                "N/A"}
                                        </strong>
                                    </div>

                                    <span
                                        className="card-status"
                                        style={
                                            statusStyle
                                        }
                                    >
                                        {order?.orderStatus ||
                                            "Pending"}
                                    </span>

                                </div>

                                {/* =================================
                                    DATE
                                ================================= */}

                                <div className="card-date">

                                    <span className="date-label">
                                        Order Date
                                    </span>

                                    <span className="date-value">
                                        {formatDate(
                                            order?.createdAt
                                        )}
                                    </span>

                                </div>

                                {/* =================================
                                    PRODUCTS
                                ================================= */}

                                <div className="card-products-section">

                                    <div className="section-title">
                                        Products
                                    </div>

                                    <div className="card-products">

                                        {visibleItems.map(
                                            (
                                                item,
                                                itemIndex
                                            ) => {

                                                const image =
                                                    getProductImage(
                                                        item
                                                    );

                                                const quantity =
                                                    Number(
                                                        item?.quantity ||
                                                            0
                                                    );

                                                const name =
                                                    getProductName(
                                                        item
                                                    );

                                                return (
                                                    <div
                                                        className="card-product"
                                                        key={
                                                            itemIndex
                                                        }
                                                    >

                                                        <div className="card-product-image">

                                                            {image ? (
                                                                <img
                                                                    src={
                                                                        image
                                                                    }
                                                                    alt={
                                                                        name
                                                                    }
                                                                    onError={
                                                                        handleImageError
                                                                    }
                                                                />
                                                            ) : (
                                                                <span>
                                                                    🛍️
                                                                </span>
                                                            )}

                                                        </div>

                                                        <div className="card-product-info">

                                                            <span className="card-product-name">
                                                                {name}
                                                            </span>

                                                            <span className="card-product-quantity">
                                                                ×
                                                                {
                                                                    quantity
                                                                }
                                                            </span>

                                                        </div>

                                                    </div>
                                                );
                                            }
                                        )}

                                        {remainingProducts >
                                            0 && (
                                            <div className="card-more-products">
                                                +
                                                {
                                                    remainingProducts
                                                }{" "}
                                                more
                                            </div>
                                        )}

                                    </div>

                                </div>

                                {/* =================================
                                    CARD FOOTER
                                ================================= */}

                                <div className="card-footer">

                                    <div className="card-total-info">

                                        <span>
                                            Total
                                        </span>

                                        <strong>
                                            €
                                            {Number(
                                                order?.total ||
                                                    0
                                            ).toFixed(
                                                2
                                            )}
                                        </strong>

                                    </div>

                                    <div className="card-items">
                                        {totalItems}{" "}
                                        item
                                        {totalItems !==
                                        1
                                            ? "s"
                                            : ""}
                                    </div>

                                </div>

                            </div>
                        );
                    }
                )
            ) : (

                /* =================================
                   EMPTY STATE
                ================================= */

                <div className="mobile-empty">

                    <div className="empty-icon">
                        🛍️
                    </div>

                    <h3>
                        No orders found
                    </h3>

                    <p>
                        You haven't placed any
                        orders yet.
                    </p>

                </div>
            )}

            <style>{`

                * {
                    box-sizing: border-box;
                }

                /* =========================================
                   WRAPPER
                ========================================= */

                .mobile-card-wrapper {
                    width: 100%;
                    min-height: calc(100vh - 220px);

                    display: flex;
                    flex-direction: column;
                    gap: 10px;
                }

                /* =========================================
                   CARD
                ========================================= */

                .purchase-card {
                    width: 100%;
                    background: #ffffff;
                    border: 1px solid #e1e5e9;
                    padding: 14px;
                }

                /* =========================================
                   HEADER
                ========================================= */

                .card-header {
                    display: flex;
                    align-items: flex-start;
                    justify-content: space-between;
                    gap: 10px;
                    padding-bottom: 11px;
                    border-bottom: 1px solid #edf0f2;
                }

                .card-header > div {
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                }

                .card-label {
                    color: #98a2b3;
                    font-size: 9px;
                    font-weight: 500;
                    text-transform: uppercase;
                    letter-spacing: 0.3px;
                }

                .card-order-number {
                    color: #101828;
                    font-size: 13px;
                    font-weight: 700;
                }

                /* =========================================
                   STATUS
                ========================================= */

                .card-status {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;

                    min-width: 68px;
                    min-height: 24px;

                    padding: 4px 9px;

                    color: #ffffff;

                    border-width: 1px;
                    border-style: solid;

                    font-size: 9px;
                    font-weight: 500;
                    line-height: 1;
                    white-space: nowrap;
                }

                /* =========================================
                   DATE
                ========================================= */

                .card-date {
                    display: flex;
                    align-items: center;
                    justify-content: space-between;

                    gap: 10px;

                    padding: 10px 0;
                }

                .date-label {
                    color: #667085;
                    font-size: 10px;
                    font-weight: 500;
                }

                .date-value {
                    color: #344054;
                    font-size: 10px;
                    font-weight: 500;
                    text-align: right;
                }

                /* =========================================
                   PRODUCTS SECTION
                ========================================= */

                .card-products-section {
                    padding-top: 2px;
                }

                .section-title {
                    margin-bottom: 8px;

                    color: #344054;
                    font-size: 10px;
                    font-weight: 600;
                }

                .card-products {
                    display: flex;
                    flex-direction: column;
                    gap: 8px;
                }

                /* =========================================
                   PRODUCT
                ========================================= */

                .card-product {
                    display: flex;
                    align-items: center;
                    gap: 9px;
                }

                .card-product-image {
                    width: 42px;
                    height: 42px;

                    display: flex;
                    align-items: center;
                    justify-content: center;

                    flex-shrink: 0;

                    background: #f5f6f7;

                    overflow: hidden;

                    color: #98a2b3;
                    font-size: 17px;
                }

                .card-product-image img {
                    width: 100%;
                    height: 100%;

                    display: block;

                    object-fit: contain;

                    padding: 3px;

                    background: #ffffff;
                }

                .card-product-info {
                    min-width: 0;

                    display: flex;
                    flex-direction: column;
                    gap: 3px;
                }

                .card-product-name {
                    color: #344054;

                    font-size: 10px;
                    font-weight: 500;

                    overflow: hidden;
                    text-overflow: ellipsis;
                    white-space: nowrap;

                    max-width: 220px;
                }

                .card-product-quantity {
                    color: #498520;
                    font-size: 10px;
                    font-weight: 700;
                }

                /* =========================================
                   MORE
                ========================================= */

                .card-more-products {
                    padding: 6px 0 2px;

                    color: #667085;
                    font-size: 9px;
                    font-weight: 500;
                }

                /* =========================================
                   FOOTER
                ========================================= */

                .card-footer {
                    margin-top: 12px;
                    padding-top: 11px;

                    border-top: 1px solid #edf0f2;

                    display: flex;
                    align-items: center;
                    justify-content: space-between;

                    gap: 10px;
                }

                .card-total-info {
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                }

                .card-total-info span {
                    color: #98a2b3;
                    font-size: 9px;
                }

                .card-total-info strong {
                    color: #101828;
                    font-size: 15px;
                    font-weight: 700;
                }

                .card-items {
                    color: #667085;
                    font-size: 9px;
                }

                /* =========================================
                   EMPTY STATE
                ========================================= */

                .mobile-empty {
                    width: 100%;
                    min-height: calc(100vh - 220px);

                    background: #ffffff;

                    border: 1px solid #e1e5e9;

                    display: flex;
                    flex-direction: column;

                    align-items: center;
                    justify-content: center;

                    text-align: center;

                    margin: 0;
                }

                .empty-icon {
                    margin-bottom: 8px;
                    font-size: 35px;
                    line-height: 1;
                }

                .mobile-empty h3 {
                    margin: 0 0 4px;

                    color: #344054;
                    font-size: 15px;
                    font-weight: 600;
                }

                .mobile-empty p {
                    margin: 0;

                    color: #667085;
                    font-size: 10px;
                    line-height: 1.5;
                }

                /* =========================================
                   MOBILE
                ========================================= */

                @media (max-width: 480px) {

                    .mobile-card-wrapper {
                        min-height: calc(100vh - 190px);
                        gap: 8px;
                    }

                    .purchase-card {
                        padding: 12px;
                    }

                    .card-product-image {
                        width: 40px;
                        height: 40px;
                    }

                    .card-product-name {
                        max-width: 190px;
                    }

                    .mobile-empty {
                        min-height: calc(100vh - 190px);
                    }
                }

                /* =========================================
                   SMALL MOBILE
                ========================================= */

                @media (max-width: 360px) {

                    .mobile-card-wrapper {
                        min-height: calc(100vh - 170px);
                    }

                    .purchase-card {
                        padding: 10px;
                    }

                    .card-header {
                        gap: 6px;
                    }

                    .card-order-number {
                        font-size: 12px;
                    }

                    .card-status {
                        min-width: 62px;
                        min-height: 22px;
                        padding: 4px 7px;
                        font-size: 8px;
                    }

                    .card-date {
                        padding: 9px 0;
                    }

                    .card-product-image {
                        width: 38px;
                        height: 38px;
                    }

                    .card-product-name {
                        max-width: 160px;
                        font-size: 9px;
                    }

                    .card-total-info strong {
                        font-size: 14px;
                    }

                    .mobile-empty {
                        min-height: calc(100vh - 170px);
                    }

                    .empty-icon {
                        font-size: 32px;
                    }

                    .mobile-empty h3 {
                        font-size: 14px;
                    }

                    .mobile-empty p {
                        font-size: 9px;
                    }
                }

            `}</style>
        </div>
    );
};

export default Card;