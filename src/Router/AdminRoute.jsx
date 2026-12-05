import { Navigate } from "react-router-dom";
import useUser from "../Hooks/useUser";
import AdminLogin from "../Auth/AdminLogin";

const AdminRoute = ({ children }) => {
    const { user, loading } = useUser();

    // =====================================================
    // AUTH CHECK LOADING
    // =====================================================

    if (loading) {
        return (
            <div className="flex min-h-screen w-full items-center justify-center bg-gray-50">
                <span className="loading loading-bars loading-xl"></span>
            </div>
        );
    }

    if (!user) {
        return <AdminLogin />;
    }

    if (user.role?.toLowerCase() !== "admin") {
        return <Navigate to="/" replace />;
    }

    return children;
};

export default AdminRoute;
