import React, { useState, useEffect, useRef } from "react";

const slides = [
  {
    id: "about-1",
    title: "Me On Mic",
    shortIntro:
      "Mechatronics Engineer building ROS 2 autonomous systems, computer vision, and Physical AI.",
    image: "/meonmike.png",
    imagePosition: "center 18%",
    imageFit: "contain",
  },
  {
    id: "about-2",
    title: "Quantum 2k26 Showcase",
    shortIntro:
      "Designing patent-filed robotic rovers and deploying open-source AI pipelines.",
    image: "/quantum2k26.jpeg",
    imagePosition: "center 25%",
    imageFit: "contain",
  },
  {
    id: "about-3",
    title: "Summer School at IISc",
    shortIntro:
      "Exploring advanced computing and research-driven robotics at IISc Bengaluru.",
    image: "/img.png",
    imagePosition: "center 25%",
    imageFit: "contain",
  },
  {
    id: "about-4",
    title: "Disease Diagnosis Treatment Rover",
    shortIntro:
      "Thriving at the intersection of embedded hardware, intelligence, and real-world impact.",
    image: "/Spartan.jpeg",
    imagePosition: "center",
    imageFit: "contain",
  },
];

function About() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [expandedIds, setExpandedIds] = useState({});
  const timerRef = useRef(null);
  const touchStartXRef = useRef(null);
  const touchEndXRef = useRef(null);

  const activeSlide = slides[current];
  const isCurrentExpanded = Boolean(activeSlide && expandedIds[activeSlide.id]);

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  useEffect(() => {
    if (isPaused || isCurrentExpanded || slides.length <= 1) return;
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % slides.length);
    }, 4500);
    return () => clearInterval(timerRef.current);
  }, [isPaused, isCurrentExpanded]);

  const goPrev = () => {
    setCurrent((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goNext = () => {
    setCurrent((prev) => (prev + 1) % slides.length);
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
    <section className="section about" id="about">
      <div className="container">
        <span className="section-label">About Me</span>
        <h2 className="section-title">
          Building Machines That See, Think & Act
        </h2>
        <p className="section-subtitle">
          Mechatronics engineering across ROS 2 autonomy, computer vision, and embedded AI.
        </p>
      </div>

      {/* Full-Screen Feathered Image Slideshow */}
      <div
        className="projects-showcase about-showcase animate-in"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
          <div className="projects-slideshow">
            {slides.map((slide, idx) => {
              const isExpanded = Boolean(expandedIds[slide.id]);
              return (
                <article
                  key={slide.id}
                  className={`project-showcase-slide ${
                    idx === current ? "active" : ""
                  } ${isExpanded ? "is-expanded" : ""}`}
                  aria-hidden={idx !== current}
                >
                  <div className="project-showcase-bg">
                    {slide.image ? (
                      <>
                        {slide.imageFit === "contain" && (
                          <img
                            src={slide.image}
                            alt=""
                            aria-hidden="true"
                            className="project-showcase-bg-blur"
                          />
                        )}
                        <img
                          src={slide.image}
                          alt={slide.title}
                          className={`project-showcase-image ${
                            slide.imageFit === "contain"
                              ? "project-showcase-image--contain"
                              : ""
                          }`}
                          style={{
                            objectPosition: slide.imagePosition || "center",
                          }}
                        />
                      </>
                    ) : (
                      <div className="about-slide-placeholder">
                        <span className="about-slide-title">{slide.title}</span>
                      </div>
                    )}
                    <div className="project-showcase-scrim" aria-hidden="true" />
                  </div>

                  <div className="container project-overlay-container">
                    <div
                      className={`project-overlay-content ${
                        isExpanded ? "project-overlay-content--expanded" : ""
                      }`}
                    >
                      <div className="project-overlay-top">
                        <span className="project-category-pill">{slide.title}</span>
                        <span className="project-slide-counter">
                          {`${String(idx + 1).padStart(2, "0")} / ${String(
                            slides.length
                          ).padStart(2, "0")}`}
                        </span>
                      </div>

                      <h3>Atharv Mudse</h3>
                      <p className="project-short-intro">{slide.shortIntro}</p>

                      {isExpanded && (
                        <div className="project-expanded-details">
                          <p className="project-full-description">
                            I’m a Mechatronics Engineer with a strong foundation in
                            robotics, AI, and system design. My work spans
                            ROS2-based autonomous navigation, computer vision,
                            embedded platforms, and scalable AI systems.
                          </p>
                          <p className="project-full-description">
                            Whether it's developing a patent-filed robotic rover,
                            optimizing navigation algorithms, or deploying
                            open-source LLM pipelines, I thrive at the intersection
                            of hardware, intelligence, and impact.
                          </p>
                        </div>
                      )}

                      <div className="project-expand-row">
                        <button
                          type="button"
                          className={`project-expand-btn ${
                            isExpanded ? "is-expanded" : ""
                          }`}
                          onClick={() => toggleExpand(slide.id)}
                          aria-expanded={isExpanded}
                        >
                          <span>{isExpanded ? "Hide Details" : "Expand"}</span>
                          <span className="project-expand-icon" aria-hidden="true">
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
              aria-label="Previous about slide"
            >
              ‹
            </button>

            <div className="projects-slide-dots">
              {slides.map((slide, idx) => (
                <button
                  key={slide.id}
                  type="button"
                  className={`projects-dot ${idx === current ? "active" : ""}`}
                  onClick={() => setCurrent(idx)}
                  aria-label={`View ${slide.title}`}
                  title={slide.title}
                />
              ))}
            </div>

            <button
              type="button"
              className="project-nav-btn project-nav-next"
              onClick={goNext}
              aria-label="Next about slide"
            >
              ›
            </button>
          </div>
      </div>

      <div className="container">
        <div className="about-stats animate-in">
          <div className="stat-card">
            <div className="stat-number">9.10</div>
            <div className="stat-label">CGPA</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">4+</div>
            <div className="stat-label">Robotics Projects</div>
          </div>
          <div className="stat-card">
            <div className="stat-number">3</div>
            <div className="stat-label">Patent Filed</div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;
