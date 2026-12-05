import { FiMenu, FiUser } from "react-icons/fi";
import { useAdminLocale } from "../context/AdminLocaleContext";

const DashBoardNav = ({ setMenuOpen }) => {
    const { liveDateTime, timeZone } = useAdminLocale();

    return (
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-gray-200 bg-white px-4 sm:px-6">
            <div className="flex items-center gap-3">
                <button
                    type="button"
                    onClick={() => setMenuOpen(true)}
                    className="rounded-lg p-2 text-gray-700 hover:bg-gray-100 lg:hidden"
                    aria-label="Open admin menu"
                >
                    <FiMenu className="text-2xl" />
                </button>
            </div>

            <div className="flex items-center gap-2 sm:gap-4">
                <div className="hidden text-right leading-tight sm:block">
                    <p className="tabular-nums text-xs font-medium text-gray-800">
                        {liveDateTime}
                    </p>
                    <p className="text-[11px] text-gray-400">{timeZone}</p>
                </div>

                <div className="flex items-center gap-2">
                    <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2563EB] text-white">
                        <FiUser />
                    </div>
                    <div className="hidden md:block">
                        <p className="text-sm font-medium">Admin</p>
                        <p className="text-xs text-gray-400">Administrator</p>
                    </div>
                </div>
            </div>
        </header>
    );
};

export default DashBoardNav;
