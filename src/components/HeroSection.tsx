"use client";

import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import { ArrowRight, Github } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { TECH_ITEMS, type TechItem } from "./TechLogos";

const HALF_TRACK = [...TECH_ITEMS, ...TECH_ITEMS];

interface ActivePopup {
  item: TechItem;
  x: number;
  top: number;
  arrowShift: number;
}

type RoleLensKey = "overview" | "data-ai" | "product-web";

const ROLE_LENSES: {
  key: RoleLensKey;
  label: string;
  focusLabel: string;
  focusLines: [string, string];
  glanceLabel: string;
  glanceLines: [string, string];
}[] = [
  {
    key: "overview",
    label: "Overview",
    focusLabel: "Core Focus",
    focusLines: [
      "Data Engineering & Applied AI",
      "UI/UX Design & Frontend Web",
    ],
    glanceLabel: "At a Glance",
    glanceLines: [
      "Enterprise Data Science Internship",
      "End-to-End Web & AI Product Delivery",
    ],
  },
  {
    key: "data-ai",
    label: "Data & AI",
    focusLabel: "Data & ML Track",
    focusLines: [
      "ETL / ELT & Data Warehousing",
      "NLP Fine-Tuning & Hybrid Models",
    ],
    glanceLabel: "Track Record",
    glanceLines: [
      "290K+ Enterprise Records Processed",
      "Python, SQL, PostgreSQL & Power BI",
    ],
  },
  {
    key: "product-web",
    label: "Product & Web",
    focusLabel: "Design & Engineering",
    focusLines: [
      "UX Research, Flows & Figma Systems",
      "Responsive React & TypeScript Apps",
    ],
    glanceLabel: "Track Record",
    glanceLines: [
      "UI/UX Design Bootcamp Graduate",
      "Realtime Dashboards & API Integration",
    ],
  },
];

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [activePopup, setActivePopup] = useState<ActivePopup | null>(null);
  const [activeLens, setActiveLens] = useState<RoleLensKey>("overview");

  // Smooth GPU-only cursor spotlight across the Hero grid
  const rawMouseX = useMotionValue(-400);
  const rawMouseY = useMotionValue(-400);
  const smoothX = useSpring(rawMouseX, { stiffness: 180, damping: 28 });
  const smoothY = useSpring(rawMouseY, { stiffness: 180, damping: 28 });
  const spotlightBg = useMotionTemplate`radial-gradient(420px circle at ${smoothX}px ${smoothY}px, rgba(255,255,255,0.09), transparent 72%)`;

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = heroRef.current?.getBoundingClientRect();
    if (!rect) return;
    rawMouseX.set(e.clientX - rect.left);
    rawMouseY.set(e.clientY - rect.top);
  };

  const handleHeroMouseLeave = () => {
    rawMouseX.set(-400);
    rawMouseY.set(-400);
  };

  const openPopup = (item: TechItem, el: HTMLButtonElement) => {
    const barEl = barRef.current;
    if (!barEl) return;
    const barRect = barEl.getBoundingClientRect();
    const btnRect = el.getBoundingClientRect();

    const rawX = btnRect.left - barRect.left + btnRect.width / 2;
    const halfCard = 136;
    const clampedX = Math.max(
      halfCard,
      Math.min(barRect.width - halfCard, rawX)
    );

    setActivePopup({
      item,
      x: clampedX,
      top: btnRect.top - barRect.top,
      arrowShift: rawX - clampedX,
    });
  };

  const currentLens =
    ROLE_LENSES.find((l) => l.key === activeLens) ?? ROLE_LENSES[0];

  return (
    <section
      ref={heroRef}
      id="about"
      onMouseMove={handleHeroMouseMove}
      onMouseLeave={handleHeroMouseLeave}
      className="relative overflow-x-clip bg-[#292929] text-white"
    >
      {/* Subtle monochrome architectural grid matching ContactSection */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      {/* Interactive cursor-following monochrome spotlight */}
      <motion.div
        aria-hidden="true"
        style={{ background: spotlightBg }}
        className="pointer-events-none absolute inset-0"
      />

      {/* Soft centered studio rim glow behind the cutout portrait */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-20 left-1/2 h-[480px] w-[480px] -translate-x-1/2 rounded-full bg-white/[0.08] blur-[110px]"
      />

      {/* Architectural corner registration marks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-7 left-7 hidden font-mono text-xs text-zinc-600/80 select-none lg:block"
      >
        +
      </span>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-7 right-7 hidden font-mono text-xs text-zinc-600/80 select-none lg:block"
      >
        +
      </span>

      {/* Main Editorial Hero Composition */}
      <div className="relative z-10 mx-auto max-w-6xl px-6 pt-14 md:pt-20">
        {/* Top Centered Editorial Name & Role Subtitle (Option 6) */}
        <div className="mx-auto max-w-4xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="flex items-center justify-center gap-3 font-mono text-[11px] font-semibold uppercase tracking-[0.24em] text-zinc-400"
          >
            <span className="h-px w-8 bg-zinc-600" />
            <span>Portfolio &bull; Computer Engineering &apos;26</span>
            <span className="h-px w-8 bg-zinc-600" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.55,
              delay: 0.08,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-4 text-4xl font-extrabold tracking-[-0.04em] text-white sm:text-6xl lg:text-[4.6rem] lg:leading-[1.02]"
          >
            Fadhil Ahmad <span className="text-zinc-400">Izzati</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.14,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="mt-3 text-base font-medium tracking-wide text-zinc-300 sm:text-xl"
          >
            Data, AI &amp; Product Engineering
          </motion.p>
        </div>

        {/* 3-Column Balanced Editorial Stage with Enlarged Centered Cutout Portrait */}
        <div className="mt-6 grid items-end gap-8 lg:mt-4 lg:grid-cols-[1fr_minmax(350px,430px)_1fr] lg:gap-6">
          {/* Left Side: Clear General Bio & Primary Actions */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="order-2 pb-4 text-center lg:order-1 lg:pb-12 lg:text-left"
          >
            <p className="mx-auto max-w-md text-sm leading-relaxed text-zinc-300 sm:text-[0.95rem] lg:mx-0">
              Computer Engineering graduate from{" "}
              <strong className="font-semibold text-white">
                Telkom University
              </strong>{" "}
              (GPA 3.63/4.00) combining{" "}
              <strong className="font-semibold text-white">
                Data Engineering &amp; Applied AI
              </strong>{" "}
              with{" "}
              <strong className="font-semibold text-white">
                UI/UX &amp; Frontend Development
              </strong>{" "}
              to turn complex data into clean, practical web products.
            </p>

            <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
              <Link
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-[#292929] shadow-sm transition-all hover:bg-zinc-200"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:border-white hover:bg-white/10"
              >
                Contact Me
              </Link>
              <a
                href="https://github.com/Ragen11"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub Profile"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-zinc-600 text-zinc-200 transition-colors hover:border-white hover:bg-white hover:text-[#292929]"
              >
                <Github className="h-4 w-4" />
              </a>
            </div>
          </motion.div>

          {/* Center: Enlarged Transparent Cutout Portrait with Concentric Architectural Halo */}
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{
              duration: 0.6,
              delay: 0.12,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="order-1 flex justify-center lg:order-2"
          >
            <div className="relative flex w-full items-end justify-center border-b border-zinc-700/70 lg:border-b-0">
              {/* Subtle architectural orbital rings framing the cutout portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-12 left-1/2 h-[330px] w-[330px] -translate-x-1/2 rounded-full border border-white/[0.08] sm:h-[390px] sm:w-[390px]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute bottom-6 left-1/2 h-[410px] w-[410px] -translate-x-1/2 rounded-full border border-dashed border-white/[0.06] sm:h-[470px] sm:w-[470px]"
              />
              <Image
                src="/images/fadhil-portrait.png"
                alt="Fadhil Ahmad Izzati"
                width={869}
                height={1159}
                priority
                sizes="(max-width: 640px) 320px, (max-width: 1024px) 390px, 430px"
                className="relative z-10 h-auto w-full max-w-[320px] select-none object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.55)] sm:max-w-[380px] lg:max-w-[430px]"
              />
            </div>
          </motion.div>

          {/* Right Side: Interactive Role Perspective Switcher (General, Recruiter-Friendly) */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="order-3 pb-10 text-center lg:pb-12 lg:text-right"
          >
            {/* Interactive Minimal Underline Tabs */}
            <div className="mb-5 inline-flex items-center gap-4 border-b border-zinc-700/80 pb-2">
              {ROLE_LENSES.map((lens) => {
                const isSelected = activeLens === lens.key;
                return (
                  <button
                    key={lens.key}
                    type="button"
                    onClick={() => setActiveLens(lens.key)}
                    className={`relative pb-1 font-mono text-[11px] font-semibold uppercase tracking-wider transition-colors ${
                      isSelected
                        ? "text-white"
                        : "text-zinc-500 hover:text-zinc-300"
                    }`}
                  >
                    {lens.label}
                    {isSelected ? (
                      <motion.span
                        layoutId="heroLensUnderline"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute right-0 -bottom-[9px] left-0 h-[2px] bg-white"
                      />
                    ) : null}
                  </button>
                );
              })}
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={currentLens.key}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                className="space-y-4"
              >
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                    {currentLens.focusLabel}
                  </p>
                  <p className="mt-1 text-sm font-medium text-zinc-200">
                    {currentLens.focusLines[0]}
                    <br />
                    {currentLens.focusLines[1]}
                  </p>
                </div>

                <div className="mx-auto h-px w-16 bg-zinc-700 lg:mr-0 lg:ml-auto" />

                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                    {currentLens.glanceLabel}
                  </p>
                  <p className="mt-1 text-sm font-medium text-zinc-200">
                    {currentLens.glanceLines[0]}
                    <br />
                    {currentLens.glanceLines[1]}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* Full-Width Rectangular Technologies I Use Logo Bar (Soft Squircle Tiles + Hover Pop-up) */}
      <div
        ref={barRef}
        onMouseLeave={() => setActivePopup(null)}
        className="relative z-20 w-full bg-[#ededef] py-6 text-zinc-800"
      >
        {/* Floating Contextual Pop-up anchored directly above hovered logo */}
        <AnimatePresence>
          {activePopup ? (
            <motion.div
              key={activePopup.item.id}
              initial={{ opacity: 0, y: 6, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 4, scale: 0.96 }}
              transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
              style={{
                left: `${activePopup.x}px`,
                top: `${activePopup.top - 12}px`,
              }}
              className="pointer-events-none absolute z-50 w-[256px] -translate-x-1/2 -translate-y-full rounded-2xl border border-zinc-700/90 bg-[#1f1f22] px-4 py-3 text-left text-white shadow-2xl"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-sm font-bold tracking-tight text-white">
                  {activePopup.item.name}
                </span>
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-zinc-400">
                  {activePopup.item.category}
                </span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-zinc-300">
                {activePopup.item.usage}
              </p>
              {/* Caret pointer pointing directly at the hovered logo */}
              <span
                aria-hidden="true"
                style={{
                  transform: `translateX(calc(-50% + ${activePopup.arrowShift}px)) rotate(45deg)`,
                }}
                className="absolute -bottom-1.5 left-1/2 h-3 w-3 border-r border-b border-zinc-700/90 bg-[#1f1f22]"
              />
            </motion.div>
          ) : null}
        </AnimatePresence>

        <div className="mx-auto mb-2.5 flex max-w-6xl items-center justify-between px-6">
          <span className="font-mono text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
            Technologies I Use
          </span>
          <span className="font-mono text-[10px] text-zinc-400">
            Hover a logo to inspect
          </span>
        </div>

        <div className="relative flex w-full overflow-hidden py-4">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-[#ededef] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-[#ededef] to-transparent"
          />

          <div
            className="animate-marquee items-center gap-5 pr-5"
            style={{
              animationPlayState: activePopup ? "paused" : "running",
            }}
          >
            {[...HALF_TRACK, ...HALF_TRACK].map((item, idx) => {
              const isActive = activePopup?.item.id === item.id;
              return (
                <button
                  key={`${item.id}-${idx}`}
                  type="button"
                  aria-label={`${item.name} — ${item.category}`}
                  onMouseEnter={(e) => openPopup(item, e.currentTarget)}
                  onFocus={(e) => openPopup(item, e.currentTarget)}
                  onBlur={() => setActivePopup(null)}
                  onClick={(e) => {
                    if (activePopup?.item.id === item.id) {
                      setActivePopup(null);
                    } else {
                      openPopup(item, e.currentTarget);
                    }
                  }}
                  className={`group flex h-[66px] w-[66px] shrink-0 items-center justify-center rounded-[20px] bg-white transition-all duration-200 focus:outline-none ${
                    isActive
                      ? "-translate-y-1 scale-[1.06] shadow-[0_12px_26px_rgba(0,0,0,0.11),0_3px_8px_rgba(0,0,0,0.05)]"
                      : "shadow-[0_4px_14px_rgba(0,0,0,0.06),0_1px_2px_rgba(0,0,0,0.04)] hover:-translate-y-1 hover:scale-[1.06] hover:shadow-[0_12px_26px_rgba(0,0,0,0.11),0_3px_8px_rgba(0,0,0,0.05)]"
                  }`}
                >
                  <span
                    className={`transition-all duration-200 ${
                      isActive
                        ? "grayscale-0 opacity-100"
                        : "grayscale opacity-75 group-hover:grayscale-0 group-hover:opacity-100"
                    }`}
                  >
                    {item.icon}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
