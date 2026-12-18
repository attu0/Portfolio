import React, { useEffect, useState } from "react";

const SITE_IMAGES = [
    "/logo.png?v=4",
    "/profile2.jpg",
    "/meonmike.png",
    "/quantum2k26.jpeg",
    "/img.png",
    "/Spartan.jpeg",
    "/BenzeneNew.jpeg",
    "/pcb.png",
    "/image.png",
    "/fanuc_ws.png",
    "/yahboom.png",
    "/20260707_085758.jpg",
    "/rit_hackathon.png",
    "/adcet%20finalist.jpg",
    "/rosconpune.jpg",
    "/sih.jpg",
    "/20260404_104832.jpg",
    "/Kochi.jpeg",
];

function Preloader({ onComplete }) {
    const [loadedCount, setLoadedCount] = useState(0);
    const [isExiting, setIsExiting] = useState(false);

    const total = SITE_IMAGES.length;
    const progress = Math.min(100, Math.round((loadedCount / total) * 100));

    useEffect(() => {
        let cancelled = false;
        let completed = false;
        let settled = 0;

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";

        const finish = () => {
            if (cancelled || completed) return;
            completed = true;
            setLoadedCount(total);
            setIsExiting(true);

            setTimeout(() => {
                if (!cancelled) {
                    document.body.style.overflow = previousOverflow;
                    onComplete();
                }
            }, 520);
        };

        // Safety timeout so a stalled network request never blocks entry
        const safetyTimer = setTimeout(finish, 12000);

        const markOneSettled = () => {
            if (cancelled) return;
            settled += 1;
            setLoadedCount(settled);
            if (settled >= total) {
                clearTimeout(safetyTimer);
                setTimeout(finish, 220);
            }
        };

        SITE_IMAGES.forEach((src) => {
            const img = new Image();

            const handleDone = () => {
                if (typeof img.decode === "function") {
                    img.decode().catch(() => {}).finally(markOneSettled);
                } else {
                    markOneSettled();
                }
            };

            img.onload = handleDone;
            img.onerror = markOneSettled;
            img.src = src;

            if (img.complete && img.naturalWidth > 0) {
                img.onload = null;
                img.onerror = null;
                handleDone();
            }
        });

        return () => {
            cancelled = true;
            clearTimeout(safetyTimer);
            document.body.style.overflow = previousOverflow;
        };
    }, [onComplete, total]);

    return (
        <div
            className={`preloader ${isExiting ? "preloader--exit" : ""}`}
            role="status"
            aria-live="polite"
            aria-label={`Loading portfolio assets: ${progress}%`}
        >
            <div className="preloader-grid" aria-hidden="true" />
            <div className="preloader-glow" aria-hidden="true" />

            <div className="preloader-inner">
                <div className="preloader-emblem">
                    <div className="preloader-ring preloader-ring--outer" aria-hidden="true" />
                    <div className="preloader-ring preloader-ring--inner" aria-hidden="true" />
                    <img
                        src="/logo.png?v=4"
                        alt="Atharv Mudse robotics emblem"
                        className="preloader-logo"
                    />
                </div>

                <div className="preloader-brand">&lt;Atharv Mudse/&gt;</div>
                <p className="preloader-status">
                    {progress < 100
                        ? `Initializing visual systems · ${loadedCount}/${total}`
                        : "Systems ready"}
                </p>

                <div className="preloader-bar-track" aria-hidden="true">
                    <div
                        className="preloader-bar-fill"
                        style={{ width: `${progress}%` }}
                    />
                </div>

                <span className="preloader-percent">{progress}%</span>
            </div>
        </div>
    );
}

export default Preloader;
