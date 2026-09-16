import { useState } from "react";
import { Outlet } from "react-router-dom";

import Sidebar from "./Sidebar";
import DashBoardNav from "./DashBoardNav";
import { AdminLocaleProvider } from "../context/AdminLocaleContext";
import ScrollToTop from "../../Components/ScrollToTop";

const Dashboard = () => {
    const [menuOpen, setMenuOpen] = useState(false);

    return (
        <AdminLocaleProvider>
        <div className="min-h-screen bg-white flex" data-no-translate>
            <ScrollToTop />

            {/* Sidebar */}
            <Sidebar
                menuOpen={menuOpen}
                setMenuOpen={setMenuOpen}
            />

            {/* Right Side */}
            <div className="flex-1 min-w-0">

                {/* Navbar */}
                <DashBoardNav
                    setMenuOpen={setMenuOpen}
                />

                {/* Child Pages */}
                <main className="p-4 sm:p-6">
                    <Outlet />
                </main>

            </div>

        </div>
        </AdminLocaleProvider>
    );
};

export default Dashboard;
