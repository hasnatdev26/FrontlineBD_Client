import { useEffect, useState } from "react";
import {
    FaChevronLeft,
    FaChevronRight,
} from "react-icons/fa";

const API = "https://api.kolystore.com";

const Table = ({ orders = [] }) => {
    const [currentPage, setCurrentPage] = useState(1);

    // =========================================
    // DEFAULT 5 ORDERS PER PAGE
    // =========================================

    const ordersPerPage = 5;

    // =========================================
    // TOTAL PAGES
    // =========================================

    const totalPages = Math.ceil(
        orders.length / ordersPerPage
    );

    // =========================================
    // CURRENT PAGE START INDEX
    // =========================================

    const startIndex =
        (currentPage - 1) * ordersPerPage;

    // =========================================
    // ONLY 5 ORDERS WILL SHOW
    // =========================================

    const currentOrders = orders.slice(
        startIndex,
        startIndex + ordersPerPage
    );

    // =========================================
    // RESET PAGE WHEN FILTER/ORDERS CHANGE
    // =========================================

    useEffect(() => {
        setCurrentPage(1);
    }, [orders]);

    // =========================================
    // FORMAT DATE & VISITOR LOCAL TIME
    // =========================================

    const formatDate = (date) => {
        if (!date) {
            return <span>N/A</span>;
        }

        const d = new Date(date);

        if (isNaN(d.getTime())) {
            return <span>N/A</span>;
        }

        const visitorTimeZone =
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
                    timeZone: visitorTimeZone,
                }
            ).format(d);

        const timeText =
            new Intl.DateTimeFormat(
                "en-US",
                {
                    hour: "2-digit",
                    minute: "2-digit",
                    hour12: true,
                    timeZone: visitorTimeZone,
                }
            ).format(d);

        return (
            <>
                <span>{dateText}</span>

                <small>
                    {timeText}
                </small>
            </>
        );
    };

    // =========================================
    // STATUS COLORS
    // =========================================

    const getStatusStyle = (status) => {
        const value =
            String(status).toLowerCase();

        if (value === "delivered") {
            return "bg-emerald-600 text-white border-emerald-600";
        }

        if (value === "completed") {
            return "bg-green-600 text-white border-green-600";
        }

        if (value === "shipped") {
            return "bg-blue-600 text-white border-blue-600";
        }

        if (value === "processing") {
            return "bg-purple-600 text-white border-purple-600";
        }

        if (value === "confirmed") {
            return "bg-indigo-600 text-white border-indigo-600";
        }

        if (
            value === "cancelled" ||
            value === "canceled"
        ) {
            return "bg-red-600 text-white border-red-600";
        }

        if (value === "pending") {
            return "bg-amber-600 text-white border-amber-600";
        }

        return "bg-gray-600 text-white border-gray-600";
    };

    // =========================================
    // TOTAL QUANTITY
    // =========================================

    const getTotalItems = (items = []) => {
        return items.reduce(
            (total, item) =>
                total +
                Number(item?.quantity || 0),
            0
        );
    };

    // =========================================
    // PRODUCT NAME
    // =========================================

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

    // =========================================
    // PRODUCT IMAGE
    // =========================================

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

        // Full URL
        if (
            image.startsWith("http://") ||
            image.startsWith("https://")
        ) {
            return image;
        }

        // /uploads/image.jpg
        if (image.startsWith("/")) {
            return `${API}${image}`;
        }

        // uploads/image.jpg
        if (image.startsWith("uploads/")) {
            return `${API}/${image}`;
        }

        // image.jpg
        return `${API}/uploads/${image}`;
    };

    // =========================================
    // IMAGE ERROR
    // =========================================

    const handleImageError = (event) => {
        event.currentTarget.style.display =
            "none";

        const parent =
            event.currentTarget.parentElement;

        if (!parent) {
            return;
        }

        if (
            !parent.querySelector(
                ".image-fallback"
            )
        ) {
            const fallback =
                document.createElement("span");

            fallback.className =
                "image-fallback";

            fallback.textContent = "🛍️";

            parent.appendChild(fallback);
        }
    };

    // =========================================
    // PAGE CHANGE
    // =========================================

    const goToPage = (page) => {
        if (
            page < 1 ||
            page > totalPages
        ) {
            return;
        }

        setCurrentPage(page);
    };

    return (
        <div className="table-card">

            {/* =====================================
                TABLE
            ===================================== */}

            {orders.length > 0 ? (
                <div className="table-wrapper">

                    <table className="purchase-table">

                        {/* =================================
                            HEADER
                        ================================= */}

                        <thead>
                            <tr>

                                <th>
                                    Order #
                                </th>

                                <th>
                                    Date
                                </th>

                                <th>
                                    Products
                                </th>

                                <th>
                                    Total
                                </th>

                                <th>
                                    Status
                                </th>

                            </tr>
                        </thead>

                        {/* =================================
                            BODY
                        ================================= */}

                        <tbody>

                            {currentOrders.map(
                                (
                                    order,
                                    index
                                ) => {

                                    const items =
                                        Array.isArray(
                                            order?.items
                                        )
                                            ? order.items
                                            : [];

                                    const totalItems =
                                        getTotalItems(
                                            items
                                        );

                                    // Maximum 3 product images
                                    const visibleItems =
                                        items.slice(
                                            0,
                                            3
                                        );

                                    // Hidden product count
                                    const remainingProducts =
                                        Math.max(
                                            items.length -
                                                visibleItems.length,
                                            0
                                        );

                                    return (
                                        <tr
                                            key={
                                                order?._id ||
                                                order?.orderId ||
                                                index
                                            }
                                        >

                                            {/* =====================
                                                ORDER #
                                            ===================== */}

                                            <td>
                                                <span className="order-number">
                                                    #
                                                    {order?.orderId ||
                                                        order?._id?.slice(
                                                            -8
                                                        ) ||
                                                        "N/A"}
                                                </span>
                                            </td>

                                            {/* =====================
                                                DATE
                                            ===================== */}

                                            <td>
                                                <div className="date-cell">
                                                    {formatDate(
                                                        order?.createdAt
                                                    )}
                                                </div>
                                            </td>

                                            {/* =====================
                                                PRODUCTS
                                            ===================== */}

                                            <td>
                                                <div className="products-cell">

                                                    <div className="product-images">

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

                                                                const productName =
                                                                    getProductName(
                                                                        item
                                                                    );

                                                                return (
                                                                    <div
                                                                        className="product-item"
                                                                        key={
                                                                            itemIndex
                                                                        }
                                                                        title={
                                                                            productName
                                                                        }
                                                                    >

                                                                        {/* PRODUCT IMAGE */}

                                                                        <div className="product-image">

                                                                            {image ? (
                                                                                <img
                                                                                    src={
                                                                                        image
                                                                                    }
                                                                                    alt={
                                                                                        productName
                                                                                    }
                                                                                    onError={
                                                                                        handleImageError
                                                                                    }
                                                                                />
                                                                            ) : (
                                                                                <span className="image-fallback">
                                                                                    🛍️
                                                                                </span>
                                                                            )}

                                                                        </div>

                                                                        {/* PRODUCT QUANTITY */}

                                                                        <span className="product-quantity">
                                                                            ×
                                                                            {
                                                                                quantity
                                                                            }
                                                                        </span>

                                                                    </div>
                                                                );
                                                            }
                                                        )}

                                                        {/* MORE PRODUCTS */}

                                                        {remainingProducts >
                                                            0 && (
                                                            <div className="more-items">
                                                                +
                                                                {
                                                                    remainingProducts
                                                                }
                                                            </div>
                                                        )}

                                                    </div>

                                                    <span className="items-count">
                                                        {totalItems}{" "}
                                                        item
                                                        {totalItems !==
                                                        1
                                                            ? "s"
                                                            : ""}
                                                    </span>

                                                </div>
                                            </td>

                                            {/* =====================
                                                TOTAL
                                            ===================== */}

                                            <td>
                                                <span className="total">
                                                    €
                                                    {Number(
                                                        order?.total ||
                                                            0
                                                    ).toFixed(
                                                        2
                                                    )}
                                                </span>
                                            </td>

                                            {/* =====================
                                                STATUS
                                            ===================== */}

                                            <td>

                                                <span
                                                    className={`
                                                        status
                                                        ${getStatusStyle(
                                                            order?.orderStatus
                                                        )}
                                                    `}
                                                >
                                                    {order?.orderStatus ||
                                                        "Pending"}
                                                </span>

                                            </td>

                                        </tr>
                                    );
                                }
                            )}

                        </tbody>

                    </table>

                </div>
            ) : (

                /* =====================================
                   EMPTY STATE
                ===================================== */

                <div className="empty-state">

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

            {/* =====================================
                PAGINATION
            ===================================== */}

            {orders.length > 0 &&
                totalPages > 0 && (
                    <div className="table-footer">

                        {/* SHOWING */}

                        <span className="showing-text">
                            Showing{" "}
                            {startIndex + 1} to{" "}
                            {Math.min(
                                startIndex +
                                    ordersPerPage,
                                orders.length
                            )}{" "}
                            of{" "}
                            {orders.length}{" "}
                            orders
                        </span>

                        {/* PAGINATION */}

                        <div className="pagination">

                            {/* PREVIOUS */}

                            <button
                                type="button"
                                className="page-arrow"
                                disabled={
                                    currentPage ===
                                    1
                                }
                                onClick={() =>
                                    goToPage(
                                        currentPage -
                                            1
                                    )
                                }
                            >
                                <FaChevronLeft />
                            </button>

                            {/* PAGE NUMBERS */}

                            {Array.from(
                                {
                                    length:
                                        totalPages,
                                },
                                (
                                    _,
                                    index
                                ) => {

                                    const page =
                                        index + 1;

                                    return (
                                        <button
                                            type="button"
                                            key={page}
                                            className={
                                                currentPage ===
                                                page
                                                    ? "page-number active"
                                                    : "page-number"
                                            }
                                            onClick={() =>
                                                goToPage(
                                                    page
                                                )
                                            }
                                        >
                                            {page}
                                        </button>
                                    );
                                }
                            )}

                            {/* NEXT */}

                            <button
                                type="button"
                                className="page-arrow"
                                disabled={
                                    currentPage ===
                                    totalPages
                                }
                                onClick={() =>
                                    goToPage(
                                        currentPage +
                                            1
                                    )
                                }
                            >
                                <FaChevronRight />
                            </button>

                        </div>

                    </div>
                )}

            {/* =====================================
                CSS
            ===================================== */}

            <style>{`

                * {
                    box-sizing: border-box;
                }

                /* =====================================
                   CARD
                ===================================== */

                .table-card {
                    width: 100%;
                    min-height: calc(100vh - 220px);

                    background: #ffffff;
                    border: 1px solid #e1e5e9;
                    overflow: hidden;

                    display: flex;
                    flex-direction: column;
                }

                /* =====================================
                   TABLE WRAPPER
                ===================================== */

                .table-wrapper {
                    width: 100%;
                    overflow-x: auto;
                    -webkit-overflow-scrolling: touch;
                    scrollbar-width: thin;
                }

                .purchase-table {
                    width: 100%;
                    min-width: 720px;
                    border-collapse: collapse;
                }

                /* =====================================
                   HEADER
                ===================================== */

                .purchase-table th {
                    height: 46px;
                    padding: 0 12px;
                    background: #f7f8fa;
                    color: #344054;
                    font-size: 11px;
                    font-weight: 600;
                    text-align: left;
                    white-space: nowrap;
                }

                /* =====================================
                   BODY
                ===================================== */

                .purchase-table td {
                    height: 74px;
                    padding: 8px 12px;
                    border-top: 1px solid #edf0f2;
                    color: #344054;
                    font-size: 12px;
                    vertical-align: middle;
                }

                .purchase-table tbody tr:hover {
                    background: #fcfdfc;
                }

                /* =====================================
                   ORDER NUMBER
                ===================================== */

                .order-number {
                    color: #344054;
                    font-weight: 600;
                    white-space: nowrap;
                }

                /* =====================================
                   DATE
                ===================================== */

                .date-cell {
                    display: flex;
                    flex-direction: column;
                    gap: 2px;
                    color: #344054;
                    white-space: nowrap;
                }

                .date-cell small {
                    color: #667085;
                    font-size: 10px;
                }

                /* =====================================
                   PRODUCTS
                ===================================== */

                .products-cell {
                    display: flex;
                    flex-direction: column;
                    gap: 5px;
                }

                .product-images {
                    display: flex;
                    align-items: flex-start;
                    gap: 8px;
                    min-height: 53px;
                }

                .product-item {
                    display: flex;
                    flex-direction: column;
                    align-items: center;
                    justify-content: flex-start;
                    gap: 3px;
                    flex-shrink: 0;
                }

                /* =====================================
                   PRODUCT IMAGE
                ===================================== */

                .product-image {
                    width: 38px;
                    height: 38px;

                    display: flex;
                    align-items: center;
                    justify-content: center;

                    background: #f4f6f7;
                    overflow: hidden;
                }

                .product-image img {
                    display: block;
                    width: 100%;
                    height: 100%;
                    object-fit: contain;
                    padding: 3px;
                    background: #ffffff;
                }

                .image-fallback {
                    font-size: 17px;
                    line-height: 1;
                }

                /* =====================================
                   QUANTITY
                ===================================== */

                .product-quantity {
                    color: #498520;
                    font-size: 10px;
                    line-height: 12px;
                    font-weight: 700;
                    white-space: nowrap;
                }

                /* =====================================
                   MORE PRODUCTS
                ===================================== */

                .more-items {
                    width: 38px;
                    height: 38px;

                    display: flex;
                    align-items: center;
                    justify-content: center;

                    background: #f0f3f5;
                    color: #475467;

                    font-size: 11px;
                    font-weight: 500;

                    flex-shrink: 0;
                }

                .items-count {
                    color: #667085;
                    font-size: 10px;
                }

                /* =====================================
                   TOTAL
                ===================================== */

                .total {
                    color: #344054;
                    font-size: 13px;
                    font-weight: 600;
                    white-space: nowrap;
                }

                /* =====================================
                   STATUS
                ===================================== */

                .status {
                    display: inline-flex;
                    align-items: center;
                    justify-content: center;

                    min-width: 70px;
                    min-height: 25px;

                    padding: 4px 10px;

                    font-size: 10px;
                    font-weight: 500;
                    line-height: 1;

                    white-space: nowrap;

                    border-width: 1px;
                    border-style: solid;
                }

                /* =====================================
                   FOOTER
                ===================================== */

                .table-footer {
                    min-height: 55px;
                    padding: 0 22px;

                    border-top: 1px solid #edf0f2;

                    display: flex;
                    align-items: center;
                    justify-content: space-between;

                    gap: 15px;
                }

                .showing-text {
                    color: #667085;
                    font-size: 11px;
                    white-space: nowrap;
                }

                /* =====================================
                   PAGINATION
                ===================================== */

                .pagination {
                    display: flex;
                    align-items: center;
                    gap: 5px;
                }

                .page-arrow,
                .page-number {
                    width: 28px;
                    height: 28px;

                    display: flex;
                    align-items: center;
                    justify-content: center;

                    border: 1px solid #e1e6ea;
                    background: #ffffff;
                    color: #344054;

                    font-size: 11px;
                    cursor: pointer;

                    transition:
                        background 0.2s ease,
                        border-color 0.2s ease,
                        color 0.2s ease;
                }

                .page-arrow svg {
                    font-size: 9px;
                }

                .page-arrow:disabled {
                    color: #98a2b3;
                    background: #fafafa;
                    cursor: not-allowed;
                }

                .page-number.active {
                    background: #498520;
                    border-color: #498520;
                    color: #ffffff;
                }

                .page-number:hover:not(.active),
                .page-arrow:hover:not(:disabled) {
                    border-color: #498520;
                    color: #498520;
                }

                /* =====================================
                   EMPTY STATE
                ===================================== */

                .empty-state {
                    width: 100%;
                    flex: 1;

                    min-height: calc(100vh - 220px);

                    padding: 30px 20px;

                    display: flex;
                    flex-direction: column;

                    align-items: center;
                    justify-content: center;

                    text-align: center;
                }

                .empty-icon {
                    font-size: 38px;
                    margin-bottom: 10px;
                    line-height: 1;
                }

                .empty-state h3 {
                    margin: 0 0 5px;

                    color: #344054;
                    font-size: 17px;
                    font-weight: 600;
                }

                .empty-state p {
                    margin: 0;

                    color: #667085;
                    font-size: 12px;
                    line-height: 1.5;
                }

                /* =====================================
                   TABLET
                ===================================== */

                @media (max-width: 900px) {

                    .table-card {
                        min-height: calc(100vh - 200px);
                    }

                    .purchase-table {
                        min-width: 700px;
                    }

                    .purchase-table th {
                        font-size: 10px;
                    }

                    .purchase-table td {
                        font-size: 11px;
                    }

                    .table-footer {
                        padding: 12px 15px;
                    }

                    .empty-state {
                        min-height: calc(100vh - 200px);
                    }

                }

                /* =====================================
                   MOBILE
                ===================================== */

                @media (max-width: 600px) {

                    .table-card {
                        min-height: calc(100vh - 190px);
                    }

                    .table-wrapper {
                        overflow-x: auto;
                    }

                    .purchase-table {
                        min-width: 680px;
                    }

                    .purchase-table th {
                        height: 42px;
                        padding: 0 9px;
                        font-size: 10px;
                    }

                    .purchase-table td {
                        height: 70px;
                        padding: 7px 9px;
                        font-size: 10px;
                    }

                    .product-image {
                        width: 35px;
                        height: 35px;
                    }

                    .product-quantity {
                        font-size: 9px;
                    }

                    .more-items {
                        width: 35px;
                        height: 35px;
                        font-size: 10px;
                    }

                    .items-count {
                        font-size: 9px;
                    }

                    .total {
                        font-size: 11px;
                    }

                    .status {
                        min-width: 62px;
                        min-height: 23px;
                        padding: 4px 8px;
                        font-size: 9px;
                    }

                    .table-footer {
                        min-height: auto;
                        padding: 11px;

                        flex-direction: column;
                        align-items: flex-start;
                    }

                    .showing-text {
                        font-size: 10px;
                    }

                    .pagination {
                        width: 100%;
                        justify-content: flex-end;
                    }

                    .page-arrow,
                    .page-number {
                        width: 27px;
                        height: 27px;
                    }

                    .empty-state {
                        min-height: calc(100vh - 190px);
                        padding: 20px 15px;
                    }

                    .empty-icon {
                        font-size: 35px;
                    }

                    .empty-state h3 {
                        font-size: 15px;
                    }

                    .empty-state p {
                        font-size: 10px;
                    }

                }

                /* =====================================
                   SMALL MOBILE
                ===================================== */

                @media (max-width: 380px) {

                    .table-card {
                        min-height: calc(100vh - 170px);
                    }

                    .purchase-table {
                        min-width: 650px;
                    }

                    .purchase-table th {
                        padding: 0 8px;
                        font-size: 9px;
                    }

                    .purchase-table td {
                        padding: 6px 8px;
                    }

                    .product-image {
                        width: 33px;
                        height: 33px;
                    }

                    .more-items {
                        width: 33px;
                        height: 33px;
                    }

                    .status {
                        min-width: 58px;
                        min-height: 22px;
                        padding: 4px 6px;
                        font-size: 8px;
                    }

                    .empty-state {
                        min-height: calc(100vh - 170px);
                    }

                    .empty-icon {
                        font-size: 32px;
                    }

                    .empty-state h3 {
                        font-size: 14px;
                    }

                    .empty-state p {
                        font-size: 9px;
                    }

                }

            `}</style>
        </div>
    );
};

export default Table;