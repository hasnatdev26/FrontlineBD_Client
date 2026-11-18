import { NavLink, useNavigate } from "react-router-dom";
import useUser from "../../Hooks/useUser";

import {
    FiGrid,
    FiPlusSquare,
    FiShoppingBag,
    FiUsers,
    FiStar,
    FiImage,
    FiHome,
    FiLogOut,
    FiX,
} from "react-icons/fi";

import logo from "../../assets/Logo/logo.png";

const Sidebar = ({ menuOpen, setMenuOpen }) => {
    const navigate = useNavigate();
    const { logout } = useUser();

    const menuItems = [
        {
            name: "Dashboard",
            path: "/Control_Panel/0398736",
            icon: FiGrid,
        },
        {
            name: "Add Product",
            path: "/Control_Panel/0398736/add-product",
            icon: FiPlusSquare,
        },
        {
            name: "Manage Order",
            path: "/Control_Panel/0398736/manage-order",
            icon: FiShoppingBag,
        },
        {
            name: "Manage Users",
            path: "/Control_Panel/0398736/manage-users",
            icon: FiUsers,
        },
        {
            name: "Manage Reviews",
            path: "/Control_Panel/0398736/manage-reviews",
            icon: FiStar,
        },
        {
            name: "Manage Banners",
            path: "/Control_Panel/0398736/manage-banners",
            icon: FiImage,
        },
        
    ];

    const handleLogout = async () => {
        if (typeof setMenuOpen === "function") {
            setMenuOpen(false);
        }

        try {
            if (typeof logout === "function") {
                await logout();
            }
        } catch (error) {
            console.error("Sidebar logout error:", error);
        } finally {
            window.location.href = "/login";
        }
    };

    return (
        <>
            {/* Mobile Overlay */}
            {menuOpen && (
                <div
                    onClick={() => setMenuOpen(false)}
                    className="fixed inset-0 bg-black/40 z-40 lg:hidden"
                />
            )}

            {/* Sidebar */}
            <aside
                className={`
                    fixed lg:sticky
                    top-0 left-0
                    z-50
                    w-64
                    h-screen
                    bg-white
                    border-r border-gray-200
                    flex flex-col
                    transition-transform duration-300 ease-in-out
                    lg:translate-x-0
                    ${
                        menuOpen
                            ? "translate-x-0"
                            : "-translate-x-full"
                    }
                `}
            >

                {/* Logo Area */}
                <div className="relative h-16 shrink-0 border-b border-gray-200 flex items-center justify-center px-5">

                    <img
                        src={logo}
                        alt="Real Tech Solutions"
                        className="w-32 sm:w-36 h-auto max-h-10 object-contain"
                    />

                    {/* Mobile Close */}
                    <button
                        type="button"
                        onClick={() => setMenuOpen(false)}
                        className="absolute right-3 top-1/2 -translate-y-1/2 lg:hidden p-2 rounded-lg text-gray-500 hover:bg-gray-100 transition"
                    >
                        <FiX className="text-2xl" />
                    </button>

                </div>

                {/* Menu */}
                <nav className="p-4 flex-1 overflow-y-auto">

                    {menuItems.map((item) => {
                        const Icon = item.icon;

                        return (
                            <NavLink
                                key={item.name}
                                to={item.path}
                                end={item.name === "Dashboard"}
                                onClick={() => setMenuOpen(false)}
                                className={({ isActive }) =>
                                    `flex items-center gap-3 px-4 py-3 rounded-lg mb-2 transition-all duration-200 ${
                                        isActive
                                            ? "bg-[#2563EB] text-white"
                                            : "text-gray-600 hover:bg-gray-100 hover:text-[#2563EB]"
                                    }`
                                }
                            >
                                <Icon className="text-lg shrink-0" />

                                <span className="text-sm font-medium">
                                    {item.name}
                                </span>
                            </NavLink>
                        );
                    })}

                </nav>

                {/* Bottom Menu */}
                <div className="p-4 border-t border-gray-200 shrink-0">

                    {/* Home */}
                    <NavLink
                        to="/"
                        onClick={() => setMenuOpen(false)}
                        className="flex items-center gap-3 px-4 py-3 rounded-lg text-gray-600 hover:bg-gray-100 hover:text-[#2563EB] transition-all"
                    >
                        <FiHome className="text-lg" />

                        <span className="text-sm font-medium">
                            Home
                        </span>
                    </NavLink>

                    {/* Logout */}
                    <button
                        type="button"
                        onClick={handleLogout}
                        className="w-full flex items-center gap-3 px-4 py-3 mt-2 rounded-lg text-red-500 hover:bg-red-50 transition-all"
                    >
                        <FiLogOut className="text-lg" />

                        <span className="text-sm font-medium">
                            Logout
                        </span>
                    </button>

                </div>

            </aside>
        </>
    );
};

export default Sidebar;