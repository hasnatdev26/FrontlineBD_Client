import { useEffect, useState } from "react";

const ScrollProgress = () => {
    const [progress, setProgress] = useState(0);

    useEffect(() => {
        let frameId = 0;

        const updateProgress = () => {
            cancelAnimationFrame(frameId);
            frameId = requestAnimationFrame(() => {
                const scrollableHeight =
                    document.documentElement.scrollHeight - window.innerHeight;
                const nextProgress = scrollableHeight > 0
                    ? (window.scrollY / scrollableHeight) * 100
                    : 0;

                setProgress(Math.min(100, Math.max(0, nextProgress)));
            });
        };

        updateProgress();
        window.addEventListener("scroll", updateProgress, { passive: true });
        window.addEventListener("resize", updateProgress);

        return () => {
            cancelAnimationFrame(frameId);
            window.removeEventListener("scroll", updateProgress);
            window.removeEventListener("resize", updateProgress);
        };
    }, []);

    return (
        <div
            role="progressbar"
            aria-label="Page scroll progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress)}
            className="pointer-events-none fixed left-0 top-0 z-[10000] h-1 w-full"
        >
            <div
                className="h-full bg-[#2563EB] will-change-[width] transition-[width] duration-200 ease-out motion-reduce:transition-none"
                style={{ width: `${progress}%` }}
            />
        </div>
    );
};

export default ScrollProgress;
