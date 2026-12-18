import React, { useState, useEffect } from "react";
import { FaDownload } from "react-icons/fa";

const HERO_ROLES = [
  "Mechatronics Engineer",
  "ROS 2 & Autonomous Systems",
  "Robotics & Physical AI",
];

function Hero() {
  const [imgError, setImgError] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayedRole, setDisplayedRole] = useState(HERO_ROLES[0]);
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const currentFull = HERO_ROLES[roleIndex];
    let timeoutId;

    if (!isDeleting && displayedRole === currentFull) {
      timeoutId = setTimeout(() => setIsDeleting(true), 2400);
    } else if (isDeleting && displayedRole === "") {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % HERO_ROLES.length);
    } else {
      const speed = isDeleting ? 32 : 58;
      timeoutId = setTimeout(() => {
        const nextLength = displayedRole.length + (isDeleting ? -1 : 1);
        setDisplayedRole(currentFull.slice(0, nextLength));
      }, speed);
    }

    return () => clearTimeout(timeoutId);
  }, [displayedRole, isDeleting, roleIndex]);

  return (
    <section className="hero" id="hero">
      <div className="container hero-layout">
        <div className="hero-content">
          <div className="hero-greeting">
            <span className="line"></span>
            <span className="hero-greeting-text">Hello, I'm</span>
          </div>
          <h1 className="hero-name">
            <span className="gradient-text" data-text="Atharv">
              Atharv
            </span>
          </h1>
          <p className="hero-tagline" aria-live="polite">
            <span className="hero-tagline-text">{displayedRole}</span>
            <span className="hero-cursor" aria-hidden="true"></span>
          </p>
          <p className="hero-description">
            Turning algorithms into autonomous reality.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="btn-primary" id="hero-cta-projects">
              View My Work
            </a>

            <a href="#contact" className="btn-outline" id="hero-cta-contact">
              Get In Touch
            </a>
            <a
              href="https://docs.google.com/document/d/1tyGGb3Ps3Yif9oUb7beHYO4jmDaEUHc2/export?format=pdf"
              className="btn-outline"
              id="hero-cta-resume"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaDownload className="download-icon" />
              Resume
            </a>

            <a
              href="https://docs.google.com/document/d/1FO4D3HenDQzSuCUJ2kL94boewdREj_gS-WVrl9RCq0Y/export?format=pdf"
              className="btn-primary"
              id="hero-cta-cv"
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaDownload className="download-icon" />
              CV
            </a>
          </div>
        </div>
        <div className="hero-image-wrapper">
          <div className="hero-orbit-ring" aria-hidden="true"></div>
          <div className="hero-orbit-ring hero-orbit-ring-2" aria-hidden="true"></div>
          <div className="hero-image-circle">
            {!imgError ? (
              <img
                src="/profile2.jpg"
                alt="Atharv Mudse"
                onError={() => setImgError(true)}
              />
            ) : (
              <div className="hero-image-fallback">AM</div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default Hero;
