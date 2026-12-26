import React, { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const PROJECTS = [
  {
    id: "bloodlink",
    index: "01",
    title: "BloodLink",
    subtitle: "Blood Donation & Donor Finder",
    tag: "Social Problem Solving",
    description:
      "Built purely for humanity and social problem solving — making it fast and reliable to find nearby blood donors and manage blood donation requests during emergencies.",
    videoSrc: "/blood-donation.mp4",
    posterSrc: "/profile.jpeg",
    stack: {
      frontend: "React",
      backend: "Python-Django",
      database: "SQL",
      deploy: "Vercel",
    },
    accent: {
      pill: "border-rose-400/40 bg-rose-500/15 text-rose-200",
      glow: "rgba(225, 29, 72, 0.32)",
    },
    demo: {
      route: "bloodlink.app/emergency",
      headline: "Emergency Donor Match",
      metrics: [
        { label: "Verified Donors", value: "1,240+" },
        { label: "Avg. Response", value: "< 6 min" },
      ],
      items: [
        { title: "O- Negative • Kochi", status: "Ready" },
        { title: "A+ Positive • Calicut", status: "Nearby" },
        { title: "B+ Positive • Malappuram", status: "Active" },
      ],
      cta: "Dispatch Blood Request",
    },
  },
  {
    id: "shas-weddings",
    index: "02",
    title: "Sha's Weddings",
    subtitle: "Event Management System",
    tag: "Global Network",
    description:
      "Created to take local event businesses worldwide — building a global network, attracting international clients, and making orders and bookings effortless from anywhere.",
    videoSrc: "",
    posterSrc: "",
    stack: {
      frontend: "React",
      backend: "Python-Django",
      database: "SQL",
      deploy: "Vercel",
    },
    accent: {
      pill: "border-amber-400/40 bg-amber-500/15 text-amber-200",
      glow: "rgba(217, 119, 6, 0.32)",
    },
    demo: {
      route: "shasweddings.app/bookings",
      headline: "Global Event Pipeline",
      metrics: [
        { label: "Cities Connected", value: "24+" },
        { label: "Active Orders", value: "36 Live" },
      ],
      items: [
        { title: "Destination Wedding • Dubai", status: "Confirmed" },
        { title: "Royal Mandap • Kochi", status: "In Design" },
        { title: "Corporate Gala • Doha", status: "Booked" },
      ],
      cta: "Create Worldwide Order",
    },
  },
  {
    id: "pocketmoney",
    index: "03",
    title: "PocketMoney",
    subtitle: "One-Time Part-Time Job Management",
    tag: "College Startup Idea",
    description:
      "Inspired during college by helping neighbors with small everyday tasks. PocketMoney turns one-time part-time jobs — like driving, cleaning, and dog care — into quick cash.",
    videoSrc: "",
    posterSrc: "",
    stack: {
      frontend: "React",
      backend: "Python-Django",
      database: "SQL",
      deploy: "Vercel",
    },
    accent: {
      pill: "border-emerald-400/40 bg-emerald-500/15 text-emerald-200",
      glow: "rgba(16, 185, 129, 0.28)",
    },
    demo: {
      route: "pocketmoney.app/gigs",
      headline: "Neighborhood One-Time Gigs",
      metrics: [
        { label: "Open Tasks", value: "42 Today" },
        { label: "Instant Payout", value: "₹500 avg" },
      ],
      items: [
        { title: "Dog Care • 2 hrs", status: "₹400" },
        { title: "Airport Driver • One-time", status: "₹850" },
        { title: "Home Cleaning • Nearby", status: "₹600" },
      ],
      cta: "Claim Part-Time Gig",
    },
  },
];

const MOTES = [
  { top: "14%", left: "12%", size: 4, dur: 7.2, delay: 0 },
  { top: "24%", left: "84%", size: 5, dur: 8.5, delay: 1.2 },
  { top: "54%", left: "16%", size: 3, dur: 6.4, delay: 0.7 },
  { top: "58%", left: "80%", size: 4, dur: 9.1, delay: 2.1 },
];

const SAND_PLUMES = [
  { tx: -260, ty: -38, size: 78, delay: 0 },
  { tx: -185, ty: -82, size: 60, delay: 0.03 },
  { tx: -115, ty: -30, size: 46, delay: 0.06 },
  { tx: -315, ty: -16, size: 54, delay: 0.04 },
  { tx: 115, ty: -32, size: 46, delay: 0.05 },
  { tx: 190, ty: -78, size: 62, delay: 0.02 },
  { tx: 265, ty: -38, size: 80, delay: 0.04 },
  { tx: 320, ty: -16, size: 56, delay: 0.07 },
];

const PEBBLES = [
  { tx: -280, ty: -110, rot: -160, size: 8 },
  { tx: -165, ty: -140, rot: 110, size: 6 },
  { tx: -85, ty: -82, rot: -75, size: 4 },
  { tx: 90, ty: -88, rot: 120, size: 4 },
  { tx: 175, ty: -135, rot: -130, size: 6 },
  { tx: 290, ty: -102, rot: 165, size: 8 },
];

function EditorialSandBackdrop() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_20%,rgba(245,194,123,0.18)_0%,rgba(120,72,38,0.14)_45%,rgba(18,13,10,0.96)_84%,#0b0908_100%)]" />
      <div className="absolute -top-32 left-1/2 h-[420px] w-[780px] -translate-x-1/2 rounded-full bg-amber-300/[0.08] blur-[120px]" />

      <div
        className="absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "repeating-linear-gradient(0deg, rgba(255,244,224,0.35) 0px, transparent 1px, transparent 4px), repeating-linear-gradient(90deg, rgba(255,244,224,0.2) 0px, transparent 1px, transparent 7px)",
        }}
      />

      {MOTES.map((mote, i) => (
        <motion.span
          key={i}
          animate={{ y: [-10, 12, -10], opacity: [0.15, 0.5, 0.15] }}
          transition={{
            duration: mote.dur,
            delay: mote.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          style={{
            top: mote.top,
            left: mote.left,
            width: mote.size,
            height: mote.size,
          }}
          className="absolute rounded-full bg-amber-200/80 blur-[0.5px]"
        />
      ))}

      {/* Sand / Soil Floor */}
      <div className="absolute inset-x-0 bottom-0 h-[26vh] border-t border-amber-200/25 bg-gradient-to-b from-[#543923]/85 via-[#332114]/95 to-[#140d08]">
        <div
          className="absolute inset-0 opacity-40"
          style={{
            backgroundImage:
              "radial-gradient(rgba(235,198,146,0.5) 1px, transparent 0), radial-gradient(rgba(155,108,66,0.38) 1px, transparent 0)",
            backgroundSize: "18px 18px",
            backgroundPosition: "0 0, 9px 9px",
          }}
        />
      </div>
    </div>
  );
}

function DemoStructurePage({ project }) {
  const [videoFailed, setVideoFailed] = useState(false);
  const showVideo = Boolean(project.videoSrc) && !videoFailed;

  return (
    <div className="flex h-full flex-col justify-between gap-4">
      <div className="space-y-3">
        <div className="flex items-center justify-between rounded-xl border border-white/10 bg-black/55 px-3 py-2 font-mono text-[11px] text-amber-100/80">
          <div className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full bg-rose-400/80" />
            <span className="h-2 w-2 rounded-full bg-amber-300/80" />
            <span className="h-2 w-2 rounded-full bg-emerald-400/80" />
          </div>
          <span className="truncate">{project.demo.route}</span>
          <span className="text-amber-300">DEMO</span>
        </div>

        {showVideo && (
          <div className="relative h-36 w-full overflow-hidden rounded-2xl border border-amber-200/20 bg-black/80">
            <video
              key={project.videoSrc}
              src={project.videoSrc}
              poster={project.posterSrc || undefined}
              autoPlay
              loop
              muted
              playsInline
              controls
              onError={() => setVideoFailed(true)}
              className="h-full w-full object-cover"
            />
          </div>
        )}

        <div>
          <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-amber-300/90">
            Website Demo Structure
          </p>
          <h4 className="mt-0.5 text-lg font-bold text-white">
            {project.demo.headline}
          </h4>
        </div>

        <div className="grid grid-cols-2 gap-2.5">
          {project.demo.metrics.map((m) => (
            <div
              key={m.label}
              className="rounded-xl border border-white/10 bg-black/45 p-3"
            >
              <p className="text-[10px] uppercase tracking-wider text-stone-400">
                {m.label}
              </p>
              <p className="mt-0.5 text-sm font-bold text-white">{m.value}</p>
            </div>
          ))}
        </div>

        <div className="space-y-2">
          {project.demo.items.map((row) => (
            <div
              key={row.title}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-black/40 px-3 py-2 text-xs"
            >
              <span className="text-stone-200">{row.title}</span>
              <span className="font-semibold text-amber-300">{row.status}</span>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center justify-between rounded-xl border border-amber-300/30 bg-amber-400/10 px-4 py-2.5 text-xs font-semibold text-amber-200">
        <span>{project.demo.cta}</span>
        <span>→</span>
      </div>
    </div>
  );
}

function SandImpactBurst({ burstKey }) {
  if (!burstKey) return null;

  return (
    <div
      key={burstKey}
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 -bottom-3 z-30 flex items-center justify-center"
    >
      <motion.div
        initial={{ scaleX: 0.25, scaleY: 0.4, opacity: 0.95 }}
        animate={{ scaleX: 2.1, scaleY: 1.3, opacity: 0 }}
        transition={{ duration: 0.85, ease: [0.16, 1, 0.3, 1] }}
        className="h-8 w-4/5 rounded-full border border-amber-200/75 bg-[#d8b484]/30 blur-[2px]"
      />

      {SAND_PLUMES.map((p, idx) => (
        <motion.span
          key={`plume-${idx}`}
          initial={{ x: 0, y: 0, scale: 0.2, opacity: 0.95 }}
          animate={{ x: p.tx, y: p.ty, scale: 2.3, opacity: 0 }}
          transition={{
            duration: 0.98,
            delay: p.delay,
            ease: [0.14, 0.88, 0.28, 1],
          }}
          style={{ width: p.size, height: p.size }}
          className="absolute rounded-full bg-gradient-to-t from-[#cfa26b]/80 via-[#edd5b3]/50 to-transparent blur-md"
        />
      ))}

      {PEBBLES.map((b, idx) => (
        <motion.span
          key={`pebble-${idx}`}
          initial={{ x: 0, y: 0, rotate: 0, opacity: 1 }}
          animate={{
            x: b.tx,
            y: [0, b.ty, 22],
            rotate: b.rot,
            opacity: [1, 1, 0],
          }}
          transition={{ duration: 0.9, ease: [0.2, 0.85, 0.3, 1] }}
          style={{ width: b.size, height: b.size }}
          className="absolute rounded-sm bg-[#e3bc86]"
        />
      ))}
    </div>
  );
}

function ProjectsShowcase({
  activeNav = "projects",
  onNavigate,
  isInView = true,
}) {
  const [isOpen, setIsOpen] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [flipState, setFlipState] = useState(null);
  const [dropRun, setDropRun] = useState(1);
  const [dropBurstKey, setDropBurstKey] = useState(0);
  const hasDroppedRef = useRef(false);
  const timersRef = useRef([]);

  const clearTimers = () => {
    timersRef.current.forEach((id) => clearTimeout(id));
    timersRef.current = [];
  };

  useEffect(() => () => clearTimers(), []);

  useEffect(() => {
    if (isInView && !hasDroppedRef.current) {
      hasDroppedRef.current = true;
      const t = setTimeout(() => setDropBurstKey((k) => k + 1), 540);
      timersRef.current.push(t);
    }
  }, [isInView]);

  const replayDrop = () => {
    setDropBurstKey(0);
    setDropRun((r) => r + 1);
    const t = setTimeout(() => setDropBurstKey((k) => k + 1), 540);
    timersRef.current.push(t);
  };

  const currentProject = PROJECTS[activeIndex];
  const nextProject = flipState ? PROJECTS[flipState.nextIndex] : null;

  const triggerPageFlip = (targetIndex, dir) => {
    if (flipState || targetIndex === activeIndex) return;
    clearTimers();
    const key = Date.now();
    setFlipState({ dir, nextIndex: targetIndex, key });

    const swapTimer = setTimeout(() => {
      setActiveIndex(targetIndex);
    }, 420);

    const endTimer = setTimeout(() => {
      setFlipState(null);
    }, 880);

    timersRef.current.push(swapTimer, endTimer);
  };

  const openProjectPage = (idx) => {
    if (!isOpen) {
      setActiveIndex(idx);
      setIsOpen(true);
      return;
    }
    if (idx === activeIndex) return;
    triggerPageFlip(idx, idx > activeIndex ? "next" : "prev");
  };

  const handleNext = () => {
    const nextIdx = (activeIndex + 1) % PROJECTS.length;
    triggerPageFlip(nextIdx, "next");
  };

  const handlePrev = () => {
    const prevIdx = (activeIndex - 1 + PROJECTS.length) % PROJECTS.length;
    triggerPageFlip(prevIdx, "prev");
  };

  return (
    <section
      id="projects"
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#0e0b09] text-white"
    >
      <EditorialSandBackdrop />

      {/* Shared Navbar */}
      <header className="sticky top-0 z-30 flex w-full items-center justify-center px-4 pt-5 pb-3 sm:px-8">
        <nav className="flex items-center gap-1 rounded-full border border-amber-200/15 bg-black/55 px-3 py-2 backdrop-blur-xl sm:gap-2 sm:px-5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate?.(item.id)}
                className={`relative cursor-pointer px-3 py-1.5 text-xs font-medium uppercase tracking-wider transition sm:px-4 sm:text-[13px] ${
                  isActive
                    ? "text-amber-100"
                    : "text-stone-400 hover:text-stone-200"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-amber-300"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Book Stage */}
      <div
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center px-4 py-6 pb-14 sm:px-8"
        style={{ perspective: "2600px" }}
      >
        <motion.div
          key={dropRun}
          initial={isInView ? { y: -440, rotateX: 30, scale: 0.88 } : false}
          animate={
            isInView
              ? {
                  y: [-440, 0, -20, 0],
                  rotateX: [30, -5, 4, 0],
                  scale: [0.88, 1.03, 0.99, 1],
                }
              : { y: -440, rotateX: 30, scale: 0.88 }
          }
          transition={{
            duration: 0.85,
            times: [0, 0.62, 0.82, 1],
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative flex w-full flex-col items-center"
        >
          <SandImpactBurst burstKey={dropBurstKey} />

          <AnimatePresence mode="wait">
            {!isOpen ? (
              <motion.div
                key="closed-book"
                initial={{ opacity: 0, rotateY: -22 }}
                animate={{ opacity: 1, rotateY: 0 }}
                exit={{ opacity: 0, rotateY: -65, scale: 0.96 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
                className="w-full max-w-[460px]"
              >
                <div className="relative overflow-hidden rounded-r-3xl rounded-l-lg border border-amber-200/25 bg-gradient-to-br from-[#231914] via-[#15100d] to-[#0b0807] p-7 shadow-[0_36px_100px_rgba(0,0,0,0.94)] sm:p-9">
                  <div
                    aria-hidden="true"
                    className="absolute inset-y-0 left-0 w-5 border-r border-amber-200/20 bg-gradient-to-r from-amber-500/25 via-stone-900 to-black"
                  />

                  <div className="space-y-6 pl-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block rounded-full border border-amber-300/35 bg-amber-400/10 px-3 py-1 font-mono text-[10px] uppercase tracking-[0.25em] text-amber-200">
                        Field Notebook
                      </span>
                      <button
                        type="button"
                        onClick={replayDrop}
                        className="cursor-pointer rounded-full border border-amber-200/20 bg-black/50 px-2.5 py-1 font-mono text-[10px] text-amber-200/80 hover:border-amber-300/50"
                      >
                        Replay Drop
                      </button>
                    </div>

                    <div>
                      <h2 className="font-serif text-2xl font-bold tracking-wide text-amber-50 sm:text-3xl">
                        my real-problem-solving-project
                      </h2>
                      <p className="mt-2 text-xs leading-relaxed text-stone-300 sm:text-sm">
                        Select a project chapter on the cover to swing the book
                        open and flip real pages.
                      </p>
                    </div>

                    <div className="space-y-2.5">
                      {PROJECTS.map((project, idx) => (
                        <button
                          key={project.id}
                          type="button"
                          onClick={() => openProjectPage(idx)}
                          className="flex w-full cursor-pointer items-center justify-between rounded-2xl border border-amber-200/15 bg-white/[0.04] px-4 py-3 text-left transition hover:border-amber-300/60 hover:bg-amber-400/15"
                        >
                          <div>
                            <span className="mr-2 font-mono text-xs text-amber-300">
                              {project.index}
                            </span>
                            <span className="text-sm font-bold text-white">
                              {project.title}
                            </span>
                          </div>
                          <span className="text-xs font-semibold text-amber-300">
                            Open →
                          </span>
                        </button>
                      ))}
                    </div>

                    <button
                      type="button"
                      onClick={() => openProjectPage(0)}
                      className="w-full cursor-pointer rounded-full border border-amber-300/50 bg-amber-400/20 py-3 text-xs font-bold uppercase tracking-[0.22em] text-amber-50 transition hover:bg-amber-400/30"
                    >
                      Open Book
                    </button>
                  </div>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="open-book"
                initial={{ opacity: 0, rotateX: 18, scale: 0.96 }}
                animate={{ opacity: 1, rotateX: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.45 }}
                className="w-full max-w-5xl"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap gap-2">
                    {PROJECTS.map((project, idx) => {
                      const active = idx === activeIndex;
                      return (
                        <button
                          key={project.id}
                          type="button"
                          onClick={() => openProjectPage(idx)}
                          className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition ${
                            active
                              ? "border-amber-300 bg-amber-400/20 text-amber-100"
                              : "border-white/15 bg-black/45 text-stone-300 hover:border-amber-300/40"
                          }`}
                        >
                          {project.index} {project.title}
                        </button>
                      );
                    })}
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={replayDrop}
                      className="cursor-pointer rounded-full border border-amber-200/20 bg-black/50 px-3.5 py-1.5 text-xs font-semibold text-amber-200/90 hover:border-amber-300/50"
                    >
                      Replay Drop
                    </button>
                    <button
                      type="button"
                      onClick={() => setIsOpen(false)}
                      className="cursor-pointer rounded-full border border-amber-200/25 bg-black/60 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-amber-100 hover:border-amber-300/60"
                    >
                      Close Book
                    </button>
                  </div>
                </div>

                <div
                  className="relative grid grid-cols-1 overflow-visible rounded-3xl border border-amber-200/20 bg-[#14100d]/95 shadow-[0_36px_110px_rgba(0,0,0,0.95)] lg:grid-cols-2"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-y-0 left-1/2 z-20 hidden w-12 -translate-x-1/2 bg-gradient-to-r from-black/90 via-amber-200/20 to-black/90 lg:block"
                  />

                  <div className="rounded-t-3xl border-b border-white/10 p-6 sm:p-8 lg:rounded-l-3xl lg:rounded-tr-none lg:border-b-0 lg:border-r">
                    <DemoStructurePage project={currentProject} />
                  </div>

                  <div className="flex flex-col justify-between gap-6 rounded-b-3xl p-6 sm:p-8 lg:rounded-r-3xl lg:rounded-bl-none">
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <span
                          className={`rounded-full border px-3 py-1 text-[10px] font-semibold uppercase tracking-wider ${currentProject.accent.pill}`}
                        >
                          {currentProject.tag}
                        </span>
                        <span className="font-mono text-xs text-stone-400">
                          Page {currentProject.index} / 03
                        </span>
                      </div>

                      <div>
                        <h3 className="font-serif text-3xl font-bold text-white">
                          {currentProject.title}
                        </h3>
                        <p className="mt-1 text-sm font-medium text-amber-300">
                          {currentProject.subtitle}
                        </p>
                      </div>

                      <p className="text-sm leading-relaxed text-stone-300">
                        {currentProject.description}
                      </p>

                      <div className="grid grid-cols-2 gap-2.5 pt-1">
                        <div className="rounded-xl border border-white/10 bg-black/45 p-3">
                          <p className="text-[10px] uppercase tracking-wider text-stone-400">
                            Frontend
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-white">
                            {currentProject.stack.frontend}
                          </p>
                        </div>
                        <div className="rounded-xl border border-white/10 bg-black/45 p-3">
                          <p className="text-[10px] uppercase tracking-wider text-stone-400">
                            Backend
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-white">
                            {currentProject.stack.backend}
                          </p>
                        </div>
                        <div className="rounded-xl border border-white/10 bg-black/45 p-3">
                          <p className="text-[10px] uppercase tracking-wider text-stone-400">
                            Database
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-white">
                            {currentProject.stack.database}
                          </p>
                        </div>
                        <div className="rounded-xl border border-white/10 bg-black/45 p-3">
                          <p className="text-[10px] uppercase tracking-wider text-stone-400">
                            Deploy
                          </p>
                          <p className="mt-0.5 text-sm font-semibold text-white">
                            {currentProject.stack.deploy}
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center justify-between border-t border-white/10 pt-4">
                      <button
                        type="button"
                        onClick={handlePrev}
                        disabled={Boolean(flipState)}
                        className="cursor-pointer rounded-full border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold text-stone-200 transition hover:border-amber-300/60 disabled:opacity-50"
                      >
                        ← Prev Page
                      </button>
                      <button
                        type="button"
                        onClick={handleNext}
                        disabled={Boolean(flipState)}
                        className="cursor-pointer rounded-full border border-amber-300/50 bg-amber-400/15 px-4 py-2 text-xs font-semibold text-amber-200 transition hover:bg-amber-400/25 disabled:opacity-50"
                      >
                        Next Page →
                      </button>
                    </div>
                  </div>

                  {/* Curved Hinged Paper Leaf */}
                  <AnimatePresence>
                    {flipState && nextProject && (
                      <motion.div
                        key={flipState.key}
                        initial={{
                          rotateY: flipState.dir === "next" ? 0 : -178,
                          scaleX: 1,
                        }}
                        animate={{
                          rotateY: flipState.dir === "next" ? -178 : 0,
                          scaleX: [1, 0.94, 1],
                        }}
                        exit={{ opacity: 0 }}
                        transition={{
                          duration: 0.86,
                          ease: [0.19, 0.88, 0.24, 1],
                        }}
                        style={{
                          transformOrigin: "left center",
                          transformStyle: "preserve-3d",
                          left: "50%",
                          width: "50%",
                        }}
                        className="pointer-events-none absolute inset-y-0 z-30 hidden lg:block"
                      >
                        <div
                          style={{ backfaceVisibility: "hidden" }}
                          className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-r-3xl border-l border-black/30 bg-gradient-to-r from-[#d8c19c] via-[#efe3cc] to-[#f7efe0] p-8 text-stone-900 shadow-[24px_0_55px_rgba(0,0,0,0.65)]"
                        >
                          <div
                            aria-hidden="true"
                            className="absolute inset-y-0 left-0 w-10 bg-gradient-to-r from-black/30 to-transparent"
                          />
                          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-stone-600">
                            <span>Chapter {currentProject.index}</span>
                            <span>Turning</span>
                          </div>
                          <div>
                            <h4 className="font-serif text-3xl font-bold text-stone-900">
                              {currentProject.title}
                            </h4>
                            <p className="mt-1 text-sm text-stone-700">
                              {currentProject.subtitle}
                            </p>
                          </div>
                          <div className="space-y-2 opacity-30">
                            <div className="h-[1px] w-full bg-stone-900" />
                            <div className="h-[1px] w-4/5 bg-stone-900" />
                          </div>
                        </div>

                        <div
                          style={{
                            backfaceVisibility: "hidden",
                            transform: "rotateY(180deg)",
                          }}
                          className="relative flex h-full w-full flex-col justify-between overflow-hidden rounded-l-3xl border-r border-black/30 bg-gradient-to-l from-[#d5be97] via-[#ead9bc] to-[#f5ecdc] p-8 text-stone-900 shadow-[-24px_0_55px_rgba(0,0,0,0.65)]"
                        >
                          <div
                            aria-hidden="true"
                            className="absolute inset-y-0 right-0 w-10 bg-gradient-to-l from-black/30 to-transparent"
                          />
                          <div className="flex items-center justify-between font-mono text-xs uppercase tracking-widest text-stone-600">
                            <span>Next Page</span>
                            <span>Chapter {nextProject.index}</span>
                          </div>
                          <div>
                            <h4 className="font-serif text-3xl font-bold text-stone-900">
                              {nextProject.title}
                            </h4>
                            <p className="mt-1 text-sm text-stone-700">
                              {nextProject.subtitle}
                            </p>
                          </div>
                          <div className="space-y-2 opacity-30">
                            <div className="h-[1px] w-full bg-stone-900" />
                            <div className="h-[1px] w-4/5 bg-stone-900" />
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}

export default ProjectsShowcase;
