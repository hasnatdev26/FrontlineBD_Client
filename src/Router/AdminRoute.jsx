import { Navigate } from "react-router-dom";
import useUser from "../Hooks/useUser";

const AdminRoute = ({ children }) => {
    const { user, loading } = useUser();

    if (loading) {
        return (
            <div className="min-h-screen bg-gray-100 p-6 animate-pulse">
                <div className="max-w-7xl mx-auto">

                    {/* Header Skeleton */}
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <div className="h-7 w-48 bg-gray-300 rounded-md mb-2"></div>
                            <div className="h-4 w-72 bg-gray-200 rounded-md"></div>
                        </div>

                        <div className="h-10 w-32 bg-gray-300 rounded-lg"></div>
                    </div>

                    {/* Cards Skeleton */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 mb-8">
                        {[1, 2, 3, 4].map((item) => (
                            <div
                                key={item}
                                className="bg-white rounded-xl p-5 shadow-sm border border-gray-200"
                            >
                                <div className="flex items-center justify-between mb-5">
                                    <div className="h-4 w-24 bg-gray-200 rounded"></div>
                                    <div className="w-10 h-10 bg-gray-300 rounded-lg"></div>
                                </div>

                                <div className="h-8 w-28 bg-gray-300 rounded mb-3"></div>

                                <div className="h-3 w-36 bg-gray-200 rounded"></div>
                            </div>
                        ))}
                    </div>

                    {/* Main Content Skeleton */}
                    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">

                        {/* Content Header */}
                        <div className="flex items-center justify-between mb-6">
                            <div>
                                <div className="h-6 w-40 bg-gray-300 rounded mb-2"></div>
                                <div className="h-3 w-64 bg-gray-200 rounded"></div>
                            </div>

                            <div className="h-10 w-28 bg-gray-300 rounded-lg"></div>
                        </div>

                        {/* Rectangle Content */}
                        <div className="space-y-4">

                            {[1, 2, 3, 4, 5].map((item) => (
                                <div
                                    key={item}
                                    className="flex items-center gap-4 border-b border-gray-100 pb-4"
                                >
                                    {/* Image */}
                                    <div className="w-14 h-14 bg-gray-300 rounded-lg shrink-0"></div>

                                    {/* Content */}
                                    <div className="flex-1 space-y-2">
                                        <div className="h-4 w-1/3 bg-gray-300 rounded"></div>
                                        <div className="h-3 w-1/2 bg-gray-200 rounded"></div>
                                    </div>

                                    {/* Rectangle */}
                                    <div className="h-9 w-24 bg-gray-200 rounded-lg"></div>

                                    {/* Action */}
                                    <div className="h-9 w-20 bg-gray-300 rounded-lg"></div>
                                </div>
                            ))}

                        </div>
                    </div>

                </div>
            </div>
        );
    }

    if (!user) {
        return <Navigate to="/login" replace />;
    }

    if (user.role?.toLowerCase() !== "admin") {
        return <Navigate to="/" replace />;
    }

    return children;
};

export default AdminRoute;