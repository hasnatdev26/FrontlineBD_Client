import { useCallback, useEffect, useState } from "react";
import axios from "axios";
import Table from "./Table";

const ProductTableSkeleton = () => {
    const skeletonRows = Array.from({ length: 6 });

    return (
        <div className="w-full bg-white rounded-xl shadow-sm overflow-hidden">
            <div className="w-full overflow-x-auto">
                <table className="w-full">

                    {/* Header */}
                    <thead className="bg-[#498520]">
                        <tr>
                            <th className="px-6 py-4 text-left text-xs font-semibold uppercase text-white">
                                Product
                            </th>

                            <th className="px-6 py-4 text-center text-xs font-semibold uppercase text-white">
                                Category
                            </th>

                            <th className="px-6 py-4 text-center text-xs font-semibold uppercase text-white">
                                Quantity
                            </th>

                            <th className="px-6 py-4 text-center text-xs font-semibold uppercase text-white">
                                Price
                            </th>

                            <th className="px-6 py-4 text-center text-xs font-semibold uppercase text-white">
                                Discount
                            </th>

                            <th className="px-6 py-4 text-center text-xs font-semibold uppercase text-white">
                                Final Price
                            </th>

                            <th className="px-6 py-4 text-center text-xs font-semibold uppercase text-white">
                                Action
                            </th>
                        </tr>
                    </thead>

                    {/* Skeleton Body */}
                    <tbody className="divide-y divide-gray-200">

                        {skeletonRows.map((_, index) => (
                            <tr key={index}>

                                {/* Product */}
                                <td className="px-6 py-4">
                                    <div className="flex items-center gap-3">

                                        <div className="w-12 h-12 rounded-lg bg-gray-200 animate-pulse" />

                                        <div className="space-y-2">
                                            <div className="w-32 h-4 rounded bg-gray-200 animate-pulse" />
                                            <div className="w-20 h-3 rounded bg-gray-100 animate-pulse" />
                                        </div>

                                    </div>
                                </td>

                                {/* Category */}
                                <td className="px-6 py-4">
                                    <div className="flex justify-center">
                                        <div className="w-20 h-7 rounded-full bg-gray-200 animate-pulse" />
                                    </div>
                                </td>

                                {/* Quantity */}
                                <td className="px-6 py-4">
                                    <div className="flex justify-center">
                                        <div className="w-16 h-4 rounded bg-gray-200 animate-pulse" />
                                    </div>
                                </td>

                                {/* Price */}
                                <td className="px-6 py-4">
                                    <div className="flex justify-center">
                                        <div className="w-20 h-4 rounded bg-gray-200 animate-pulse" />
                                    </div>
                                </td>

                                {/* Discount */}
                                <td className="px-6 py-4">
                                    <div className="flex justify-center">
                                        <div className="w-12 h-4 rounded bg-gray-200 animate-pulse" />
                                    </div>
                                </td>

                                {/* Final Price */}
                                <td className="px-6 py-4">
                                    <div className="flex justify-center">
                                        <div className="w-20 h-4 rounded bg-gray-200 animate-pulse" />
                                    </div>
                                </td>

                                {/* Action */}
                                <td className="px-6 py-4">
                                    <div className="flex justify-center gap-2">

                                        <div className="w-9 h-9 rounded-lg bg-gray-200 animate-pulse" />

                                        <div className="w-9 h-9 rounded-lg bg-gray-200 animate-pulse" />

                                    </div>
                                </td>

                            </tr>
                        ))}

                    </tbody>

                </table>
            </div>
        </div>
    );
};

const ManageProducts = () => {
    const [products, setProducts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    const fetchProducts = useCallback(async () => {
        try {
            setLoading(true);
            setError("");

            const response = await axios.get(
                "https://api.kolystore.com/admin/products",
                {
                    withCredentials: true,
                }
            );

            if (response.data.success) {
                setProducts(response.data.products || []);
            } else {
                setError("Failed to load products");
            }
        } catch (error) {
            console.error(
                "Get Products Error:",
                error
            );

            if (error.response?.status === 401) {
                setError("Unauthorized access");
            } else if (error.response?.status === 403) {
                setError("Only admin can access products");
            } else {
                setError("Failed to load products");
            }
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        fetchProducts();
    }, [fetchProducts]);

    // Skeleton Loading
    if (loading) {
        return (
            <div className="w-full pt-4">
                <ProductTableSkeleton />
            </div>
        );
    }

    // Error
    if (error) {
        return (
            <div className="w-full pt-4">
                <p className="text-center font-medium text-red-500 py-6">
                    {error}
                </p>
            </div>
        );
    }

    // No Products
    if (products.length === 0) {
        return (
            <div className="w-full pt-4">
                <p className="text-center text-gray-500 py-6">
                    No products found
                </p>
            </div>
        );
    }

    return (
        <div className="w-full pt-4">
            <Table
                products={products}
                onRefresh={fetchProducts}
            />
        </div>
    );
};

export default ManageProducts;