import React from "react";
import { motion } from "framer-motion";

const PROFILE_PHOTO = "/profile.jpeg";

const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/aassii.e/",
  linkedin: "https://www.linkedin.com/in/mohammed-ashif-ali-811634311/",
  whatsapp: "https://wa.me/918075379301?text=Hi%20Mohammed%20Ashif%20Ali%20N.P",
};

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

const CAPABILITIES = [
  "UI Design",
  "Front-End Developer",
  "Back-End Developer",
  "Python Full Stack",
  "NEBOSH (Safety)",
  "Video Editing",
  "Digital Marketing",
  "Sales & Admin",
];

function InstagramIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="1.9">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function LinkedInIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M6.94 8.5H3.56V19.5h3.38V8.5zM5.25 3.5a1.97 1.97 0 1 0 0 3.94 1.97 1.97 0 0 0 0-3.94zM20.44 13.02c0-3.12-1.67-4.57-3.89-4.57-1.79 0-2.59.98-3.04 1.67V8.5h-3.38c.04.96 0 11 0 11h3.38v-6.14c0-.33.02-.66.12-.89.27-.66.88-1.35 1.9-1.35 1.34 0 1.88 1.02 1.88 2.52V19.5h3.38l.03-6.48z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2 22l5.25-1.38a9.86 9.86 0 0 0 4.79 1.22h.01c5.46 0 9.91-4.45 9.91-9.91C21.96 6.45 17.5 2 12.04 2zm5.79 14.08c-.24.68-1.42 1.31-1.95 1.39-.5.08-1.13.11-1.82-.11-.42-.13-.96-.31-1.65-.61-2.9-1.25-4.79-4.18-4.94-4.38-.14-.2-1.18-1.57-1.18-2.99s.75-2.12 1.01-2.41c.27-.29.58-.36.78-.36.19 0 .39 0 .56.01.18.01.42-.07.66.5.24.58.82 2.01.89 2.16.07.14.12.31.02.5-.1.2-.14.31-.29.48-.14.17-.3.38-.43.51-.14.14-.29.3-.13.58.17.29.75 1.24 1.61 2.01 1.11.99 2.04 1.3 2.33 1.44.29.14.46.12.63-.07.17-.2.73-.85.92-1.14.19-.29.39-.24.66-.14.27.1 1.7.8 1.99.95.29.14.48.22.56.34.07.12.07.7-.17 1.38z" />
    </svg>
  );
}

function ProfileDetails({ activeNav = "about", setActiveNav, onBack }) {
  const handleNavClick = (id) => {
    setActiveNav?.(id);
    if (id === "home") {
      onBack?.();
      return;
    }
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section
      id="about"
      className="relative flex min-h-[100dvh] w-full flex-col justify-between overflow-hidden bg-gradient-to-b from-black via-[#060913] to-black text-white"
    >
      {/* Subtle atmospheric glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-1/4 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl"
      />

      {/* Top Navbar with active underline */}
      <header className="sticky top-0 z-30 flex w-full items-center justify-center px-4 pt-5 pb-3 sm:px-8">
        <nav className="flex items-center gap-1 rounded-full border border-white/10 bg-black/55 px-3 py-2 backdrop-blur-xl sm:gap-2 sm:px-5">
          {NAV_ITEMS.map((item) => {
            const isActive = activeNav === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavClick(item.id)}
                className={`relative cursor-pointer px-3 py-1.5 text-xs font-medium tracking-wider uppercase transition sm:px-4 sm:text-[13px] ${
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

      {/* Main Content with bottom breathing space */}
      <div className="relative z-10 mx-auto my-auto grid w-full max-w-6xl grid-cols-1 items-center gap-10 px-4 py-10 pb-16 sm:px-8 sm:pb-20 lg:grid-cols-[minmax(300px,420px)_1fr] lg:px-14">
        {/* Left: Portrait dropping in from top */}
        <motion.div
          initial={{ opacity: 0, y: -85 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="mx-auto flex w-full max-w-[400px] items-center justify-center"
        >
          <img
            src={PROFILE_PHOTO}
            alt="Mohammed Ashif Ali N.P"
            className="block max-h-[68dvh] w-full rounded-3xl border border-white/15 object-cover object-top shadow-[0_24px_70px_rgba(0,0,0,0.85)]"
          />
        </motion.div>

        {/* Right: Bio, education, skills & icon-only socials dropping in from top */}
        <motion.div
          initial={{ opacity: 0, y: -85 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.05, delay: 0.28, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-6 text-center lg:text-left"
        >
          <div className="space-y-2">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-cyan-300">
              About Me
            </p>
            <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl">
              Mohammed Ashif Ali N.P
            </h2>
            <p className="text-sm font-medium uppercase tracking-[0.18em] text-slate-400">
              BCA · Yenepoya University · Python Full Stack Developer
            </p>
          </div>

          <p className="text-base leading-relaxed text-slate-300">
            I&apos;m Mohammed Ashif Ali N.P, a Bachelor of Computer Applications
            (BCA) graduate from Yenepoya University with an add-on Python Full
            Stack Developer course. Alongside UI design, front-end, and back-end
            development, I bring practical experience in NEBOSH safety, video
            editing, digital marketing, and sales &amp; administration.
          </p>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300">
                Education
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                BCA — Yenepoya University
              </p>
            </div>
            <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-4 backdrop-blur-md">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-cyan-300">
                Add-On Course
              </p>
              <p className="mt-1 text-sm font-semibold text-white">
                Python Full Stack Developer
              </p>
            </div>
          </div>

          <div id="skills" className="flex flex-wrap justify-center gap-2 pt-1 lg:justify-start">
            {CAPABILITIES.map((item) => (
              <span
                key={item}
                className="rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-slate-200"
              >
                {item}
              </span>
            ))}
          </div>

          {/* Icon-only Social Links */}
          <div id="contact" className="flex items-center justify-center gap-3.5 pt-2 lg:justify-start">
            <a
              href={SOCIAL_LINKS.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram"
              title="Instagram"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 backdrop-blur-md transition hover:border-cyan-400/60 hover:bg-cyan-400/10 hover:text-white"
            >
              <InstagramIcon />
            </a>

            <a
              href={SOCIAL_LINKS.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              title="LinkedIn"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 backdrop-blur-md transition hover:border-cyan-400/60 hover:bg-cyan-400/10 hover:text-white"
            >
              <LinkedInIcon />
            </a>

            <a
              href={SOCIAL_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="WhatsApp"
              title="WhatsApp"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 backdrop-blur-md transition hover:border-cyan-400/60 hover:bg-cyan-400/10 hover:text-white"
            >
              <WhatsAppIcon />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default ProfileDetails;
