import React, { useState, useEffect } from "react";
import { FaSun, FaMoon } from "react-icons/fa";

const NAV_ITEMS = [
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "achievements-events", label: "Achievements" },
    { id: "projects", label: "Projects" },
    { id: "education", label: "Education" },
    { id: "testimonials", label: "Testimonials" },
    { id: "contact", label: "Contact" },
];

function Navigation({ theme = "dark", onToggleTheme }) {
    const [scrolled, setScrolled] = useState(false);
    const [scrollProgress, setScrollProgress] = useState(0);
    const [activeSection, setActiveSection] = useState("");
    const [menuOpen, setMenuOpen] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            const y = window.scrollY;
            setScrolled(y > 50);

            const docHeight =
                document.documentElement.scrollHeight - window.innerHeight;
            setScrollProgress(
                docHeight > 0 ? Math.min(100, Math.max(0, (y / docHeight) * 100)) : 0
            );

            let current = "";
            for (const item of NAV_ITEMS) {
                const section = document.getElementById(item.id);
                if (section) {
                    const rect = section.getBoundingClientRect();
                    if (rect.top <= 160 && rect.bottom > 120) {
                        current = item.id;
                    }
                }
            }
            setActiveSection(current);
        };

        handleScroll();
        window.addEventListener("scroll", handleScroll, { passive: true });
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useEffect(() => {
        const handleResize = () => {
            if (window.innerWidth > 968) {
                setMenuOpen(false);
            }
        };

        const handleEsc = (event) => {
            if (event.key === "Escape") {
                setMenuOpen(false);
            }
        };

        window.addEventListener("resize", handleResize);
        window.addEventListener("keydown", handleEsc);

        return () => {
            window.removeEventListener("resize", handleResize);
            window.removeEventListener("keydown", handleEsc);
        };
    }, []);

    useEffect(() => {
        document.body.style.overflow = menuOpen ? "hidden" : "";
        return () => {
            document.body.style.overflow = "";
        };
    }, [menuOpen]);

    const handleLinkClick = () => setMenuOpen(false);

    return (
        <nav className={`navbar ${scrolled ? "scrolled" : ""}`} id="navbar">
            <div
                className="nav-progress-bar"
                style={{ width: `${scrollProgress}%` }}
                aria-hidden="true"
            />
            <div className="container">
                <a href="#" className="nav-logo" onClick={handleLinkClick}>
                    &lt;Atharv Mudse/&gt;
                </a>
                <ul className={`nav-links ${menuOpen ? "open" : ""}`} id="nav-menu">
                    {NAV_ITEMS.map((item) => (
                        <li key={item.id}>
                            <a
                                href={`#${item.id}`}
                                className={activeSection === item.id ? "active" : ""}
                                onClick={handleLinkClick}
                            >
                                {item.label}
                            </a>
                        </li>
                    ))}
                </ul>
                <div className="nav-controls">
                    <button
                        type="button"
                        className="theme-toggle"
                        onClick={onToggleTheme}
                        aria-label={
                            theme === "dark"
                                ? "Switch to light mode"
                                : "Switch to dark mode"
                        }
                        title={
                            theme === "dark"
                                ? "Switch to light mode"
                                : "Switch to dark mode"
                        }
                        id="theme-toggle"
                    >
                        {theme === "dark" ? (
                            <FaSun aria-hidden="true" />
                        ) : (
                            <FaMoon aria-hidden="true" />
                        )}
                    </button>
                    <button
                        className={`nav-toggle ${menuOpen ? "open" : ""}`}
                        onClick={() => setMenuOpen(!menuOpen)}
                        aria-label="Toggle navigation"
                        aria-expanded={menuOpen}
                        aria-controls="nav-menu"
                        id="nav-toggle"
                    >
                        <span className="bar bar-1"></span>
                        <span className="bar bar-2"></span>
                        <span className="bar bar-3"></span>
                    </button>
                </div>
            </div>
            {/* Backdrop overlay for mobile menu */}
            <div
                className={`nav-backdrop ${menuOpen ? "open" : ""}`}
                onClick={() => setMenuOpen(false)}
                aria-hidden="true"
            />
        </nav>
    );
}

export default Navigation;
