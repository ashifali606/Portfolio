import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import IntroSequence from "./IntroSequence";
import ProfileDetails from "./ProfileDetails";

function Home({ isAudioDisabled = false, setIsAudioDisabled }) {
  const [view, setView] = useState("intro"); // "intro" | "about"
  const [introPhase, setIntroPhase] = useState("gate"); // "gate" | "intro" | "name"
  const [activeNav, setActiveNav] = useState("about");
  const touchStartYRef = useRef(null);

  const openAbout = (section = "about") => {
    setActiveNav(section);
    setView("about");
  };

  const backToIntro = () => {
    setActiveNav("home");
    setView("intro");
  };

  // Only allow scroll-to-about when user is on the "I'm Mohammed Ashif Ali N.P" phase
  useEffect(() => {
    if (view !== "intro" || introPhase !== "name") return undefined;

    const handleWheel = (e) => {
      if (e.deltaY > 30) {
        openAbout("about");
      }
    };

    const handleTouchStart = (e) => {
      touchStartYRef.current = e.touches[0]?.clientY ?? null;
    };

    const handleTouchEnd = (e) => {
      if (touchStartYRef.current === null) return;
      const endY = e.changedTouches[0]?.clientY ?? touchStartYRef.current;
      if (touchStartYRef.current - endY > 50) {
        openAbout("about");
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
        {view === "intro" ? (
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
                if (introPhase === "name") openAbout("about");
              }}
            />
          </motion.div>
        ) : (
          <motion.div
            key="about"
            initial={{ opacity: 0, scale: 1.06 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.94 }}
            transition={{ duration: 1.15, ease: [0.16, 1, 0.3, 1] }}
            className="h-full w-full overflow-y-auto bg-[#05070c]"
          >
            <ProfileDetails
              activeNav={activeNav}
              setActiveNav={setActiveNav}
              onBack={backToIntro}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}

export default Home;
