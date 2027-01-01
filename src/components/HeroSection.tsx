"use client";

import {
  AnimatePresence,
  motion,
  useMotionTemplate,
  useMotionValue,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Github,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { TECH_ITEMS, type TechItem } from "./TechLogos";

const HALF_TRACK = [...TECH_ITEMS, ...TECH_ITEMS];
const AUTO_ROTATE_MS = 5000;

interface ActivePopup {
  item: TechItem;
  x: number;
  top: number;
  arrowShift: number;
}

interface HeroFeaturedItem {
  slug: string;
  track: string;
  period: string;
  title: string;
  impact: string;
  image: string;
}

const LEFT_FEATURED: HeroFeaturedItem[] = [
  {
    slug: "sehat-herbal-platform",
    track: "Product & Web",
    period: "Dec 2026",
    title: "SehatHerbal Clinic Platform",
    impact: "3 integrated apps (Landing, Patient & Admin) on Supabase",
    image: "/images/sehat-herbal-preview.png",
  },
  {
    slug: "clactify-dashboard",
    track: "Product & Web",
    period: "Sep 2025 – Jul 2026",
    title: "Clactify IoT/AI Dashboard",
    impact: "9 UAT-approved React & Supabase Realtime pages",
    image: "/images/clactify-dashboard-thumb.png",
  },
  {
    slug: "qr-self-order-cafe",
    track: "Product & Web",
    period: "Nov 2026",
    title: "QR Self-Order Cafe App",
    impact: "Table QR ordering + live staff queue & CSV export",
    image: "/images/cafe-order-preview.jpg",
  },
  {
    slug: "speakup-english-ai",
    track: "Product & Web",
    period: "Jun 2026",
    title: "SpeakUp AI English App",
    impact: "Next.js 16 + Groq LLM voice practice & TOEFL prep",
    image: "/images/speakup-preview.png",
  },
  {
    slug: "mypertamina-improvement",
    track: "UI/UX Design",
    period: "Jul – Sep 2024",
    title: "MyPertamina Improvement",
    impact: "Hacktiv8 case study • E-Voucher onboarding & SPBU list",
    image: "/images/mypertamina-preview.png",
  },
  {
    slug: "tripease-hotel-booking",
    track: "UI/UX Design",
    period: "Jul – Aug 2024",
    title: "TripEase Hotel Booking",
    impact: "Mobile booking UX with map view & Figma design system",
    image: "/images/tripease-preview.png",
  },
];

const RIGHT_FEATURED: HeroFeaturedItem[] = [
  {
    slug: "telkom-pii-classification",
    track: "Data & AI",
    period: "Jun – Aug 2025",
    title: "Automatic PII Classification",
    impact: "290,230 records • IndoBERT + Regex hybrid pipeline",
    image: "/images/telkom-pii.svg",
  },
  {
    slug: "airbnb-big-data-pipeline",
    track: "Data & AI",
    period: "Nov 2025 – Jan 2026",
    title: "Airbnb Big Data (ETL vs ELT)",
    impact: "259K clean rows • Star Schema & Power BI dashboard",
    image: "/images/airbnb-dashboard-thumb.png",
  },
  {
    slug: "used-car-price-prediction",
    track: "Data & AI",
    period: "Jun 2025",
    title: "Used Car Price Prediction",
    impact: "XGBoost regression model deployed in interactive Streamlit UI",
    image: "/images/uasds-car-price.svg",
  },
];

function HeroFeaturedCard({
  items,
}: {
  items: HeroFeaturedItem[];
  align?: "left" | "right";
}) {
  const [idx, setIdx] = useState(0);
  const [dir, setDir] = useState<1 | -1>(1);
  const [paused, setPaused] = useState(false);

  const count = items.length;
  const current = items[idx];
  const prevItem = items[(idx - 1 + count) % count];
  const nextItem = items[(idx + 1) % count];

  const prev = () => {
    setDir(-1);
    setIdx((i) => (i - 1 + count) % count);
  };
  const next = () => {
    setDir(1);
    setIdx((i) => (i + 1) % count);
  };
  const goTo = (target: number) => {
    setDir(target >= idx ? 1 : -1);
    setIdx(target);
  };

  useEffect(() => {
    if (paused || count <= 1) return;
    const timer = window.setTimeout(() => {
      setDir(1);
      setIdx((i) => (i + 1) % count);
    }, AUTO_ROTATE_MS);
    return () => window.clearTimeout(timer);
  }, [idx, paused, count]);

  return (
    <div
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative w-full max-w-[480px] px-5 sm:px-6"
    >
      {/* Left Peeking Shadow Card (Previous Project — clickable) */}
      {count > 1 ? (
        <button
          type="button"
          onClick={prev}
          aria-label={`Previous project: ${prevItem.title}`}
          title={`Previous: ${prevItem.title}`}
          className="group/peek absolute top-4 bottom-4 left-0 right-12 z-0 origin-left -rotate-[1.8deg] overflow-hidden rounded-xl border border-zinc-700/60 bg-[#1a1a1d] opacity-60 shadow-[0_14px_35px_rgba(0,0,0,0.5)] transition-all duration-300 hover:-translate-x-1.5 hover:opacity-90 focus:outline-none"
        >
          <img
            src={prevItem.image}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-left opacity-70 blur-[0.4px] transition-all duration-300 group-hover/peek:opacity-90 group-hover/peek:blur-0"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#18181b]/75 via-[#18181b]/55 to-[#18181b]/85 transition-opacity group-hover/peek:opacity-65"
          />
        </button>
      ) : null}

      {/* Right Peeking Shadow Card (Next Project — clickable) */}
      {count > 1 ? (
        <button
          type="button"
          onClick={next}
          aria-label={`Next project: ${nextItem.title}`}
          title={`Next: ${nextItem.title}`}
          className="group/peek absolute top-4 bottom-4 right-0 left-12 z-0 origin-right rotate-[1.8deg] overflow-hidden rounded-xl border border-zinc-700/60 bg-[#1a1a1d] opacity-60 shadow-[0_14px_35px_rgba(0,0,0,0.5)] transition-all duration-300 hover:translate-x-1.5 hover:opacity-90 focus:outline-none"
        >
          <img
            src={nextItem.image}
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-right opacity-70 blur-[0.4px] transition-all duration-300 group-hover/peek:opacity-90 group-hover/peek:blur-0"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-gradient-to-l from-[#18181b]/75 via-[#18181b]/55 to-[#18181b]/85 transition-opacity group-hover/peek:opacity-65"
          />
        </button>
      ) : null}

      {/* Active Front Showcase Card */}
      <div className="relative z-20 w-full overflow-hidden rounded-xl border border-zinc-700/85 bg-[#202023] text-left shadow-[0_26px_65px_rgba(0,0,0,0.65)] transition-colors hover:border-zinc-500">
        {/* Edge-to-Edge Enlarged Project Preview Image */}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={current.slug}
            initial={{ opacity: 0, x: dir * 24, scale: 0.98 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: dir * -24, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          >
            <Link href={`/projects/${current.slug}`} className="group block">
              <div className="relative aspect-[16/9] w-full overflow-hidden bg-zinc-900">
                <img
                  src={current.image}
                  alt={current.title}
                  className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                />
              </div>

              {/* Clean Editorial Caption Area */}
              <div className="border-t border-zinc-800 px-4 pt-3.5 pb-3">
                <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-zinc-400">
                  <span className="font-semibold uppercase tracking-[0.14em] text-zinc-300">
                    {current.track}
                  </span>
                  <span>{current.period}</span>
                </div>

                <div className="mt-1.5 flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="truncate text-base font-bold tracking-tight text-white transition-colors group-hover:text-zinc-200">
                      {current.title}
                    </h3>
                    <p className="mt-0.5 line-clamp-1 text-xs text-zinc-400">
                      {current.impact}
                    </p>
                  </div>
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-zinc-700 bg-zinc-800/70 text-zinc-200 transition-all group-hover:border-white group-hover:bg-white group-hover:text-[#202023]">
                    <ArrowUpRight className="h-4 w-4" />
                  </span>
                </div>
              </div>
            </Link>
          </motion.div>
        </AnimatePresence>

        {/* Minimal Footer Controls: Clickable Slide Dashes + Prev/Next */}
        <div className="flex items-center justify-between border-t border-zinc-800/90 bg-[#1b1b1e] px-4 py-2">
          <div className="flex items-center gap-1.5">
            {items.map((item, i) => (
              <button
                key={item.slug}
                type="button"
                onClick={() => goTo(i)}
                aria-label={`Show ${item.title}`}
                className={`h-1 rounded-full transition-all duration-300 ${
                  i === idx
                    ? "w-6 bg-white"
                    : "w-2 bg-zinc-700 hover:bg-zinc-500"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-1">
            <span className="mr-1.5 font-mono text-[10px] text-zinc-500">
              0{idx + 1} / 0{count}
            </span>
            <button
              type="button"
              onClick={prev}
              aria-label={`Previous ${current.track} project`}
              className="flex h-6 w-6 items-center justify-center rounded border border-zinc-800 text-zinc-400 transition-colors hover:border-zinc-600 hover:text-white"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={next}
              aria-label={`Next ${current.track} project`}
              className="flex h-6 w-6 items-center justify-center rounded border border-zinc-800 text-zinc-400 transition-colors hover:border-zinc-600 hover:text-white"
            >
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const [activePopup, setActivePopup] = useState<ActivePopup | null>(null);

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
      <div className="relative z-10 mx-auto max-w-[1380px] px-6 pt-14 md:pt-20 lg:px-10">
        {/* Top Centered Editorial Name & Role Subtitle */}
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

        {/* 3-Column Balanced Editorial Stage: Enlarged Left Showcase | Centered Portrait | Enlarged Right Showcase */}
        <div className="mt-8 grid items-end gap-8 lg:mt-6 lg:grid-cols-[minmax(0,1fr)_minmax(290px,375px)_minmax(0,1fr)] lg:gap-8">
          {/* Left Side: Featured Product & Web Highlight + Primary CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.16,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="order-2 flex flex-col items-center pb-4 lg:order-1 lg:items-start lg:pb-10"
          >
            <HeroFeaturedCard items={LEFT_FEATURED} align="left" />

            <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
              <Link
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#292929] shadow-sm transition-all hover:bg-zinc-200 sm:text-sm"
              >
                Explore Projects
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="#contact"
                className="inline-flex items-center gap-2 rounded-full border border-zinc-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:border-white hover:bg-white/10 sm:text-sm"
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
                sizes="(max-width: 640px) 320px, (max-width: 1024px) 360px, 375px"
                className="relative z-10 h-auto w-full max-w-[320px] select-none object-contain drop-shadow-[0_24px_45px_rgba(0,0,0,0.55)] sm:max-w-[360px] lg:max-w-[375px]"
              />
            </div>
          </motion.div>

          {/* Right Side: Featured Data & AI Highlight */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: 0.5,
              delay: 0.22,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="order-3 flex flex-col items-center pb-10 lg:items-end lg:pb-10"
          >
            <HeroFeaturedCard items={RIGHT_FEATURED} align="right" />

            <div className="mt-5 flex h-10 items-center justify-center lg:justify-end">
              <Link
                href="#projects"
                className="group inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-zinc-400 transition-colors hover:text-white"
              >
                <span>Browse all documented work</span>
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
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
