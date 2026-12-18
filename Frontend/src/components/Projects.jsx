import React, { useState, useEffect, useRef } from "react";

const projects = [
  {
    _id: "1",
    title: "Disease Diagnosis Treatment Rover",
    shortIntro:
      "All-terrain tracked rover with 3-DOF arm for autonomous crop disease treatment.",
    description:
      "Led development of a tracked all-terrain rover integrating a 3-DOF robotic arm, spraying mechanism, Pi Camera, LiDAR, MPU6050, and depth cameras for crop monitoring, obstacle avoidance, and targeted disease treatment. Combined robotics, computer vision, and autonomous systems into an integrated agricultural platform.",
    technologies: [
      "ROS2",
      "Arduino Mega",
      "Python",
      "LiDAR",
      "Computer Vision",
      "Depth Camera",
      "Fusion 360",
    ],
    githubUrl: "https://github.com/attu0/Spartan",
    liveUrl: null,
    mediaUrl: "https://drive.google.com/",
    image: "/Spartan.jpeg",
    imagePosition: "center",
    imageFit: "contain",
    isWinner: true,
  },

  {
    _id: "2",
    title: "Benzene — Autonomous Diff-Drive Robot",
    shortIntro:
      "ROS 2 autonomous mobile robot with SLAM, Nav2, and AprilTag docking.",
    description:
      "Built a complete ROS2 autonomous mobile-robot stack with SLAM, AMCL, Nav2, AprilTag-based docking, and frontier-based exploration. Validated autonomous navigation and localization in Gazebo before deploying the system to real hardware, with custom messages and system-level integration tests.",
    technologies: [
      "ROS2",
      "C++",
      "Python",
      "Nav2",
      "Gazebo",
      "SLAM",
      "AMCL",
      "AprilTag",
      "Raspberry Pi",
      "Arduino Uno",
      "Docker",
    ],
    githubUrl: "https://github.com/attu0/benzene",
    liveUrl: "https://benzene-site.vercel.app/",
    mediaUrl: "https://drive.google.com/",
    image: "/BenzeneNew.jpeg",
    imagePosition: "center",
    isWinner: true,
  },

  {
    _id: "4",
    title: "PCB Generating Pipeline",
    shortIntro:
      "Automated Python pipeline turning natural language into manufacturable PCBs.",
    description:
      "Designed and implemented an automated PCB generation pipeline that converts natural-language requirements into manufacturable board layouts. Built Python-based automation for component placement, routing optimization, and design-rule checks to reduce manual effort and accelerate PCB prototyping.",
    technologies: [
      "Python",
      "Automation",
      "PCB Design",
      "Electronics",
      "AI",
    ],
    githubUrl: "https://github.com/attu0/Elmaze.git",
    liveUrl: null,
    mediaUrl: "https://drive.google.com/",
    image: "/pcb.png",
    imagePosition: "center",
    isWinner: true,
  },

  {
    _id: "3",
    title: "Plant Disease Detection | Crop Care",
    shortIntro:
      "CNN-powered plant disease classifier (98% accuracy) with FastAPI & React.",
    description:
      "Developed an end-to-end CNN-based plant disease classification system achieving 98% accuracy on a 16GB dataset. Built a FastAPI backend for model serving and a React interface for image upload, real-time prediction visualization, and natural remedy recommendations.",
    technologies: [
      "Python",
      "TensorFlow",
      "CNN",
      "FastAPI",
      "React",
      "Computer Vision",
    ],
    githubUrl: "https://github.com/attu0/Plant-Disease-Detection",
    liveUrl: "https://plant-disease-detection-bay.vercel.app/",
    mediaUrl: "https://drive.google.com/",
    image: "/image.png",
    imagePosition: "center",
    isWinner: false,
  },

  {
    _id: "5",
    title: "FANUC LR Mate 200iD — Arm Motion Planning",
    shortIntro:
      "Collision-aware 6-DOF industrial manipulator motion planning in ROS 2 & MoveIt2.",
    description:
      "Built a ROS2 and MoveIt2 motion-planning simulation for the FANUC LR Mate 200iD using the official robot description package. Configured collision-aware motion planning for a 6-DOF industrial manipulator in RViz, extending the project portfolio into industrial robot kinematics and motion planning.",
    technologies: [
      "ROS2",
      "MoveIt2",
      "RViz2",
      "URDF",
      "SDF",
      "Motion Planning",
      "Robot Kinematics",
    ],
    githubUrl: "https://github.com/attu0/fanuc_ws",
    liveUrl: null,
    mediaUrl: "https://drive.google.com/",
    image: "/fanuc_ws.png",
    imagePosition: "center",
    imageFit: "contain",
    isWinner: false,
  },

  {
    _id: "6",
    title: "Yahboom ROSMaster — Mecanum Robot Simulation & Navigation",
    shortIntro:
      "Modular ROS 2 holonomic mecanum-drive simulation and Nav2 navigation stack.",
    description:
      "Set up a modular ROS2 workspace for the Yahboom ROSMaster mecanum-wheeled robot with dedicated description, Gazebo simulation, bringup, localization, and navigation packages. Developed a custom mecanum drive controller to enable holonomic motion and autonomous navigation in simulation.",
    technologies: [
      "ROS2",
      "Gazebo",
      "Nav2",
      "URDF",
      "ros2_control",
      "Mecanum Drive",
      "Autonomous Navigation",
    ],
    githubUrl: "https://github.com/attu0/yahboom",
    liveUrl: null,
    mediaUrl: "https://drive.google.com/",
    image: "/yahboom.png",
    imagePosition: "center",
    imageFit: "contain",
    isWinner: false,
  },
];

const projectEmojis = ["🛒", "💬", "📋", "🎨", "📊", "🔧"];

const featuredProjects = projects.filter((p) => p.isWinner);
const otherProjects = projects.filter((p) => !p.isWinner);

function ProjectOverlayContent({
  project,
  slideCounter,
  expanded,
  onToggleExpand,
}) {
  return (
    <div
      className={`project-overlay-content ${
        expanded ? "project-overlay-content--expanded" : ""
      }`}
    >
      <div className="project-overlay-top">
        {project.isWinner ? (
          <div className="winner-badge">
            <span>🏆</span> Featured Winner
          </div>
        ) : (
          <span className="project-category-pill">Engineering Project</span>
        )}
        {slideCounter && (
          <span className="project-slide-counter">{slideCounter}</span>
        )}
      </div>

      <h3>{project.title}</h3>
      <p className="project-short-intro">{project.shortIntro}</p>

      {expanded && (
        <div className="project-expanded-details">
          <p className="project-full-description">{project.description}</p>

          <div className="project-tech">
            {project.technologies.map((tech) => (
              <span key={tech}>{tech}</span>
            ))}
          </div>

          <div className="project-links">
            {project.mediaUrl && (
              <a
                href={project.mediaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link-watch"
              >
                Watch More
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link-github"
              >
                GitHub
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="project-link-live"
              >
                Site
              </a>
            )}
          </div>
        </div>
      )}

      <div className="project-expand-row">
        <button
          type="button"
          className={`project-expand-btn ${expanded ? "is-expanded" : ""}`}
          onClick={onToggleExpand}
          aria-expanded={expanded}
        >
          <span>{expanded ? "Hide Details" : "Expand"}</span>
          <span className="project-expand-icon" aria-hidden="true">
            {expanded ? "−" : "+"}
          </span>
        </button>
      </div>
    </div>
  );
}

function Projects() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const [showMore, setShowMore] = useState(false);
  const [expandedIds, setExpandedIds] = useState({});
  const timerRef = useRef(null);
  const touchStartXRef = useRef(null);
  const touchEndXRef = useRef(null);

  const activeFeatured = featuredProjects[current];
  const isCurrentExpanded = Boolean(
    activeFeatured && expandedIds[activeFeatured._id]
  );

  const toggleExpand = (id) => {
    setExpandedIds((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  useEffect(() => {
    if (isPaused || isCurrentExpanded || featuredProjects.length <= 1) return;
    timerRef.current = setInterval(() => {
      setCurrent((prev) => (prev + 1) % featuredProjects.length);
    }, 5200);
    return () => clearInterval(timerRef.current);
  }, [isPaused, isCurrentExpanded]);

  const goPrev = () => {
    setCurrent(
      (prev) => (prev - 1 + featuredProjects.length) % featuredProjects.length
    );
  };

  const goNext = () => {
    setCurrent((prev) => (prev + 1) % featuredProjects.length);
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
    <section className="section projects" id="projects">
      <div className="container">
        <span className="section-label">Portfolio</span>

        <h2 className="section-title">Featured Projects</h2>

        <p className="section-subtitle">
          A selection of robotics, autonomous systems, AI, and engineering
          projects focused on building intelligent systems from simulation to
          real-world hardware.
        </p>
      </div>

      {/* Full-Screen Feathered Featured Projects Slideshow */}
      <div
        className="projects-showcase animate-in in-view"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
          <div className="projects-slideshow">
            {featuredProjects.map((project, idx) => {
              const isExpanded = Boolean(expandedIds[project._id]);
              return (
                <article
                  key={project._id}
                  className={`project-showcase-slide ${
                    idx === current ? "active" : ""
                  } ${isExpanded ? "is-expanded" : ""}`}
                  aria-hidden={idx !== current}
                >
                  <div className="project-showcase-bg">
                    {project.image ? (
                      <>
                        {project.imageFit === "contain" && (
                          <img
                            src={project.image}
                            alt=""
                            aria-hidden="true"
                            className="project-showcase-bg-blur"
                          />
                        )}
                        <img
                          src={project.image}
                          alt={project.title}
                          className={`project-showcase-image ${
                            project.imageFit === "contain"
                              ? "project-showcase-image--contain"
                              : ""
                          }`}
                          style={{
                            objectPosition: project.imagePosition || "center",
                          }}
                        />
                      </>
                    ) : (
                      <div className="project-image-placeholder">
                        {projectEmojis[idx % projectEmojis.length]}
                      </div>
                    )}
                    <div className="project-showcase-scrim" aria-hidden="true" />
                  </div>

                  <div className="container project-overlay-container">
                    <ProjectOverlayContent
                      project={project}
                      slideCounter={`${String(idx + 1).padStart(
                        2,
                        "0"
                      )} / ${String(featuredProjects.length).padStart(2, "0")}`}
                      expanded={isExpanded}
                      onToggleExpand={() => toggleExpand(project._id)}
                    />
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
              aria-label="Previous project"
            >
              ‹
            </button>

            <div className="projects-slide-dots">
              {featuredProjects.map((project, idx) => (
                <button
                  key={project._id}
                  type="button"
                  className={`projects-dot ${idx === current ? "active" : ""}`}
                  onClick={() => setCurrent(idx)}
                  aria-label={`View ${project.title}`}
                  title={project.title}
                />
              ))}
            </div>

            <button
              type="button"
              className="project-nav-btn project-nav-next"
              onClick={goNext}
              aria-label="Next project"
            >
              ›
            </button>
          </div>
        </div>

      <div className="container">
        {/* Explore More Toggle */}
        <div className="projects-explore-bar">
          <button
            type="button"
            className={`btn-outline projects-explore-btn ${
              showMore ? "expanded" : ""
            }`}
            onClick={() => setShowMore((prev) => !prev)}
            aria-expanded={showMore}
            aria-controls="more-projects-list"
          >
            <span>
              {showMore
                ? "Show Fewer Projects"
                : `Explore More Projects (${otherProjects.length})`}
            </span>
            <span className="projects-explore-arrow" aria-hidden="true">
              {showMore ? "↑" : "↓"}
            </span>
          </button>
        </div>

        {/* Expanded Other Projects (Large Overlay Cards) */}
        {showMore && (
          <div className="projects-more-list" id="more-projects-list">
            {otherProjects.map((project, idx) => {
              const isExpanded = Boolean(expandedIds[project._id]);
              return (
                <article
                  key={project._id}
                  className={`project-overlay-card animate-in in-view ${
                    isExpanded ? "is-expanded" : ""
                  }`}
                  style={{ animationDelay: `${idx * 0.1}s` }}
                >
                  <div className="project-showcase-bg">
                    {project.image ? (
                      <>
                        {project.imageFit === "contain" && (
                          <img
                            src={project.image}
                            alt=""
                            aria-hidden="true"
                            className="project-showcase-bg-blur"
                          />
                        )}
                        <img
                          src={project.image}
                          alt={project.title}
                          className={`project-showcase-image ${
                            project.imageFit === "contain"
                              ? "project-showcase-image--contain"
                              : ""
                          }`}
                          loading="lazy"
                          style={{
                            objectPosition: project.imagePosition || "center",
                          }}
                        />
                      </>
                    ) : (
                      <div className="project-image-placeholder">
                        {projectEmojis[idx % projectEmojis.length]}
                      </div>
                    )}
                    <div className="project-showcase-scrim" aria-hidden="true" />
                  </div>

                  <ProjectOverlayContent
                    project={project}
                    expanded={isExpanded}
                    onToggleExpand={() => toggleExpand(project._id)}
                  />
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

export default Projects;