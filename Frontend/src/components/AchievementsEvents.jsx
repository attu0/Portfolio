import React, { useEffect, useRef, useState } from "react";

const fallbackAchievementsAndEvents = [
    {
        _id: "11",
        title: "Attended ACM India Summer School at IISc",
        organization: "ACM India · Indian Institute of Science (IISc), Bengaluru",
        date: "July 2026",
        type: "Event",
        image: "/20260707_085758.jpg",
        imagePosition: "center 25%",
        shortIntro: "Attended expert research sessions on advanced computing at IISc Bengaluru.",
        description: "Got the opportunity to attend the ACM India Summer School at IISc and learn from expert sessions on advanced computing and research-oriented problem solving.",
    },
    {
        _id: "0",
        title: "1st Rank - National Level 24-Hour Hackathon",
        organization: "KE Society's Rajarambapu Institute of Technology",
        date: "2026",
        type: "Achievement",
        image: "/rit_hackathon.png",
        imagePosition: "center 25%",
        shortIntro: "1st place in a 24-hour national-level hackathon at RIT.",
        description: "Secured 1st rank in a 24-hour national-level hackathon held at KE Society's Rajarambapu Institute of Technology.",
    },
    {
        _id: "6",
        title: "National Level Hackathon Finalist (Hardware Track)",
        organization: "ADCET, Ashta",
        date: "48+ Hours",
        type: "Achievement",
        image: "/adcet%20finalist.jpg",
        imagePosition: "center 25%",
        shortIntro: "Finalist in a 48+ hour national hardware-track hackathon at ADCET.",
        description: "My team and I were finalists in a national-level 48+ hour hackathon in the hardware track at ADCET, Ashta.",
    },
    {
        _id: "7",
        title: "Attended ROSCon Pune",
        organization: "ROS Community Event",
        date: "Pune",
        type: "Event",
        image: "/rosconpune.jpg",
        imagePosition: "center 25%",
        imageFit: "contain",
        shortIntro: "Explored ROS 2 robotics talks and community innovations in Pune.",
        description: "Participated in ROSCon Pune and explored robotics talks, sessions, and community innovations.",
    },
    {
        _id: "8",
        title: "Qualified Internal Hackathon - SIH 2025",
        organization: "Smart India Hackathon",
        date: "2025",
        type: "Achievement",
        image: "/sih.jpg",
        imagePosition: "center 25%",
        imageFit: "contain",
        shortIntro: "Cleared the internal selection round for Smart India Hackathon 2025.",
        description: "Qualified the internal hackathon round for Smart India Hackathon 2025.",
    },
    {
        _id: "9",
        title: "Project Showcase at Kaneri Math",
        organization: "College Representation",
        date: "2026",
        type: "Event",
        image: "/20260404_104832.jpg",
        imagePosition: "center",
        imageFit: "contain",
        shortIntro: "Represented college and demonstrated robotics projects at Kaneri Math.",
        description: "We visited Kaneri Math to represent our college and showcase our projects.",
    },
    {
        _id: "10",
        title: "Gemini API Spotlight - Cash Award",
        organization: "Physical AI Hackathon",
        date: "2026",
        type: "Achievement",
        image: "/Kochi.jpeg",
        imagePosition: "center 25%",
        shortIntro: "Won ₹10,000 cash award for Gemini API spotlight at Physical AI Hackathon.",
        description: "Won a ₹10,000 cash award for a distinctive use of the Gemini API, recognized for clear product sense, responsible design, and a memorable demo at the Physical AI Hackathon.",
    },
    {
        _id: "12",
        title: "Quantum 2k26 - Cash Award",
        organization: "RIT",
        date: "2026",
        type: "Achievement",
        image: "/quantum2k26.jpeg",
        imagePosition: "center 25%",
        imageFit: "contain",
        shortIntro: "Won ₹3,000 cash award for the Benzene Autonomous Rover.",
        description: "Won a ₹3,000 cash award for developing an Autonomous Rover (Benzene).",
    },
];

function AchievementsEvents() {
    const items = fallbackAchievementsAndEvents;
    const [current, setCurrent] = useState(0);
    const [isPaused, setIsPaused] = useState(false);
    const [expandedIds, setExpandedIds] = useState({});
    const timerRef = useRef(null);
    const touchStartXRef = useRef(null);
    const touchEndXRef = useRef(null);

    const activeItem = items[current];
    const isCurrentExpanded = Boolean(
        activeItem && expandedIds[activeItem._id]
    );

    const toggleExpand = (id) => {
        setExpandedIds((prev) => ({
            ...prev,
            [id]: !prev[id],
        }));
    };

    useEffect(() => {
        if (isPaused || isCurrentExpanded || items.length <= 1) {
            return;
        }

        timerRef.current = setInterval(() => {
            setCurrent((prev) => (prev + 1) % items.length);
        }, 4200);

        return () => clearInterval(timerRef.current);
    }, [isPaused, isCurrentExpanded, items.length]);

    const goPrev = () => {
        setCurrent((prev) => (prev - 1 + items.length) % items.length);
    };

    const goNext = () => {
        setCurrent((prev) => (prev + 1) % items.length);
    };

    const handleTouchStart = (e) => {
        setIsPaused(true);
        touchStartXRef.current = e.touches[0].clientX;
        touchEndXRef.current = null;
    };

    const handleTouchMove = (e) => {
        touchEndXRef.current = e.touches[0].clientX;
    };

    const handleTouchEnd = () => {
        setIsPaused(false);
        if (touchStartXRef.current !== null && touchEndXRef.current !== null) {
            const diff = touchStartXRef.current - touchEndXRef.current;
            if (diff > 45) {
                goNext();
            } else if (diff < -45) {
                goPrev();
            }
        }
        touchStartXRef.current = null;
        touchEndXRef.current = null;
    };

    return (
        <section className="section achievements-events" id="achievements-events">
            <div className="container">
                <span className="section-label">Highlights</span>
                <h2 className="section-title">Achievements & Events</h2>
                <p className="section-subtitle">
                    A quick look at milestones and events from my journey.
                </p>
            </div>

            <div
                className="projects-showcase achievements-showcase animate-in"
                onMouseEnter={() => setIsPaused(true)}
                onMouseLeave={() => setIsPaused(false)}
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
            >
                    <div className="projects-slideshow">
                        {items.map((item, idx) => {
                            const isExpanded = Boolean(expandedIds[item._id]);
                            return (
                                <article
                                    key={item._id || idx}
                                    className={`project-showcase-slide ${
                                        idx === current ? "active" : ""
                                    } ${isExpanded ? "is-expanded" : ""}`}
                                    aria-hidden={idx !== current}
                                >
                                    <div className="project-showcase-bg">
                                        {item.image ? (
                                            <>
                                                {item.imageFit === "contain" && (
                                                    <img
                                                        src={item.image}
                                                        alt=""
                                                        aria-hidden="true"
                                                        className="project-showcase-bg-blur"
                                                    />
                                                )}
                                                <img
                                                    src={item.image}
                                                    alt={item.title}
                                                    className={`project-showcase-image ${
                                                        item.imageFit === "contain"
                                                            ? "project-showcase-image--contain"
                                                            : ""
                                                    }`}
                                                    style={{
                                                        objectPosition:
                                                            item.imagePosition || "center",
                                                    }}
                                                />
                                            </>
                                        ) : (
                                            <div className="achievements-image-fallback">
                                                🏆
                                            </div>
                                        )}
                                        <div
                                            className="project-showcase-scrim"
                                            aria-hidden="true"
                                        />
                                    </div>

                                    <div className="container project-overlay-container">
                                        <div
                                            className={`project-overlay-content ${
                                                isExpanded
                                                    ? "project-overlay-content--expanded"
                                                    : ""
                                            }`}
                                        >
                                            <div className="project-overlay-top">
                                                {item.type === "Achievement" ? (
                                                    <div className="winner-badge">
                                                        <span>🏆</span> Achievement
                                                    </div>
                                                ) : (
                                                    <span className="project-category-pill">
                                                        {item.type || "Event"}
                                                    </span>
                                                )}
                                                <span className="project-category-pill">
                                                    {item.date}
                                                </span>
                                                <span className="project-slide-counter">
                                                    {`${String(idx + 1).padStart(
                                                        2,
                                                        "0"
                                                    )} / ${String(items.length).padStart(
                                                        2,
                                                        "0"
                                                    )}`}
                                                </span>
                                            </div>

                                            <h3>{item.title}</h3>
                                            <p className="project-short-intro">
                                                {item.shortIntro}
                                            </p>

                                            {isExpanded && (
                                                <div className="project-expanded-details">
                                                    <p className="achievements-overlay-org">
                                                        {item.organization}
                                                    </p>
                                                    <p className="project-full-description">
                                                        {item.description}
                                                    </p>
                                                </div>
                                            )}

                                            <div className="project-expand-row">
                                                <button
                                                    type="button"
                                                    className={`project-expand-btn ${
                                                        isExpanded ? "is-expanded" : ""
                                                    }`}
                                                    onClick={() =>
                                                        toggleExpand(item._id)
                                                    }
                                                    aria-expanded={isExpanded}
                                                >
                                                    <span>
                                                        {isExpanded
                                                            ? "Hide Details"
                                                            : "Expand"}
                                                    </span>
                                                    <span
                                                        className="project-expand-icon"
                                                        aria-hidden="true"
                                                    >
                                                        {isExpanded ? "−" : "+"}
                                                    </span>
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                </article>
                            );
                        })}
                    </div>

                    <div className="projects-showcase-controls">
                        <button
                            type="button"
                            className="project-nav-btn project-nav-prev"
                            onClick={goPrev}
                            aria-label="Previous highlight"
                        >
                            ‹
                        </button>

                        <div className="projects-slide-dots">
                            {items.map((item, idx) => (
                                <button
                                    key={item._id || idx}
                                    type="button"
                                    className={`projects-dot ${
                                        idx === current ? "active" : ""
                                    }`}
                                    onClick={() => setCurrent(idx)}
                                    aria-label={`View ${item.title}`}
                                    title={item.title}
                                />
                            ))}
                        </div>

                        <button
                            type="button"
                            className="project-nav-btn project-nav-next"
                            onClick={goNext}
                            aria-label="Next highlight"
                        >
                            ›
                        </button>
                    </div>
            </div>
        </section>
    );
}

export default AchievementsEvents;
