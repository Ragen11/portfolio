"use client";

import { motion, useScroll, useSpring } from "framer-motion";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { useRef } from "react";
import { FadeIn } from "./MotionPrimitives";

interface TimelineEntry {
  id: string;
  yearMark: string;
  period: string;
  category: string;
  org: string;
  role: string;
  summary: string;
  points: string[];
  skills: string[];
  previews: {
    src: string;
    alt: string;
    caption: string;
    href: string;
  }[];
}

const TIMELINE: TimelineEntry[] = [
  {
    id: "clactify",
    yearMark: "'26",
    period: "Sep 2025 – Jul 2026",
    category: "Capstone • Product & Frontend",
    org: "Capstone Project — Clactify",
    role: "UI/UX Designer & Frontend Developer",
    summary:
      "End-to-end classroom activity monitoring platform combining IoT/AI telemetry with a 9-page React + TypeScript interface.",
    points: [
      "Designed UI/UX for all core application screens (Dashboard, Monitoring Results, Detail, Evaluation Reports, Schedule Input, Settings) in Figma.",
      "Built 9 responsive pages with React, TypeScript, and Tailwind CSS connected to Supabase Realtime and a FastAPI backend.",
      "Implemented RBAC (AdminRoute/ProtectedRoute), login rate limiting, and idle auto-logout; passed Study Program UAT on June 17, 2026.",
    ],
    skills: [
      "Figma",
      "React",
      "TypeScript",
      "Tailwind CSS",
      "Supabase Realtime",
      "FastAPI",
    ],
    previews: [
      {
        src: "/images/clactify-dashboard-thumb.png",
        alt: "Clactify IoT and AI classroom monitoring dashboard",
        caption: "Clactify Dashboard — UAT Approved (9 Pages)",
        href: "/projects/clactify-dashboard",
      },
    ],
  },
  {
    id: "telkom",
    yearMark: "'25",
    period: "Jun – Aug 2025",
    category: "Internship • Data Science & NLP",
    org: "PT Telkom Indonesia Tbk",
    role: "Data Science Intern • Divisi IT Unit Enterprise & Analytic Platform Operation",
    summary:
      "Automated Personally Identifiable Information (PII) classification replacing manual column inspection across enterprise datasets.",
    points: [
      "Consolidated and cleaned 290,230 records from 13 heterogeneous data sources into a unified training pipeline.",
      "Benchmarked XGBoost and fine-tuned IndoBERT-base-p1 alongside Logistic Regression and IndoT5 in a 2-person team.",
      "Shipped a hybrid IndoBERT-base-p1 + regex classifier after manual unseen-input evaluation revealed baseline overfitting.",
    ],
    skills: [
      "Python",
      "IndoBERT-base-p1",
      "XGBoost",
      "Scikit-learn",
      "Regex Hybrid",
      "Pandas",
    ],
    previews: [
      {
        src: "/images/telkom-pii.svg",
        alt: "PT Telkom Indonesia hybrid PII classification pipeline diagram",
        caption: "Hybrid PII Pipeline — 290,230 Records, 13 Sources",
        href: "/projects/telkom-pii-classification",
      },
    ],
  },
];

export function ExperienceSection() {
  const timelineRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ["start 75%", "end 65%"],
  });
  const railScaleY = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <section
      id="experience"
      className="relative border-b border-zinc-300/80 bg-[#d4d4d9] py-20 md:py-28"
    >
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-400/50 pb-6">
            <div>
              <div className="flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-widest text-zinc-600">
                <span className="h-1.5 w-1.5 rounded-full bg-[#292929]" />
                <span>Timeline</span>
              </div>
              <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-[#292929] sm:text-4xl">
                Experience
              </h2>
            </div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-600">
              Internship &amp; Capstone Track Record
            </p>
          </div>
        </FadeIn>

        <div ref={timelineRef} className="relative mt-12">
          {/* Base vertical timeline rail */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-[7px] hidden w-px bg-zinc-400/50 lg:block"
          />
          {/* Live scroll-filling dark monochrome progress rail */}
          <motion.div
            aria-hidden="true"
            style={{ scaleY: railScaleY }}
            className="absolute top-2 bottom-2 left-[6.5px] hidden w-[2px] origin-top bg-[#292929] lg:block"
          />

          <div className="space-y-16 lg:space-y-24">
            {TIMELINE.map((item) => (
              <div
                key={item.id}
                className="relative grid gap-6 lg:grid-cols-12 lg:gap-10"
              >
                {/* Left Sticky Organization Column */}
                <div className="lg:col-span-5 lg:pl-12">
                  <div className="relative lg:sticky lg:top-28">
                    {/* Timeline Node placed cleanly on the vertical rail */}
                    <span
                      aria-hidden="true"
                      className="absolute top-1 -left-[47px] hidden h-3.5 w-3.5 rounded-full border-2 border-[#d4d4d9] bg-[#292929] ring-4 ring-zinc-300/80 lg:block"
                    />

                    {/* Subtle editorial year watermark */}
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -top-7 right-0 font-mono text-7xl font-black tracking-tighter text-zinc-900/[0.045] select-none"
                    >
                      {item.yearMark}
                    </span>

                    <div className="relative z-10 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs">
                      <span className="font-bold text-[#292929]">
                        {item.period}
                      </span>
                      <span className="text-zinc-500">&bull;</span>
                      <span className="uppercase tracking-wider text-zinc-600">
                        {item.category}
                      </span>
                    </div>

                    <h3 className="relative z-10 mt-3 text-2xl font-extrabold tracking-tight text-[#292929] sm:text-3xl">
                      {item.org}
                    </h3>
                    <p className="relative z-10 mt-1.5 text-sm font-semibold text-zinc-700">
                      {item.role}
                    </p>
                    <p className="relative z-10 mt-3 max-w-sm text-sm leading-relaxed text-zinc-600">
                      {item.summary}
                    </p>
                  </div>
                </div>

                {/* Right Scrollable Outcome & Preview Column */}
                <div className="lg:col-span-7">
                  <FadeIn>
                    <div className="relative rounded-3xl border border-zinc-300/90 bg-[#ebebef] p-6 shadow-xs sm:p-8">
                      {/* Subtle architectural corner registration marks */}
                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute top-3.5 right-4 font-mono text-[11px] text-zinc-400 select-none"
                      >
                        +
                      </span>

                      <ul className="space-y-3 text-sm leading-relaxed text-zinc-700">
                        {item.points.map((pt) => (
                          <li key={pt} className="flex gap-3">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#292929]" />
                            <span>{pt}</span>
                          </li>
                        ))}
                      </ul>

                      <div className="mt-6 flex flex-wrap gap-x-3 gap-y-1.5 border-t border-zinc-300/80 pt-4 font-mono text-[11px] font-medium text-zinc-600">
                        {item.skills.map((skill, idx) => (
                          <span
                            key={skill}
                            className="inline-flex items-center gap-3"
                          >
                            <span>{skill}</span>
                            {idx < item.skills.length - 1 ? (
                              <span className="text-zinc-400">/</span>
                            ) : null}
                          </span>
                        ))}
                      </div>

                      {/* Visual Preview Gallery */}
                      <div
                        className={`mt-6 grid gap-4 ${
                          item.previews.length > 1
                            ? "sm:grid-cols-2"
                            : "grid-cols-1"
                        }`}
                      >
                        {item.previews.map((preview) => (
                          <Link
                            key={preview.href}
                            href={preview.href}
                            className="group block overflow-hidden rounded-2xl border border-zinc-300/90 bg-[#f4f4f6] transition-all hover:border-zinc-500 hover:shadow-md"
                          >
                            <div className="relative aspect-[16/10] w-full overflow-hidden bg-zinc-200">
                              <Image
                                src={preview.src}
                                alt={preview.alt}
                                fill
                                sizes="(max-width: 768px) 100vw, 50vw"
                                className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                              />
                            </div>
                            <div className="flex items-center justify-between gap-2 border-t border-zinc-200 px-4 py-2.5">
                              <span className="truncate font-mono text-[11px] font-semibold text-zinc-700">
                                {preview.caption}
                              </span>
                              <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#292929]" />
                            </div>
                          </Link>
                        ))}
                      </div>
                    </div>
                  </FadeIn>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
