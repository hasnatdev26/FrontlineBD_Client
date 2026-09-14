import {
    FiMenu,
    FiBell,
    FiUser,
} from "react-icons/fi";

import { useAdminLocale } from "../context/AdminLocaleContext";

const DashBoardNav = ({ setMenuOpen }) => {
    const { liveDateTime, timeZone } = useAdminLocale();

    return (
        <header className="h-16 bg-white border-b border-gray-200 flex items-center justify-between px-4 sm:px-6 sticky top-0 z-30">

            {/* Left */}
            <div className="flex items-center gap-3">

                {/* Mobile Menu */}
                <button
                    onClick={() => setMenuOpen(true)}
                    className="lg:hidden p-2 rounded-lg hover:bg-gray-100 text-gray-700"
                >
                    <FiMenu className="text-2xl" />
                </button>


            </div>

            {/* Right */}
            <div className="flex items-center gap-2 sm:gap-4">

                <div className="hidden sm:block text-right leading-tight">
                    <p className="text-xs font-medium text-gray-800 tabular-nums">
                        {liveDateTime}
                    </p>
                    <p className="text-[11px] text-gray-400">
                        {timeZone}
                    </p>
                </div>

                {/* Notification */}
                <button className="p-2 rounded-lg hover:bg-gray-100">
                    <FiBell className="text-xl text-gray-600" />
                </button>

                {/* Admin */}
                <div className="flex items-center gap-2">

                    <div className="w-9 h-9 rounded-full bg-[#498520] text-white flex items-center justify-center">
                        <FiUser />
                    </div>

                    <div className="hidden md:block">
                        <p className="text-sm font-medium">
                            Admin
                        </p>

                        <p className="text-xs text-gray-400">
                            Administrator
                        </p>
                    </div>

                </div>

            </div>

        </header>
    );
};

export default DashBoardNav;