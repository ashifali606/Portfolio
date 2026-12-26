import React, { useEffect, useRef, useState } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
} from "framer-motion";
import IntroSequence from "./IntroSequence";
import ProfileDetails from "./ProfileDetails";
import SkillsGalaxy from "./SkillsGalaxy";
import ProjectsShowcase from "./ProjectsShowcase";

function StackedPortfolioFlow({ initialSection = "about", onNavigate }) {
  const scrollContainerRef = useRef(null);
  const trackRef = useRef(null);
  const [activeNav, setActiveNav] = useState(initialSection);
  const [isProjectsActive, setIsProjectsActive] = useState(
    initialSection === "projects"
  );

  // Track scroll across About (0) -> Skills (0.5) -> Projects (1)
  const { scrollYProgress } = useScroll({
    container: scrollContainerRef,
    target: trackRef,
    offset: ["start start", "end end"],
  });

  // 1) About recedes into the background
  const aboutScale = useTransform(scrollYProgress, [0, 0.42], [1, 0.9]);
  const aboutOpacity = useTransform(scrollYProgress, [0, 0.45], [1, 0.3]);
  const aboutBlur = useTransform(
    scrollYProgress,
    [0, 0.42],
    ["blur(0px)", "blur(6px)"]
  );

  // 2) Skills rises up from bottom (0 -> 0.48), then dims slightly as Projects enters
  const skillsY = useTransform(scrollYProgress, [0.03, 0.48], ["100%", "0%"]);
  const skillsScale = useTransform(scrollYProgress, [0.52, 0.96], [1, 0.92]);
  const skillsOpacity = useTransform(scrollYProgress, [0.52, 0.96], [1, 0.35]);

  // 3) Projects slides in from the RIGHT side (0.52 -> 0.98)
  const projectsX = useTransform(scrollYProgress, [0.52, 0.98], ["100%", "0%"]);

  // Floating "SKILLS" leaf during About -> Skills
  const leafOpacity = useTransform(
    scrollYProgress,
    [0.06, 0.14, 0.38, 0.46],
    [0, 1, 1, 0]
  );
  const leafY = useTransform(scrollYProgress, [0.06, 0.46], ["4vh", "36vh"]);
  const leafX = useTransform(
    scrollYProgress,
    [0.06, 0.2, 0.34, 0.46],
    ["0vw", "7vw", "-6vw", "0vw"]
  );
  const leafRotate = useTransform(
    scrollYProgress,
    [0.06, 0.2, 0.34, 0.46],
    [0, 14, -10, 0]
  );
  const leafScale = useTransform(
    scrollYProgress,
    [0.06, 0.26, 0.46],
    [0.55, 1.35, 1]
  );

  // Sync navbar underline and Projects drop trigger with scroll position
  useEffect(() => {
    const unsubscribe = scrollYProgress.on("change", (value) => {
      if (value >= 0.72) setActiveNav("projects");
      else if (value >= 0.26) setActiveNav("skills");
      else setActiveNav("about");

      setIsProjectsActive(value >= 0.54);
    });
    return () => unsubscribe();
  }, [scrollYProgress]);

  // Jump cleanly if opened on a specific section
  useEffect(() => {
    const el = scrollContainerRef.current;
    if (!el) return;
    const h = el.clientHeight;
    if (initialSection === "projects") {
      el.scrollTo({ top: h * 2, behavior: "auto" });
      setActiveNav("projects");
      setIsProjectsActive(true);
    } else if (initialSection === "skills") {
      el.scrollTo({ top: h, behavior: "auto" });
      setActiveNav("skills");
      setIsProjectsActive(false);
    } else {
      el.scrollTo({ top: 0, behavior: "auto" });
      setActiveNav("about");
      setIsProjectsActive(false);
    }
  }, [initialSection]);

  const handleStackedNavigate = (sectionId) => {
    const el = scrollContainerRef.current;
    const h = el?.clientHeight || window.innerHeight;
    if (sectionId === "about" && el) {
      el.scrollTo({ top: 0, behavior: "smooth" });
      setActiveNav("about");
      return;
    }
    if (sectionId === "skills" && el) {
      el.scrollTo({ top: h, behavior: "smooth" });
      setActiveNav("skills");
      return;
    }
    if (sectionId === "projects" && el) {
      el.scrollTo({ top: h * 2, behavior: "smooth" });
      setActiveNav("projects");
      setIsProjectsActive(true);
      return;
    }
    onNavigate(sectionId);
  };

  return (
    <div
      ref={scrollContainerRef}
      className="h-[100dvh] w-full overflow-y-auto bg-[#04060d]"
    >
      {/* 300dvh track drives About -> Skills -> Projects */}
      <div ref={trackRef} className="relative h-[300dvh] w-full">
        <div className="sticky top-0 h-[100dvh] w-full overflow-hidden">
          {/* Layer 1: About */}
          <motion.div
            style={{
              scale: aboutScale,
              opacity: aboutOpacity,
              filter: aboutBlur,
            }}
            className="absolute inset-0 z-10 h-full w-full overflow-y-auto bg-[#05070c]"
          >
            <ProfileDetails
              activeNav={activeNav}
              setActiveNav={handleStackedNavigate}
              onBack={() => onNavigate("home")}
            />
          </motion.div>

          {/* Layer 2: Skills rising from bottom */}
          <motion.div
            style={{
              y: skillsY,
              scale: skillsScale,
              opacity: skillsOpacity,
            }}
            className="absolute inset-0 z-20 h-full w-full overflow-y-auto bg-[#04060d] shadow-[0_-24px_80px_rgba(0,0,0,0.9)]"
          >
            <SkillsGalaxy
              activeNav={activeNav}
              onNavigate={handleStackedNavigate}
            />
          </motion.div>

          {/* Layer 3: Projects sliding in from the RIGHT */}
          <motion.div
            style={{ x: projectsX }}
            className="absolute inset-0 z-30 h-full w-full overflow-y-auto bg-[#0e0b09] shadow-[-24px_0_80px_rgba(0,0,0,0.9)]"
          >
            <ProjectsShowcase
              activeNav={activeNav}
              onNavigate={handleStackedNavigate}
              isInView={isProjectsActive}
            />
          </motion.div>

          {/* Floating "SKILLS" Leaf from Navbar */}
          <motion.div
            aria-hidden="true"
            style={{
              opacity: leafOpacity,
              y: leafY,
              x: leafX,
              rotate: leafRotate,
              scale: leafScale,
            }}
            className="pointer-events-none fixed left-1/2 top-0 z-40 -translate-x-1/2"
          >
            <span className="inline-flex items-center gap-2 rounded-full border border-cyan-300/60 bg-black/70 px-6 py-2 text-lg font-extrabold uppercase tracking-[0.35em] text-cyan-200 shadow-[0_0_35px_rgba(34,211,238,0.45)] backdrop-blur-xl sm:text-2xl">
              SKILLS
            </span>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

function Home({ isAudioDisabled = false, setIsAudioDisabled }) {
  const [view, setView] = useState("intro"); // "intro" | "about" | "skills" | "projects" | "contact"
  const [introPhase, setIntroPhase] = useState("gate"); // "gate" | "intro" | "name"
  const [stackedTarget, setStackedTarget] = useState("about");
  const touchStartYRef = useRef(null);

  const handleNavigate = (sectionId) => {
    if (sectionId === "home") {
      setView("intro");
      return;
    }
    if (
      sectionId === "about" ||
      sectionId === "skills" ||
      sectionId === "projects"
    ) {
      setStackedTarget(sectionId);
      setView("about");
      return;
    }
    setView(sectionId);
  };

  // Only allow scroll-to-about when user is on the "I'm Mohammed Ashif Ali N.P" phase
  useEffect(() => {
    if (view !== "intro" || introPhase !== "name") return undefined;

    const handleWheel = (e) => {
      if (e.deltaY > 30) {
        setStackedTarget("about");
        setView("about");
      }
    };

    const handleTouchStart = (e) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const handleTouchEnd = (e) => {
      if (touchStartYRef.current === null) return;
      const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
      if (touchStartYRef.current - endY > 50) {
        setStackedTarget("about");
        setView("about");
      }
      touchStartYRef.current = null;
    };

    window.addEventListener("wheel", handleWheel, { passive: true });
    window.addEventListener("touchstart", handleTouchStart, { passive: true });
    window.addEventListener("touchend", handleTouchEnd, { passive: true });

    return () => {
      window.removeEventListener("wheel", handleWheel);
      window.removeEventListener("touchstart", handleTouchStart);
      window.removeEventListener("touchend", handleTouchEnd);
    };
  }, [view, introPhase]);

  return (
    <main
      className="relative h-[100dvh] w-full overflow-hidden bg-black text-white"
      style={{ perspective: "1400px" }}
    >
      <AnimatePresence mode="wait">
        {view === "intro" && (
          <motion.div
            key="intro"
            initial={{ opacity: 1, scale: 1 }}
            exit={{
              scale: 0.35,
              opacity: 0,
              rotateX: 12,
              filter: "blur(8px)",
            }}
            transition={{ duration: 1.25, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full"
            style={{ transformStyle: "preserve-3d" }}
          >
            <IntroSequence
              isAudioDisabled={isAudioDisabled}
              setIsAudioDisabled={setIsAudioDisabled}
              onPhaseChange={setIntroPhase}
              onScrollDown={() => {
                if (introPhase === "name") {
                  setStackedTarget("about");
                  setView("about");
                }
              }}
            />
          </motion.div>
        )}

        {(view === "about" || view === "skills" || view === "projects") && (
          <motion.div
            key="stacked-portfolio-flow"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 1.05, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full"
          >
            <StackedPortfolioFlow
              initialSection={stackedTarget}
              onNavigate={handleNavigate}
            />
          </motion.div>
        )}

        {view === "contact" && (
          <motion.div
            key="contact"
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="flex h-full w-full flex-col items-center justify-center gap-4 bg-[#05070c] px-6 text-center"
          >
            <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">
              Contact
            </p>
            <h2 className="text-3xl font-bold text-white">Contact Section</h2>
            <div className="mt-2 flex gap-3">
              <button
                type="button"
                onClick={() => handleNavigate("about")}
                className="cursor-pointer rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs uppercase tracking-wider text-white hover:border-cyan-400/60"
              >
                About
              </button>
              <button
                type="button"
                onClick={() => handleNavigate("projects")}
                className="cursor-pointer rounded-full border border-cyan-400/40 bg-cyan-500/10 px-4 py-2 text-xs uppercase tracking-wider text-cyan-200 hover:bg-cyan-500/20"
              >
                Projects
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default Home;
