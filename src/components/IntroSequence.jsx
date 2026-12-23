import React, { useEffect, useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";

const MOBILE_BREAKPOINT = 768;

function useIsMobile() {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== "undefined" ? window.innerWidth < MOBILE_BREAKPOINT : false
  );

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth < MOBILE_BREAKPOINT);
    };
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return isMobile;
}

export const ScrollArrow = ({ onClick }) => (
  <button
    type="button"
    onClick={onClick}
    aria-label="Scroll down"
    className="flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-white/5 text-slate-200 transition hover:border-sky-400/70 hover:bg-sky-400/15 active:scale-95"
  >
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  </button>
);

export const GlitchIntro = ({ onComplete, duration = 2200 }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setVisible(false);
      onComplete?.();
    }, duration);
    return () => clearTimeout(timer);
  }, [duration, onComplete]);

  if (!visible) return null;

  return (
    <div className="relative z-20 flex min-h-[100dvh] w-full items-center justify-center overflow-hidden px-4 select-none">
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.45, ease: "easeOut" }}
        className="spider-glitch-wrap"
        aria-label="WHO AM I ?"
      >
        <span className="spider-glitch-base">WHO AM I ?</span>
        <span className="spider-glitch-layer spider-glitch-cyan" aria-hidden="true">
          WHO AM I ?
        </span>
        <span className="spider-glitch-layer spider-glitch-red" aria-hidden="true">
          WHO AM I ?
        </span>
      </motion.div>
    </div>
  );
};

export const SpiderIntro = ({
  isAudioDisabled = false,
  onScrollDown,
  onSkipIntro,
  audioSrc = "/spideybgm.mp3",
}) => {
  const isMobile = useIsMobile();
  const containerRef = useRef(null);
  const audioRef = useRef(null);

  const [phase, setPhase] = useState("glitch"); // "glitch" | "hero"
  const [soundOn, setSoundOn] = useState(!isAudioDisabled);

  // Smooth damped spring tilt (desktop only; disabled on mobile for clean touch scroll)
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rotateY = useSpring(rawX, { stiffness: 120, damping: 24, mass: 0.8 });
  const rotateX = useSpring(rawY, { stiffness: 120, damping: 24, mass: 0.8 });

  useEffect(() => {
    setSoundOn(!isAudioDisabled);
  }, [isAudioDisabled]);

  useEffect(() => {
    const audio = new Audio(audioSrc);
    audio.loop = true;
    audio.volume = 0.45;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audio.src = "";
      audioRef.current = null;
    };
  }, [audioSrc]);

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (soundOn) {
      audio.play().catch(() => {
        // Browser autoplay policy blocks unmuted playback until user interaction
      });
    } else {
      audio.pause();
    }
  }, [soundOn]);

  const handleToggleSound = () => {
    setSoundOn((prev) => {
      const next = !prev;
      if (next && audioRef.current) {
        audioRef.current.play().catch(() => {});
      }
      return next;
    });
  };

  const handleSkipIntro = () => {
    setPhase("hero");
    onSkipIntro?.();
  };

  const handleMouseMove = (e) => {
    if (isMobile || phase !== "hero" || !containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    rawX.set(nx * 10);
    rawY.set(-ny * 10);
  };

  const handleMouseLeave = () => {
    rawX.set(0);
    rawY.set(0);
  };

  const handleScrollDown = () => {
    if (onScrollDown) {
      onScrollDown();
      return;
    }
    window.scrollTo({ top: window.innerHeight, behavior: "smooth" });
  };

  return (
    <section
      ref={containerRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="spider-intro-root relative flex min-h-[100dvh] w-full flex-col items-center justify-between overflow-x-hidden bg-[#05060a] px-4 py-6 text-center text-white sm:py-10"
    >
      <style>{`
        .spider-web-bg {
          position: absolute;
          inset: -12%;
          background-image:
            repeating-radial-gradient(circle at center, rgba(148, 163, 184, 0.14) 0 1px, transparent 1px 44px),
            repeating-conic-gradient(from 0deg, rgba(148, 163, 184, 0.10) 0deg 1deg, transparent 1deg 30deg);
          mask-image: radial-gradient(circle at center, #000 35%, transparent 78%);
          pointer-events: none;
        }

        .spider-glitch-wrap {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-weight: 900;
          text-transform: uppercase;
          letter-spacing: clamp(0.06em, 1.2vw, 0.18em);
          font-size: clamp(2.35rem, 11vw, 5.5rem);
          line-height: 1.05;
          white-space: nowrap;
        }

        .spider-glitch-base {
          position: relative;
          color: #f8fafc;
          text-shadow: 0 0 24px rgba(56, 189, 248, 0.45);
        }

        .spider-glitch-layer {
          position: absolute;
          inset: 0;
          pointer-events: none;
          mix-blend-mode: screen;
        }

        .spider-glitch-cyan {
          color: #38bdf8;
          animation: glitchCyan 2.4s infinite steps(2, end);
        }

        .spider-glitch-red {
          color: #f43f5e;
          animation: glitchRed 2.4s infinite steps(2, end);
        }

        @keyframes glitchCyan {
          0%, 82%, 100% {
            transform: translate3d(0, 0, 0);
            clip-path: inset(0 0 0 0);
            opacity: 0;
          }
          84% {
            transform: translate3d(-3px, -1px, 0);
            clip-path: inset(12% 0 58% 0);
            opacity: 0.85;
          }
          90% {
            transform: translate3d(3px, 1px, 0);
            clip-path: inset(62% 0 14% 0);
            opacity: 0.85;
          }
        }

        @keyframes glitchRed {
          0%, 80%, 100% {
            transform: translate3d(0, 0, 0);
            clip-path: inset(0 0 0 0);
            opacity: 0;
          }
          86% {
            transform: translate3d(3px, 1px, 0);
            clip-path: inset(52% 0 20% 0);
            opacity: 0.8;
          }
          92% {
            transform: translate3d(-3px, -1px, 0);
            clip-path: inset(18% 0 60% 0);
            opacity: 0.8;
          }
        }

        .spider-role-badge {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          padding: 0.42rem 1.05rem;
          border-radius: 9999px;
          font-weight: 700;
          font-size: clamp(0.85rem, 3.6vw, 1.15rem);
          letter-spacing: 0.14em;
          text-transform: uppercase;
          color: #e0f2fe;
          background: linear-gradient(135deg, rgba(14, 165, 233, 0.22), rgba(99, 102, 241, 0.22));
          border: 1px solid rgba(125, 211, 252, 0.42);
          box-shadow: 0 0 24px rgba(56, 189, 248, 0.22), inset 0 1px 0 rgba(255, 255, 255, 0.18);
          backdrop-filter: blur(8px);
          white-space: nowrap;
        }

        @media (min-width: 768px) {
          .spider-role-badge {
            padding: 0.5rem 1.35rem;
            letter-spacing: 0.22em;
          }
        }
      `}</style>

      {/* Spiderweb backdrop */}
      <div className="spider-web-bg" aria-hidden="true" />

      {/* Top controls: Skip intro & Sound toggle */}
      <div className="relative z-20 flex w-full max-w-4xl items-center justify-end gap-2.5">
        {phase === "glitch" && (
          <button
            type="button"
            onClick={handleSkipIntro}
            className="rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md transition hover:border-sky-400/50 hover:bg-white/10"
          >
            Skip intro
          </button>
        )}

        <button
          type="button"
          onClick={handleToggleSound}
          className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md transition hover:border-sky-400/50 hover:bg-white/10"
        >
          <span className="flex items-end gap-[2px]" aria-hidden="true">
            <span className={`w-[2px] rounded-full bg-sky-400 ${soundOn ? "h-3" : "h-1 opacity-40"}`} />
            <span className={`w-[2px] rounded-full bg-sky-400 ${soundOn ? "h-4" : "h-1.5 opacity-40"}`} />
            <span className={`w-[2px] rounded-full bg-sky-400 ${soundOn ? "h-2.5" : "h-1 opacity-40"}`} />
          </span>
          {soundOn ? "Sound on" : "Sound off"}
        </button>
      </div>

      {/* Center content */}
      {phase === "glitch" ? (
        <GlitchIntro onComplete={() => setPhase("hero")} />
      ) : (
        <motion.div
          style={isMobile ? undefined : { rotateX, rotateY, transformPerspective: 900 }}
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: "easeOut" }}
          className="relative z-10 my-auto flex w-full max-w-3xl flex-col items-center gap-3 sm:gap-4"
        >
          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15, duration: 0.5 }}
            className="text-sm font-medium tracking-[0.28em] text-slate-300 uppercase sm:text-base"
          >
            I&apos;m
          </motion.p>

          <motion.h2
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25, duration: 0.6 }}
            className="bg-gradient-to-b from-white via-slate-100 to-sky-200 bg-clip-text text-[clamp(2rem,8.5vw,4.5rem)] leading-[1.08] font-black tracking-tight text-transparent drop-shadow-[0_4px_24px_rgba(56,189,248,0.25)]"
          >
            Mohammed Ashif Ali N.P
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.38, duration: 0.55 }}
            className="spider-role-badge mt-1"
          >
            Full Stack Developer.
          </motion.p>
        </motion.div>
      )}

      {/* Bottom scroll arrow */}
      <div className="relative z-10 flex min-h-[72px] flex-col items-center justify-end gap-2">
        {phase === "hero" && (
          <>
            <span className="text-[11px] tracking-[0.32em] text-slate-400 uppercase">
              Scroll
            </span>
            <ScrollArrow onClick={handleScrollDown} />
          </>
        )}
      </div>
    </section>
  );
};

export default SpiderIntro;
