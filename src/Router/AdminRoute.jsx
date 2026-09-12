import { Navigate } from "react-router-dom";
import useUser from "../Hooks/useUser";

const AdminRoute = ({ children }) => {
    const { user, loading } = useUser();

    // =====================================================
    // AUTH CHECK LOADING
    // =====================================================

    if (loading) {
        return (
            <div className="flex min-h-screen w-full items-center justify-center bg-gray-50">
                <div className="flex flex-col items-center gap-3">
                    <div className="h-10 w-10 animate-spin rounded-full border-4 border-gray-200 border-t-[#498520]" />

                    <p className="text-sm font-medium text-gray-500">
                        Checking access...
                    </p>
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