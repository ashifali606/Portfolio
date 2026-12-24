import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useScroll,
  useTransform,
} from "framer-motion";

/* ==================================================================== *
 *  1. THINGS YOU EDIT
 * ==================================================================== */

const AUDIO_SRC = "/spideybgm.mp3"; // file in the public folder
const AUDIO_START_AT = 0; // seconds into the file where playback starts
const AUDIO_VOLUME = 0.8;

const CAPTION_OFFSET = 0;
const CURSE_END = 32.11 + CAPTION_OFFSET;

const SPIDEY_IMAGE_SRC = "";
const TIMING_HELPER = false;

/* ==================================================================== *
 *  2. TIMELINE
 * ==================================================================== */

const LIGHT_RISE = Math.max(0, CURSE_END - 1.1);
const LIGHT_FULL = Math.max(LIGHT_RISE + 0.1, CURSE_END - 0.15);
const LIGHT_HOLD_END = CURSE_END + 0.1;
const LIGHT_END = CURSE_END + 1.9;
const NAME_AT = CURSE_END + 0.05;

const END_AT = NAME_AT + 2;

const clamp01 = (v) => Math.min(Math.max(v, 0), 1);
const smooth = (u) => u * u * (3 - 2 * u);

const range = (t0, t1, dt) => {
  const out = [];
  for (let t = t0; t < t1 - 1e-9; t += dt) out.push(Number(t.toFixed(3)));
  out.push(Number(t1.toFixed(3)));
  return out;
};

const buildLight = () => {
  const times = range(0, LIGHT_END, 0.08);
  const PEAK = 1.6;
  return {
    times,
    scale: times.map((t) => {
      if (t < LIGHT_RISE) return 0;
      if (t < LIGHT_FULL) return PEAK * smooth(clamp01((t - LIGHT_RISE) / (LIGHT_FULL - LIGHT_RISE)));
      if (t < LIGHT_HOLD_END) return PEAK;
      return PEAK * Math.pow(1 - clamp01((t - LIGHT_HOLD_END) / (LIGHT_END - LIGHT_HOLD_END)), 1.7);
    }),
  };
};

const LIGHT = buildLight();

const LIGHT_BACKGROUND =
  "radial-gradient(circle, #ffffff 0%, #ffffff 30%, rgba(255,255,255,0.75) 48%, rgba(186,230,253,0.28) 62%, transparent 72%)";

/* ==================================================================== *
 *  3. SINGLE HORIZONTAL 3D RING (SMOOTH MOUSE TILT + DRAG MOMENTUM)
 * ==================================================================== */

const RING_CHARS = Array.from("WHO AM I? WHO AM I? ");
const RING_STEP = 360 / RING_CHARS.length;
const RING_R = 3.1;
const LAYERS = 8;
const LAYER_GAP = 0.045;
const PERSPECTIVE = "1400px";

const FRONT_FACE = {
  backgroundImage: "linear-gradient(135deg, #ff5a5a 0%, #e11d2e 38%, #2f6bff 68%, #1d4ed8 100%)",
  WebkitBackgroundClip: "text",
  backgroundClip: "text",
  WebkitTextFillColor: "transparent",
  color: "transparent",
};

const RingLetter = ({ ch, index }) => {
  if (ch === " ") return null;
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: "1em",
        height: "1.15em",
        transform: `translate(-50%, -50%) rotateY(${(index * RING_STEP).toFixed(2)}deg) translateZ(${RING_R}em)`,
        transformStyle: "preserve-3d",
      }}
    >
      {Array.from({ length: LAYERS }, (_, i) => (
        <span
          key={i}
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `translateZ(${(-i * LAYER_GAP).toFixed(3)}em)`,
            color: i === 0 ? undefined : `hsl(224 70% ${40 - i * 3.6}%)`,
          }}
        >
          {i === 0 ? <span style={FRONT_FACE}>{ch}</span> : ch}
        </span>
      ))}
    </div>
  );
};

const WhoAmIRing = () => {
  const rotateY = useMotionValue(0);
  const rotateX = useMotionValue(0);
  const rotateZ = useMotionValue(0);
  const offsetX = useMotionValue(0);
  const offsetY = useMotionValue(0);

  const draggingRef = useRef(false);
  const lastDragXRef = useRef(0);
  const hoverTargetRef = useRef({ x: 0, y: 0, rx: 0, rz: 0 });
  const hoverCurrentRef = useRef({ x: 0, y: 0, rx: 0, rz: 0 });
  const velocityRef = useRef(22);
  const rafRef = useRef(null);
  const lastTimeRef = useRef(0);

  useEffect(() => {
    const onWindowPointerMove = (e) => {
      const vw = window.innerWidth || 1;
      const vh = window.innerHeight || 1;
      const nx = (e.clientX / vw - 0.5) * 2;
      const ny = (e.clientY / vh - 0.5) * 2;

      hoverTargetRef.current = {
        x: nx * 28,
        y: ny * 12,
        rx: -ny * 10,
        rz: -nx * 3.5,
      };
    };

    window.addEventListener("pointermove", onWindowPointerMove, { passive: true });
    return () => window.removeEventListener("pointermove", onWindowPointerMove);
  }, []);

  useEffect(() => {
    lastTimeRef.current = performance.now();

    const step = (now) => {
      const dt = Math.min((now - lastTimeRef.current) / 1000, 0.05);
      lastTimeRef.current = now;

      const ease = 1 - Math.exp(-dt * 5.5);
      const cur = hoverCurrentRef.current;
      const tgt = hoverTargetRef.current;
      cur.x += (tgt.x - cur.x) * ease;
      cur.y += (tgt.y - cur.y) * ease;
      cur.rx += (tgt.rx - cur.rx) * ease;
      cur.rz += (tgt.rz - cur.rz) * ease;

      if (!draggingRef.current) {
        const idleSpeed = 22;
        velocityRef.current += (idleSpeed - velocityRef.current) * (1 - Math.exp(-dt * 2.2));
        rotateY.set(rotateY.get() + velocityRef.current * dt);
      }

      offsetX.set(cur.x);
      offsetY.set(cur.y);
      rotateX.set(cur.rx);
      rotateZ.set(cur.rz);

      rafRef.current = requestAnimationFrame(step);
    };

    rafRef.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(rafRef.current);
  }, [offsetX, offsetY, rotateX, rotateY, rotateZ]);

  const handlePointerDown = (e) => {
    draggingRef.current = true;
    lastDragXRef.current = e.clientX;
    velocityRef.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e) => {
    if (!draggingRef.current) return;
    const dx = e.clientX - lastDragXRef.current;
    lastDragXRef.current = e.clientX;

    rotateY.set(rotateY.get() + dx * 0.45);
    velocityRef.current = dx * 18;
  };

  const handlePointerUp = (e) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
  };

  return (
    <div
      role="img"
      aria-label="Who am I? Move or drag mouse smoothly"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      style={{
        perspective: PERSPECTIVE,
        fontSize: "clamp(2rem, 6.5vw, 7rem)",
        fontFamily: '"Arial Black", "Helvetica Neue", Arial, sans-serif',
        fontWeight: 900,
        lineHeight: 1,
      }}
      className="absolute inset-0 z-20 flex items-center justify-center cursor-grab active:cursor-grabbing touch-none"
    >
      <motion.div
        style={{
          x: offsetX,
          y: offsetY,
          rotateY,
          rotateX,
          rotateZ,
          transformStyle: "preserve-3d",
        }}
        className="relative w-0 h-0 pointer-events-none"
      >
        {RING_CHARS.map((ch, i) => (
          <RingLetter key={i} ch={ch} index={i} />
        ))}
      </motion.div>
    </div>
  );
};

/* ==================================================================== *
 *  4. BUTTON ON A WEB THREAD
 * ==================================================================== */

const HANG_S = 3.6;
const HANG_TIMES = [0, 0.5, 0.62, 0.76, 0.88, 1];
const HANG_Y = ["-60vh", "0vh", "0vh", "0vh", "0vh", "0vh"];
const HANG_ROT = [0, 0, 1.8, -1.3, 0.6, 0];
const HANG_EASE = ["easeOut", "easeInOut", "easeInOut", "easeInOut", "easeInOut"];
const ARRIVE_S = HANG_S * HANG_TIMES[1];

/* ==================================================================== *
 *  5. NAME + WEB BACKGROUND
 * ==================================================================== */

const NAME_GRADIENT =
  "linear-gradient(90deg, #8fa3b8 0%, #8fa3b8 36%, #22d3ee 44%, #ffffff 50%, #a78bfa 56%, #8fa3b8 64%, #8fa3b8 100%)";

const WEB_SPOKES = 14;
const WEB_RINGS = 7;

const makeWebPaths = () => {
  const cx = 200;
  const cy = 200;
  const R = 190;

  const spokes = Array.from({ length: WEB_SPOKES }, (_, i) => {
    const a = (i / WEB_SPOKES) * Math.PI * 2;
    return `M${cx} ${cy} L${(cx + R * Math.cos(a)).toFixed(1)} ${(cy + R * Math.sin(a)).toFixed(1)}`;
  });

  const rings = Array.from({ length: WEB_RINGS }, (_, k) => {
    const r = (R * (k + 1)) / WEB_RINGS;
    let d = "";
    for (let i = 0; i < WEB_SPOKES; i++) {
      const a0 = (i / WEB_SPOKES) * Math.PI * 2;
      const a1 = ((i + 1) / WEB_SPOKES) * Math.PI * 2;
      const am = (a0 + a1) / 2;
      const sag = r * 0.88;
      if (i === 0) d += `M${(cx + r * Math.cos(a0)).toFixed(1)} ${(cy + r * Math.sin(a0)).toFixed(1)}`;
      d += ` Q${(cx + sag * Math.cos(am)).toFixed(1)} ${(cy + sag * Math.sin(am)).toFixed(1)} ${(cx + r * Math.cos(a1)).toFixed(1)} ${(cy + r * Math.sin(a1)).toFixed(1)}`;
    }
    return d + "Z";
  });

  return [...spokes, ...rings];
};

const WEB_PATHS = makeWebPaths();

const SpiderWeb = () => (
  <svg
    viewBox="0 0 400 400"
    aria-hidden="true"
    className="absolute left-1/2 top-1/2 w-[min(120vh,120vw)] h-[min(120vh,120vw)] -translate-x-1/2 -translate-y-1/2 pointer-events-none"
    style={{
      WebkitMaskImage: "radial-gradient(circle, #000 25%, transparent 70%)",
      maskImage: "radial-gradient(circle, #000 25%, transparent 70%)",
    }}
  >
    {WEB_PATHS.map((d, i) => (
      <motion.path
        key={i}
        d={d}
        fill="none"
        stroke="rgba(226,232,240,0.28)"
        strokeWidth={0.8}
        initial={{ pathLength: 0, opacity: 0 }}
        animate={{ pathLength: 1, opacity: 1 }}
        transition={{ duration: 1.6, delay: i * 0.05, ease: "easeOut" }}
      />
    ))}
  </svg>
);

/* ==================================================================== *
 *  6. MUTE BUTTON & SCROLL ARROW
 * ==================================================================== */

const MuteButton = ({ muted, onToggle, delay = 0, className = "" }) => (
  <motion.button
    type="button"
    onClick={onToggle}
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.6 }}
    aria-label={muted ? "Turn sound on" : "Mute sound"}
    className={`${className} inline-flex items-center gap-3 px-4 py-2 text-xs sm:text-sm font-medium tracking-wide text-gray-100 bg-white/5 hover:bg-white/15 backdrop-blur-xl border border-white/15 hover:border-cyan-400/60 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.5)] transition-colors duration-300 cursor-pointer`}
  >
    <span className="flex items-end gap-[3px] h-4" aria-hidden="true">
      {[0, 1, 2, 3].map((i) => (
        <motion.span
          key={i}
          className={`w-[3px] h-full rounded-full origin-bottom ${muted ? "bg-rose-400" : "bg-cyan-400"}`}
          animate={muted ? { scaleY: 0.2 } : { scaleY: [0.3, 1, 0.5, 0.9, 0.3] }}
          transition={muted ? { duration: 0.2 } : { duration: 0.9 + i * 0.17, repeat: Infinity, ease: "easeInOut" }}
        />
      ))}
    </span>
    <span>{muted ? "Sound off" : "Sound on"}</span>
  </motion.button>
);

const ScrollArrow = ({ onClick }) => (
  <motion.button
    type="button"
    onClick={onClick}
    aria-label="Scroll down to portfolio"
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay: 1.5, duration: 0.7 }}
    className="group absolute bottom-8 left-1/2 z-20 -translate-x-1/2 flex flex-col items-center gap-1.5 text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer"
  >
    <span className="text-[11px] uppercase tracking-[0.28em]">Scroll</span>
    <motion.span
      animate={{ y: [0, 8, 0] }}
      transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/5 backdrop-blur-md group-hover:border-cyan-400/70 group-hover:bg-cyan-500/10 transition-colors"
    >
      <svg
        className="h-5 w-5"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={2}
      >
        <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
      </svg>
    </motion.span>
  </motion.button>
);

/* ==================================================================== *
 *  7. COMPONENT
 * ==================================================================== */

const SpiderIntro = ({
  isAudioDisabled = false,
  setIsAudioDisabled,
  onScrollDown,
  onPhaseChange,
}) => {
  const [phase, setPhase] = useState("gate");
  const [isMuted, setIsMuted] = useState(isAudioDisabled);
  const [clockText, setClockText] = useState("0.0");
  const [marks, setMarks] = useState([]);

  const audioRef = useRef(null);
  const containerRef = useRef(null);
  const rafRef = useRef(null);
  const wallStartRef = useRef(0);
  const audioOkRef = useRef(false);
  const phaseRef = useRef("gate");
  const endedWallRef = useRef(null);

  const clock = useMotionValue(0);

  const lightScale = useTransform(clock, LIGHT.times, LIGHT.scale);
  const flashOpacity = useTransform(
    clock,
    [LIGHT_FULL - 0.35, LIGHT_FULL, LIGHT_HOLD_END, LIGHT_END],
    [0, 1, 0.95, 0]
  );

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });
  const sectionOpacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const sectionY = useTransform(scrollYProgress, [0, 1], [0, -100]);

  useEffect(() => {
    onPhaseChange?.(phase);
  }, [phase, onPhaseChange]);

  useEffect(() => {
    setIsMuted(isAudioDisabled);
    if (audioRef.current) {
      audioRef.current.muted = isAudioDisabled;
      if (isAudioDisabled) audioRef.current.pause();
    }
  }, [isAudioDisabled]);

  const tick = useCallback(() => {
    const audio = audioRef.current;
    let t;
    if (audioOkRef.current && audio) {
      if (audio.ended) {
        if (endedWallRef.current === null) endedWallRef.current = performance.now();
        t = (audio.duration || NAME_AT) + (performance.now() - endedWallRef.current) / 1000;
      } else {
        t = audio.currentTime;
      }
    } else {
      t = AUDIO_START_AT + (performance.now() - wallStartRef.current) / 1000;
    }

    clock.set(t);

    if (t >= NAME_AT && phaseRef.current === "intro") {
      phaseRef.current = "name";
      setPhase("name");
    }

    if (TIMING_HELPER) setClockText(t.toFixed(1));

    if (t < END_AT) rafRef.current = requestAnimationFrame(tick);
  }, [clock]);

  useEffect(() => () => cancelAnimationFrame(rafRef.current), []);

  const handleSkipIntro = useCallback(() => {
    cancelAnimationFrame(rafRef.current);
    const audio = audioRef.current;
    if (audio) {
      audio.pause();
      audio.muted = true;
      try {
        audio.currentTime = AUDIO_START_AT;
      } catch {
        // Ignore seek errors before metadata loads
      }
    }
    audioOkRef.current = false;
    setIsMuted(true);
    setIsAudioDisabled?.(true);
    phaseRef.current = "name";
    setPhase("name");
  }, [setIsAudioDisabled]);

  const handleEnter = () => {
    const audio = audioRef.current;
    wallStartRef.current = performance.now();
    endedWallRef.current = null;
    phaseRef.current = "intro";
    setPhase("intro");

    if (audio && !isAudioDisabled) {
      try {
        audio.currentTime = AUDIO_START_AT;
      } catch {
        // Ignore seek errors before metadata loads
      }
      audio.volume = AUDIO_VOLUME;
      audio.muted = isMuted;
      audio
        .play()
        .then(() => {
          audioOkRef.current = true;
        })
        .catch((e) => {
          audioOkRef.current = false;
          console.log("Audio play info:", e);
        });
    }

    cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);
  };

  const handleScrollDown = () => {
    if (onScrollDown) {
      onScrollDown();
      return;
    }
    const section = containerRef.current;
    if (!section) return;
    const nextTop = section.offsetTop + section.offsetHeight;
    window.scrollTo({ top: nextTop, behavior: "smooth" });
  };

  const toggleMute = () => {
    const next = !isMuted;
    const audio = audioRef.current;
    if (audio) {
      audio.muted = next;
      if (!next && phase !== "gate" && audio.paused) {
        audio.play().catch(() => {});
      }
    }
    setIsMuted(next);
    setIsAudioDisabled?.(next);
  };

  const mark = useCallback(() => {
    const audio = audioRef.current;
    const t = audio ? audio.currentTime : 0;
    setMarks((m) => [...m, Number(t.toFixed(2))]);
  }, []);

  useEffect(() => {
    if (!TIMING_HELPER) return undefined;
    const onKey = (e) => {
      if (e.key.toLowerCase() === "m") mark();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mark]);

  return (
    <>
      {phase !== "gate" && (
        <div className="fixed top-6 right-6 z-50 flex items-center gap-2">
          {phase === "intro" && (
            <button
              type="button"
              onClick={handleSkipIntro}
              className="px-4 py-2 text-xs sm:text-sm font-medium tracking-wide text-gray-100 bg-white/5 hover:bg-white/15 backdrop-blur-xl border border-white/15 hover:border-cyan-400/60 rounded-full shadow-[0_4px_20px_rgba(0,0,0,0.5)] transition-colors duration-300 cursor-pointer"
            >
              Skip intro
            </button>
          )}
          {!isAudioDisabled && phase === "intro" && (
            <MuteButton muted={isMuted} onToggle={toggleMute} />
          )}
        </div>
      )}

      {phase === "intro" && (
        <div className="fixed inset-0 z-40 flex items-center justify-center overflow-hidden pointer-events-none">
          <motion.div
            style={{
              scale: lightScale,
              width: "100vmax",
              height: "100vmax",
              borderRadius: "50%",
              background: LIGHT_BACKGROUND,
            }}
            className="shrink-0"
          />
          <motion.div style={{ opacity: flashOpacity }} className="absolute inset-0 bg-white" />
        </div>
      )}

      {TIMING_HELPER && phase !== "gate" && (
        <div className="fixed bottom-4 left-4 z-50 w-64 p-3 text-xs text-white bg-black/80 border border-white/20 rounded-lg">
          <div className="flex items-center justify-between">
            <span className="text-lg font-mono">{clockText}s</span>
            <button type="button" onClick={mark} className="px-3 py-1 bg-cyan-600 hover:bg-cyan-500 rounded cursor-pointer">
              Mark (M)
            </button>
          </div>
          <p className="mt-2 break-words font-mono">{JSON.stringify(marks)}</p>
          <button
            type="button"
            onClick={() => navigator.clipboard && navigator.clipboard.writeText(JSON.stringify(marks))}
            className="mt-2 px-3 py-1 bg-white/10 hover:bg-white/20 rounded cursor-pointer"
          >
            Copy
          </button>
        </div>
      )}

      <motion.section
        ref={containerRef}
        style={{ opacity: sectionOpacity, y: sectionY }}
        className="relative flex flex-col items-center justify-center w-screen h-screen overflow-hidden text-white select-none bg-black"
      >
        <audio id="portfolio-bgm" ref={audioRef} src={AUDIO_SRC} preload="auto" />

        <AnimatePresence>
          {phase === "gate" && (
            <motion.div
              key="gate"
              initial={{ y: HANG_Y[0], rotate: 0 }}
              animate={{ y: HANG_Y, rotate: HANG_ROT }}
              exit={{ y: "-70vh", opacity: 0, transition: { duration: 0.55, ease: "easeIn" } }}
              transition={{ duration: HANG_S, times: HANG_TIMES, ease: HANG_EASE }}
              style={{ transformOrigin: "50% -100vh" }}
              className="relative px-4"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-1/2 bottom-full h-[110vh] w-[2px] -translate-x-1/2 bg-gradient-to-b from-white/0 via-white/60 to-white/95"
              />
              <motion.button
                type="button"
                onClick={handleEnter}
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                className="group relative inline-flex items-center gap-3 px-9 py-4 text-base sm:text-lg font-semibold tracking-[0.2em] uppercase text-white bg-gradient-to-r from-slate-900 via-cyan-950 to-slate-900 border border-cyan-400/50 hover:border-cyan-300 rounded-full shadow-[0_0_30px_rgba(6,182,212,0.35)] hover:shadow-[0_0_45px_rgba(6,182,212,0.65)] transition-[box-shadow,border-color] duration-300 cursor-pointer"
              >
                <span>Explore Portfolio</span>
                <svg
                  className="w-5 h-5 text-cyan-400 group-hover:translate-x-1 transition-transform duration-300"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </motion.button>

              {!isAudioDisabled && (
                <div className="absolute left-1/2 top-full mt-8 flex w-[90vw] max-w-sm -translate-x-1/2 flex-col items-center gap-3 text-center">
                  <MuteButton muted={isMuted} onToggle={toggleMute} delay={ARRIVE_S + 0.2} />
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: ARRIVE_S + 0.4, duration: 0.8 }}
                    className="text-xs sm:text-sm tracking-wide text-gray-300"
                  >
                    This experience plays audio. Tap the sound button to mute it, then press Explore Portfolio.
                  </motion.p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {phase === "intro" && (
          <div key="intro" className="relative w-full h-full">
            <SpiderWeb />
            <WhoAmIRing />
          </div>
        )}

        {phase === "name" && (
          <div key="name" className="relative flex flex-col items-center justify-center w-full h-full px-4 text-center">
            <SpiderWeb />

            {SPIDEY_IMAGE_SRC && (
              <motion.img
                src={SPIDEY_IMAGE_SRC}
                alt=""
                initial={{ opacity: 0, y: 60, scale: 0.96 }}
                animate={{ opacity: 0.9, y: 0, scale: 1 }}
                transition={{ delay: 0.4, duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                className="absolute bottom-0 left-1/2 h-[88vh] max-w-none -translate-x-1/2 object-contain pointer-events-none"
                style={{ filter: "drop-shadow(0 0 40px rgba(34,211,238,0.35))" }}
              />
            )}

            <div className="relative z-10 flex flex-col items-center">
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.25, duration: 0.6 }}
                className="mb-3 text-xl sm:text-3xl text-slate-300 tracking-wide"
              >
                I&apos;m
              </motion.p>

              <motion.div
                initial={{ scale: 0.08, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 1.35, ease: [0.16, 1, 0.3, 1] }}
                style={{ filter: "drop-shadow(0 0 14px rgba(103,232,249,0.35))" }}
              >
                <motion.h2
                  initial={{ backgroundPosition: "0% 50%" }}
                  animate={{ backgroundPosition: ["0% 50%", "100% 50%"] }}
                  transition={{
                    delay: 0.6,
                    duration: 2.8,
                    ease: "linear",
                    repeat: Infinity,
                    repeatDelay: 0.6,
                  }}
                  style={{
                    fontSize: "clamp(2.5rem, 6.5vw, 7rem)",
                    lineHeight: 1.1,
                    backgroundImage: NAME_GRADIENT,
                    backgroundSize: "250% 100%",
                    WebkitBackgroundClip: "text",
                    backgroundClip: "text",
                    WebkitTextFillColor: "transparent",
                    color: "transparent",
                  }}
                  className="font-bold tracking-wide"
                >
                  Mohammed Ashif Ali N.P
                </motion.h2>
              </motion.div>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.9, duration: 0.7 }}
                className="mt-5 text-lg sm:text-3xl text-cyan-300 tracking-[0.3em]"
              >
                Full Stack Developer
              </motion.p>
            </div>

            <ScrollArrow onClick={handleScrollDown} />
          </div>
        )}
      </motion.section>
    </>
  );
};

export default SpiderIntro;
