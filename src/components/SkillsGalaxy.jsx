import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const SKILLS = [
  {
    id: "html",
    name: "HTML",
    ring: 1,
    angle: 0,
    category: "Core Web",
    note: "Semantic markup, accessibility, SEO-ready structure.",
  },
  {
    id: "css",
    name: "CSS",
    ring: 1,
    angle: 120,
    category: "Core Web",
    note: "Layouts, responsive grids, custom animations & polish.",
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    ring: 1,
    angle: 240,
    category: "UI System",
    note: "Utility-first design systems, dark glass UI, fast prototyping.",
  },
  {
    id: "js",
    name: "JavaScript",
    ring: 2,
    angle: 20,
    category: "Engineering",
    note: "ES6+, async flows, DOM interactivity, client logic.",
  },
  {
    id: "react",
    name: "React",
    ring: 2,
    angle: 110,
    category: "Front-End",
    note: "Component architecture, hooks, motion transitions, SPAs.",
  },
  {
    id: "sql",
    name: "SQL",
    ring: 2,
    angle: 200,
    category: "Data & DB",
    note: "Relational schema design, joins, aggregations & querying.",
  },
  {
    id: "python",
    name: "Python",
    ring: 2,
    angle: 290,
    category: "Backend & Data",
    note: "Scripting, automation, APIs & data-driven workflows.",
  },
  {
    id: "django",
    name: "Django",
    ring: 3,
    angle: 10,
    category: "Full Stack",
    note: "MVT architecture, ORM, auth, REST backends.",
  },
  {
    id: "analytics",
    name: "Data Analytics",
    ring: 3,
    angle: 100,
    category: "Insights",
    note: "Trend analysis, metric tracking, SQL + Python reporting.",
  },
  {
    id: "vibe",
    name: "Vibe Coding",
    ring: 3,
    angle: 190,
    category: "AI Workflow",
    note: "Rapid AI-assisted iteration, prompt architecture & shipping.",
  },
  {
    id: "marketing",
    name: "Digital Marketing",
    ring: 3,
    angle: 280,
    category: "Growth",
    note: "SEO basics, social media strategy, campaign analytics & audience reach.",
  },
];

/* Subtle static starfield generated once */
const STARS = Array.from({ length: 45 }, (_, i) => ({
  id: i,
  top: `${(i * 37) % 100}%`,
  left: `${(i * 61 + 13) % 100}%`,
  size: i % 5 === 0 ? 3 : 2,
  opacity: 0.25 + (i % 4) * 0.15,
  delay: (i % 6) * 0.6,
}));

/* 3D Rotating Wireframe Object inside the center Sun */
function Core3DObject() {
  return (
    <div
      className="relative flex h-32 w-32 items-center justify-center sm:h-36 sm:w-36"
      style={{ perspective: "600px" }}
    >
      {/* 3D Gyro Rings */}
      <motion.div
        animate={{ rotateX: 360, rotateY: 360 }}
        transition={{ duration: 14, repeat: Infinity, ease: "linear" }}
        style={{ transformStyle: "preserve-3d" }}
        className="absolute inset-0"
      >
        <div className="absolute inset-2 rounded-full border border-cyan-300/60" />
        <div
          className="absolute inset-2 rounded-full border border-indigo-400/50"
          style={{ transform: "rotateY(60deg)" }}
        />
        <div
          className="absolute inset-2 rounded-full border border-cyan-200/40"
          style={{ transform: "rotateX(65deg)" }}
        />
      </motion.div>

      {/* Solid Glass Core Label */}
      <div className="relative z-10 flex h-24 w-24 flex-col items-center justify-center rounded-full border border-cyan-300/70 bg-gradient-to-br from-cyan-400/25 via-slate-900/95 to-black text-center shadow-[0_0_55px_rgba(34,211,238,0.5)] sm:h-28 sm:w-28">
        <span className="text-[10px] font-bold uppercase tracking-[0.22em] text-cyan-300">
          TECH
        </span>
        <span className="mt-0.5 text-sm font-extrabold uppercase tracking-wider text-white sm:text-base">
          SKILLS
        </span>
      </div>
    </div>
  );
}

function SkillsGalaxy({ activeNav = "skills", onNavigate }) {
  const [selectedSkill, setSelectedSkill] = useState(SKILLS[0]);

  const orbitRings = useMemo(
    () => [
      { ring: 1, size: 240, duration: 28, direction: 1 },
      { ring: 2, size: 380, duration: 40, direction: -1 },
      { ring: 3, size: 520, duration: 54, direction: 1 },
    ],
    []
  );

  return (
    <section
      id="skills"
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-[#04060d] text-white"
    >
      {/* Clean Deep-Space Background (Grid + Glows + Stars) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_42%,rgba(34,211,238,0.14)_0%,rgba(67,56,202,0.08)_35%,rgba(4,6,13,0.96)_72%,#04060d_100%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(148,163,184,0.25) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.25) 1px, transparent 1px)",
          backgroundSize: "52px 52px",
        }}
      />
      <div aria-hidden="true" className="pointer-events-none absolute inset-0">
        {STARS.map((star) => (
          <motion.span
            key={star.id}
            animate={{ opacity: [star.opacity, star.opacity * 0.25, star.opacity] }}
            transition={{
              duration: 3.5,
              repeat: Infinity,
              delay: star.delay,
              ease: "easeInOut",
            }}
            style={{
              top: star.top,
              left: star.left,
              width: `${star.size}px`,
              height: `${star.size}px`,
            }}
            className="absolute rounded-full bg-cyan-100"
          />
        ))}
      </div>

      {/* Shared Navbar */}
      <header className="sticky top-0 z-30 flex w-full items-center justify-center px-4 pt-5 pb-3 sm:px-8">
        <nav className="flex items-center gap-1 rounded-full border border-white/10 bg-black/65 px-3 py-2 backdrop-blur-xl sm:gap-2 sm:px-5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate?.(item.id)}
                className={`relative cursor-pointer px-3 py-1.5 text-xs font-medium uppercase tracking-wider transition sm:px-4 sm:text-[13px] ${
                  isActive ? "text-white" : "text-slate-400 hover:text-slate-200"
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-underline"
                    transition={{ type: "spring", stiffness: 320, damping: 28 }}
                    className="absolute inset-x-3 -bottom-0.5 h-[2px] rounded-full bg-cyan-400"
                  />
                )}
              </button>
            );
          })}
        </nav>
      </header>

      {/* Centered Straight Solar System Layout (No outside title) */}
      <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col items-center justify-center gap-8 px-4 py-6 pb-12 sm:px-8">
        {/* Straight Centered Solar System */}
        <div className="relative flex h-[340px] w-full max-w-[540px] items-center justify-center sm:h-[500px]">
          {/* 3D Core Sun (TECH SKILLS strictly inside) */}
          <div className="relative z-20">
            <Core3DObject />
          </div>

          {/* Straight Orbit Rings */}
          {orbitRings.map(({ ring, size, duration, direction }) => {
            const ringSkills = SKILLS.filter((s) => s.ring === ring);
            const scaleSize = `min(${size}px, ${Math.round((size / 540) * 90)}vw)`;

            return (
              <motion.div
                key={ring}
                animate={{ rotate: direction * 360 }}
                transition={{ duration, repeat: Infinity, ease: "linear" }}
                style={{ width: scaleSize, height: scaleSize }}
                className="pointer-events-none absolute rounded-full border border-cyan-400/25"
              >
                {ringSkills.map((skill) => {
                  const rad = (skill.angle * Math.PI) / 180;
                  const radiusPercent = 50;
                  const x = radiusPercent + radiusPercent * Math.cos(rad);
                  const y = radiusPercent + radiusPercent * Math.sin(rad);
                  const isSelected = selectedSkill.id === skill.id;

                  return (
                    <motion.button
                      key={skill.id}
                      type="button"
                      animate={{ rotate: -direction * 360 }}
                      transition={{ duration, repeat: Infinity, ease: "linear" }}
                      onClick={() => setSelectedSkill(skill)}
                      onMouseEnter={() => setSelectedSkill(skill)}
                      style={{ left: `${x}%`, top: `${y}%` }}
                      className={`pointer-events-auto absolute -translate-x-1/2 -translate-y-1/2 cursor-pointer whitespace-nowrap rounded-full border px-2.5 py-1 text-[10px] font-semibold tracking-wide backdrop-blur-md transition sm:px-3.5 sm:py-1.5 sm:text-xs ${
                        isSelected
                          ? "border-cyan-300 bg-cyan-400/25 text-white shadow-[0_0_24px_rgba(34,211,238,0.65)]"
                          : "border-white/15 bg-slate-950/85 text-slate-200 hover:border-cyan-400/60"
                      }`}
                    >
                      {skill.name}
                    </motion.button>
                  );
                })}
              </motion.div>
            );
          })}
        </div>

        {/* Selected Skill Inspector Card */}
        <motion.div
          key={selectedSkill.id}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
          className="w-full max-w-2xl rounded-2xl border border-white/15 bg-white/[0.04] px-5 py-4 text-center backdrop-blur-md"
        >
          <div className="flex flex-wrap items-center justify-center gap-2">
            <h3 className="text-lg font-bold text-white">{selectedSkill.name}</h3>
            <span className="rounded-full border border-cyan-400/40 bg-cyan-500/10 px-3 py-0.5 text-[11px] font-medium text-cyan-200">
              {selectedSkill.category}
            </span>
          </div>
          <p className="mt-1.5 text-sm text-slate-300">{selectedSkill.note}</p>
        </motion.div>
      </div>
    </section>
  );
}

export default SkillsGalaxy;
