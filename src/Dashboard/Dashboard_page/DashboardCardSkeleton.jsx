const DashboardCardSkeleton = ({ compact = false }) => (
    <div
        className={`
            relative
            min-w-0
            overflow-hidden
            bg-gray-200
            shadow-sm
            animate-pulse
            ${compact ? "px-3 py-3 sm:px-4 sm:py-3.5" : "p-4 sm:p-5"}
        `}
    >
        <div className="flex items-center justify-between gap-2 sm:gap-3">
            <div className="min-w-0 flex-1 space-y-2">
                <div
                    className={`
                        ${compact ? "h-3 w-16 sm:w-20" : "h-3 w-20 sm:h-4 sm:w-24"}
                        bg-gray-300
                    `}
                />

                <div
                    className={`
                        ${compact ? "h-6 w-10 sm:h-7 sm:w-12" : "h-7 w-16 sm:h-8 sm:w-20"}
                        bg-gray-300
                    `}
                />

                {!compact && (
                    <div className="hidden h-3 w-32 bg-gray-300 sm:block" />
                )}
            </div>

            <div
                className={`
                    shrink-0
                    bg-gray-300
                    ${compact ? "h-8 w-8 sm:h-9 sm:w-9" : "h-9 w-9 sm:h-12 sm:w-12"}
                `}
            />
        </div>
    </div>
);

export default DashboardCardSkeleton;
