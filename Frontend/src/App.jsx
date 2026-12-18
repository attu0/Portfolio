import React, { useState, useEffect, useMemo, useCallback } from "react";
import Preloader from "./components/Preloader";
import Navigation from "./components/Navigation";
import Hero from "./components/Hero";
import About from "./components/About";
import Projects from "./components/Projects";
import Skills from "./components/Skills";
import Experience from "./components/Experience";
import Education from "./components/Education";
import AchievementsEvents from "./components/AchievementsEvents";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";
import "./App.css";

function Starfield() {
    const count = typeof window !== "undefined" && window.innerWidth < 768 ? 36 : 75;
    const stars = useMemo(() =>
        Array.from({ length: count }).map(() => ({
            left: `${Math.random() * 100}%`,
            top: `${Math.random() * 100}%`,
            size: `${(Math.random() * 1.6 + 0.6).toFixed(2)}px`,
            delay: `${(Math.random() * 6).toFixed(2)}s`,
            duration: `${(Math.random() * 4 + 2).toFixed(2)}s`,
            opacity: (Math.random() * 0.7 + 0.3).toFixed(2),
        })),
        [count]
    );

    return (
        <div className="starfield" aria-hidden>
            {stars.map((s, i) => (
                <span
                    key={i}
                    className="star"
                    style={{
                        left: s.left,
                        top: s.top,
                        width: s.size,
                        height: s.size,
                        animationDelay: s.delay,
                        animationDuration: s.duration,
                        opacity: s.opacity,
                    }}
                />
            ))}
        </div>
    );
}

function ShootingStars() {
    const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
    const count = isMobile ? 2 : 3;
    const meteors = useMemo(
        () =>
            Array.from({ length: count }).map((_, i) => ({
                top: `${(8 + ((i * 21) % 45)).toFixed(1)}%`,
                left: `${(24 + ((i * 29) % 68)).toFixed(1)}%`,
                delay: `${(i * 3.1 + Math.random() * 1.5).toFixed(2)}s`,
                duration: `${(6.5 + i * 1.4 + Math.random() * 1.0).toFixed(2)}s`,
                length: `${Math.round(125 + (i % 3) * 24)}px`,
                isGold: i % 2 === 0,
            })),
        [count]
    );

    return (
        <div className="shooting-stars" aria-hidden="true">
            {meteors.map((m, i) => (
                <span
                    key={i}
                    className={`shooting-star ${m.isGold ? "shooting-star--gold" : ""}`}
                    style={{
                        top: m.top,
                        left: m.left,
                        width: m.length,
                        animationDelay: m.delay,
                        animationDuration: m.duration,
                    }}
                />
            ))}
        </div>
    );
}

function App() {
    const [assetsReady, setAssetsReady] = useState(false);
    const [theme, setTheme] = useState(() => {
        try {
            const saved = localStorage.getItem("portfolio-theme");
            return saved === "light" ? "light" : "dark";
        } catch {
            return "dark";
        }
    });

    useEffect(() => {
        document.documentElement.setAttribute("data-theme", theme);
        try {
            localStorage.setItem("portfolio-theme", theme);
        } catch {}

        const metaTheme = document.querySelector('meta[name="theme-color"]');
        if (metaTheme) {
            metaTheme.setAttribute("content", theme === "light" ? "#f7f6f2" : "#050608");
        }
    }, [theme]);

    const toggleTheme = useCallback(() => {
        setTheme((prev) => (prev === "dark" ? "light" : "dark"));
    }, []);

    const handlePreloadComplete = useCallback(() => {
        setAssetsReady(true);
    }, []);

    useEffect(() => {
        if (!assetsReady) return;

        const targets = Array.from(document.querySelectorAll(".animate-in"));
        if (!targets.length) return;

        if (typeof IntersectionObserver === "undefined") {
            targets.forEach((el) => el.classList.add("in-view"));
            return;
        }

        const observer = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("in-view");
                        observer.unobserve(entry.target);
                    }
                });
            },
            { threshold: 0.08, rootMargin: "0px 0px -24px 0px" }
        );

        targets.forEach((el) => {
            const rect = el.getBoundingClientRect();
            if (rect.top < window.innerHeight * 0.95) {
                el.classList.add("in-view");
            } else {
                observer.observe(el);
            }
        });

        return () => observer.disconnect();
    }, [assetsReady]);

    return (
        <>
            {!assetsReady && <Preloader onComplete={handlePreloadComplete} />}

            <div className={`app ${assetsReady ? "loaded reveal-ready" : ""}`}>
                {/* Ambient background orbs + precision grid + starfield + shooting stars */}
                <div className="ambient-bg">
                    <div className="ambient-grid" aria-hidden="true"></div>
                    <div className="orb orb-1"></div>
                    <div className="orb orb-2"></div>
                    <div className="orb orb-3"></div>

                    {/* Starfield & shooting stars: positions generated once per app load */}
                    <Starfield />
                    <ShootingStars />
                </div>

                {assetsReady && (
                    <>
                        <Navigation theme={theme} onToggleTheme={toggleTheme} />
                        <main>
                            <Hero />
                            <About />
                            <Skills />
                            <Experience />
                            <AchievementsEvents />
                            <Projects />
                            <Education />
                            <Testimonials />
                            <Contact />
                        </main>
                        <Footer />
                    </>
                )}
            </div>
        </>
    );
}

export default App;
