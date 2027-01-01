"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Sparkles } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { FadeIn, StaggerContainer, StaggerItem } from "./MotionPrimitives";

interface SkillProof {
  name: string;
  domain: string;
  summary: string;
  projects: { title: string; href: string }[];
}

interface CapabilityGroup {
  id: string;
  title: string;
  tag: string;
  subtitle: string;
  items: SkillProof[];
}

const CAPABILITY_GROUPS: CapabilityGroup[] = [
  {
    id: "data-ai",
    title: "Data & AI Engineering",
    tag: "01",
    subtitle: "Pipelines, warehousing, analytics & NLP modeling",
    items: [
      {
        name: "Python",
        domain: "Data & AI Engineering",
        summary:
          "Core language for data cleaning, ETL transformations, ML experimentation, and NLP fine-tuning.",
        projects: [
          {
            title: "Telkom PII Classification",
            href: "/projects/telkom-pii-classification",
          },
          {
            title: "Airbnb Big Data Pipeline",
            href: "/projects/airbnb-big-data-pipeline",
          },
        ],
      },
      {
        name: "SQL",
        domain: "Data & AI Engineering",
        summary:
          "Analytical queries, schema transformations, and ELT warehouse pipelines inside relational databases.",
        projects: [
          {
            title: "Airbnb Big Data Pipeline",
            href: "/projects/airbnb-big-data-pipeline",
          },
        ],
      },
      {
        name: "PostgreSQL (Star Schema)",
        domain: "Data & AI Engineering",
        summary:
          "Designed normalized fact and dimension tables (fact_listing, dim_host, dim_property) for BI reporting.",
        projects: [
          {
            title: "Airbnb Big Data Pipeline",
            href: "/projects/airbnb-big-data-pipeline",
          },
        ],
      },
      {
        name: "ETL / ELT Pipelines",
        domain: "Data & AI Engineering",
        summary:
          "Built and compared Python-first ETL against SQL-first ELT pipelines across 328,230 raw records.",
        projects: [
          {
            title: "Airbnb Big Data Pipeline",
            href: "/projects/airbnb-big-data-pipeline",
          },
        ],
      },
      {
        name: "Pandas & NumPy",
        domain: "Data & AI Engineering",
        summary:
          "Consolidated 13 heterogeneous sources (290,230 records) with deduplication, normalization, and feature encoding.",
        projects: [
          {
            title: "Telkom PII Classification",
            href: "/projects/telkom-pii-classification",
          },
          {
            title: "Used Car Price Prediction",
            href: "/projects/used-car-price-prediction",
          },
        ],
      },
      {
        name: "Power BI",
        domain: "Data & AI Engineering",
        summary:
          "Built interactive analytical dashboards directly on top of the PostgreSQL star schema warehouse.",
        projects: [
          {
            title: "Airbnb Big Data Pipeline",
            href: "/projects/airbnb-big-data-pipeline",
          },
        ],
      },
      {
        name: "XGBoost",
        domain: "Data & AI Engineering",
        summary:
          "Trained gradient-boosted tabular models for both PII baseline benchmarking and car price regression.",
        projects: [
          {
            title: "Telkom PII Classification",
            href: "/projects/telkom-pii-classification",
          },
          {
            title: "Used Car Price Prediction",
            href: "/projects/used-car-price-prediction",
          },
        ],
      },
      {
        name: "Scikit-learn",
        domain: "Data & AI Engineering",
        summary:
          "Structured preprocessing pipelines, model evaluation metrics, and cross-validation comparisons.",
        projects: [
          {
            title: "Used Car Price Prediction",
            href: "/projects/used-car-price-prediction",
          },
        ],
      },
      {
        name: "IndoBERT Fine-Tuning",
        domain: "Data & AI Engineering",
        summary:
          "Fine-tuned IndoBERT-base-p1 for automated Indonesian PII detection, outperforming tabular baselines on unseen inputs.",
        projects: [
          {
            title: "Telkom PII Classification",
            href: "/projects/telkom-pii-classification",
          },
        ],
      },
      {
        name: "Regex Hybrid",
        domain: "Data & AI Engineering",
        summary:
          "Combined deterministic regex rules with IndoBERT predictions to keep structured PII detection accurate and explainable.",
        projects: [
          {
            title: "Telkom PII Classification",
            href: "/projects/telkom-pii-classification",
          },
        ],
      },
      {
        name: "Streamlit",
        domain: "Data & AI Engineering",
        summary:
          "Packaged trained machine learning regression models into an interactive browser inference app.",
        projects: [
          {
            title: "Used Car Price Prediction",
            href: "/projects/used-car-price-prediction",
          },
        ],
      },
    ],
  },
  {
    id: "frontend-web",
    title: "Frontend & Web Development",
    tag: "02",
    subtitle: "Interactive interfaces, realtime streams & production web",
    items: [
      {
        name: "React 19",
        domain: "Frontend & Web Development",
        summary:
          "Built multi-page monitoring dashboards, QR self-order interfaces, and interactive component architectures.",
        projects: [
          {
            title: "SehatHerbal Clinic Platform",
            href: "/projects/sehat-herbal-platform",
          },
          {
            title: "Clactify Dashboard",
            href: "/projects/clactify-dashboard",
          },
          {
            title: "QR Self-Order Cafe App",
            href: "/projects/qr-self-order-cafe",
          },
        ],
      },
      {
        name: "TypeScript",
        domain: "Frontend & Web Development",
        summary:
          "End-to-end type safety across UI components, API payloads, role-based routes, and application state.",
        projects: [
          {
            title: "Clactify Dashboard",
            href: "/projects/clactify-dashboard",
          },
          {
            title: "SpeakUp English AI",
            href: "/projects/speakup-english-ai",
          },
        ],
      },
      {
        name: "Next.js 16",
        domain: "Frontend & Web Development",
        summary:
          "Production App Router websites combining static MDX documentation with responsive Framer Motion UI.",
        projects: [
          {
            title: "SpeakUp English AI",
            href: "/projects/speakup-english-ai",
          },
        ],
      },
      {
        name: "Tailwind CSS",
        domain: "Frontend & Web Development",
        summary:
          "Translated Figma design systems into clean, maintainable, responsive styling across web applications.",
        projects: [
          {
            title: "SehatHerbal Clinic Platform",
            href: "/projects/sehat-herbal-platform",
          },
          {
            title: "Clactify Dashboard",
            href: "/projects/clactify-dashboard",
          },
          {
            title: "QR Self-Order Cafe App",
            href: "/projects/qr-self-order-cafe",
          },
        ],
      },
      {
        name: "Vite",
        domain: "Frontend & Web Development",
        summary:
          "Fast client-side bundling and development workflow for React + TypeScript operational dashboards.",
        projects: [
          {
            title: "Clactify Dashboard",
            href: "/projects/clactify-dashboard",
          },
        ],
      },
      {
        name: "TanStack Query",
        domain: "Frontend & Web Development",
        summary:
          "Server-state caching, loading orchestration, and clean API synchronization for data-heavy views.",
        projects: [
          {
            title: "Clactify Dashboard",
            href: "/projects/clactify-dashboard",
          },
        ],
      },
      {
        name: "Zustand",
        domain: "Frontend & Web Development",
        summary:
          "Lightweight client state management for shopping carts, filters, and authenticated session flows.",
        projects: [
          {
            title: "QR Self-Order Cafe App",
            href: "/projects/qr-self-order-cafe",
          },
        ],
      },
      {
        name: "Supabase (Auth & Realtime)",
        domain: "Frontend & Web Development",
        summary:
          "Built Realtime chat, live order tracking, doctor availability streams, and RBAC auth guards.",
        projects: [
          {
            title: "SehatHerbal Clinic Platform",
            href: "/projects/sehat-herbal-platform",
          },
          {
            title: "Clactify Dashboard",
            href: "/projects/clactify-dashboard",
          },
        ],
      },
      {
        name: "FastAPI Integration",
        domain: "Frontend & Web Development",
        summary:
          "Connected frontend monitoring views and report exports to Python FastAPI AI inference endpoints.",
        projects: [
          {
            title: "Clactify Dashboard",
            href: "/projects/clactify-dashboard",
          },
        ],
      },
      {
        name: "Groq SDK",
        domain: "Frontend & Web Development",
        summary:
          "Integrated low-latency LLM responses for interactive English speaking feedback in SpeakUp.",
        projects: [
          {
            title: "SpeakUp English AI",
            href: "/projects/speakup-english-ai",
          },
        ],
      },
      {
        name: "Docker Compose",
        domain: "Frontend & Web Development",
        summary:
          "Containerized PostgreSQL warehouse and local services for reproducible multi-stage pipelines.",
        projects: [
          {
            title: "Airbnb Big Data Pipeline",
            href: "/projects/airbnb-big-data-pipeline",
          },
        ],
      },
      {
        name: "Vercel",
        domain: "Frontend & Web Development",
        summary:
          "Deployed live production web apps with automated preview and build verification.",
        projects: [
          {
            title: "SpeakUp English AI",
            href: "/projects/speakup-english-ai",
          },
        ],
      },
    ],
  },
  {
    id: "uiux-ai",
    title: "UI/UX & AI-Assisted Workflow",
    tag: "03",
    subtitle: "User research, Figma design systems & spec-driven AI dev",
    items: [
      {
        name: "Figma",
        domain: "UI/UX & AI-Assisted Workflow",
        summary:
          "Designed end-to-end wireframes, reusable components, and high-fidelity prototypes before writing code.",
        projects: [
          {
            title: "Clactify Dashboard",
            href: "/projects/clactify-dashboard",
          },
          {
            title: "MyPertamina Improvement",
            href: "/projects/mypertamina-improvement",
          },
          {
            title: "TripEase Hotel Booking",
            href: "/projects/tripease-hotel-booking",
          },
        ],
      },
      {
        name: "Design Systems",
        domain: "UI/UX & AI-Assisted Workflow",
        summary:
          "Structured typography scales, color tokens, and reusable UI primitives for consistent product screens.",
        projects: [
          {
            title: "TripEase Hotel Booking",
            href: "/projects/tripease-hotel-booking",
          },
        ],
      },
      {
        name: "Whimsical",
        domain: "UI/UX & AI-Assisted Workflow",
        summary:
          "Mapped user journeys, information architecture, and wireflows prior to visual exploration.",
        projects: [
          {
            title: "TripEase Hotel Booking",
            href: "/projects/tripease-hotel-booking",
          },
          {
            title: "MyPertamina Improvement",
            href: "/projects/mypertamina-improvement",
          },
        ],
      },
      {
        name: "User Flow & Wireflow",
        domain: "UI/UX & AI-Assisted Workflow",
        summary:
          "Eliminated friction points in checkout, QR scanning, and operational dashboard workflows.",
        projects: [
          {
            title: "MyPertamina Improvement",
            href: "/projects/mypertamina-improvement",
          },
          {
            title: "QR Self-Order Cafe App",
            href: "/projects/qr-self-order-cafe",
          },
        ],
      },
      {
        name: "Prototyping",
        domain: "UI/UX & AI-Assisted Workflow",
        summary:
          "Built clickable high-fidelity prototypes to validate flows early with stakeholders and test users.",
        projects: [
          {
            title: "TripEase Hotel Booking",
            href: "/projects/tripease-hotel-booking",
          },
        ],
      },
      {
        name: "Usability Testing",
        domain: "UI/UX & AI-Assisted Workflow",
        summary:
          "Validated flows with real users and formal study program UAT to confirm clarity and reliability.",
        projects: [
          {
            title: "Clactify Dashboard",
            href: "/projects/clactify-dashboard",
          },
          {
            title: "MyPertamina Improvement",
            href: "/projects/mypertamina-improvement",
          },
        ],
      },
      {
        name: "Claude / Claude Code",
        domain: "UI/UX & AI-Assisted Workflow",
        summary:
          "Used AI pair-programming to accelerate implementation while retaining full ownership of architecture, review, and tests.",
        projects: [
          {
            title: "QR Self-Order Cafe App",
            href: "/projects/qr-self-order-cafe",
          },
          {
            title: "Clactify Dashboard",
            href: "/projects/clactify-dashboard",
          },
        ],
      },
      {
        name: "Antigravity",
        domain: "UI/UX & AI-Assisted Workflow",
        summary:
          "Used agentic AI workflows to architect, iterate, document, and deploy full-stack Next.js web projects and automation.",
        projects: [
          {
            title: "SehatHerbal Clinic Platform",
            href: "/projects/sehat-herbal-platform",
          },
          {
            title: "Clactify Dashboard",
            href: "/projects/clactify-dashboard",
          },
          {
            title: "QR Self-Order Cafe App",
            href: "/projects/qr-self-order-cafe",
          },
        ],
      },
      {
        name: "Spec-Driven Prompting",
        domain: "UI/UX & AI-Assisted Workflow",
        summary:
          "Converted SRS requirements and Figma specs into staged implementation plans with verifiable visual checks.",
        projects: [
          {
            title: "QR Self-Order Cafe App",
            href: "/projects/qr-self-order-cafe",
          },
        ],
      },
      {
        name: "Git / GitHub",
        domain: "UI/UX & AI-Assisted Workflow",
        summary:
          "Maintained clean repositories, technical README documentation, and structured version control.",
        projects: [
          {
            title: "SehatHerbal Clinic Platform",
            href: "/projects/sehat-herbal-platform",
          },
          {
            title: "Clactify Dashboard",
            href: "/projects/clactify-dashboard",
          },
          {
            title: "QR Self-Order Cafe App",
            href: "/projects/qr-self-order-cafe",
          },
        ],
      },
    ],
  },
];

export function SkillsSection() {
  const [selectedSkill, setSelectedSkill] = useState<SkillProof>(
    CAPABILITY_GROUPS[0].items[0]
  );
  const [activeCardId, setActiveCardId] = useState<string>(
    CAPABILITY_GROUPS[0].id
  );

  const handleSelectSkill = (skill: SkillProof, cardId: string) => {
    setSelectedSkill(skill);
    setActiveCardId(cardId);
  };

  return (
    <section
      id="skills"
      className="border-b border-zinc-300/80 bg-[#d4d4d9] py-20 md:py-24"
    >
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-400/50 pb-6">
            <div>
              <div className="flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-widest text-zinc-600">
                <span className="h-1.5 w-1.5 rounded-full bg-[#292929]" />
                <span>Capabilities</span>
              </div>
              <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-[#292929] sm:text-4xl">
                Technical Skills &amp; Core Stack
              </h2>
            </div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-600">
              Click any skill to inspect project proof
            </p>
          </div>
        </FadeIn>

        <StaggerContainer className="mt-10 grid gap-6 md:grid-cols-3">
          {CAPABILITY_GROUPS.map((group) => {
            const isCardFocused = activeCardId === group.id;
            return (
              <StaggerItem key={group.id}>
                <motion.div
                  whileHover={{ y: -4 }}
                  transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                  className={`bg-lines-pattern flex h-full flex-col justify-between rounded-3xl border p-6 transition-all duration-200 sm:p-7 ${
                    isCardFocused
                      ? "border-[#292929]/50 bg-[#f2f2f5] shadow-md"
                      : "border-zinc-300/90 bg-[#ebebef] shadow-xs hover:border-zinc-400 hover:bg-[#f0f0f3]"
                  }`}
                >
                  <div>
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="text-base font-extrabold tracking-tight text-[#292929]">
                          {group.title}
                        </h3>
                        <p className="mt-1 text-xs text-zinc-600">
                          {group.subtitle}
                        </p>
                      </div>
                      <span className="font-mono text-xs font-bold text-zinc-500">
                        {group.tag}
                      </span>
                    </div>

                    <div className="mt-5 flex flex-wrap gap-2">
                      {group.items.map((skill) => {
                        const isSelected = selectedSkill.name === skill.name;
                        return (
                          <motion.button
                            key={skill.name}
                            type="button"
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.96 }}
                            onClick={() => handleSelectSkill(skill, group.id)}
                            onMouseEnter={() =>
                              handleSelectSkill(skill, group.id)
                            }
                            aria-pressed={isSelected}
                            className={`rounded-lg px-2.5 py-1.5 text-xs font-medium transition-all duration-150 focus:outline-none ${
                              isSelected
                                ? "bg-[#292929] text-white shadow-sm"
                                : "bg-[#dcdce0] text-zinc-800 hover:bg-zinc-300"
                            }`}
                          >
                            {skill.name}
                          </motion.button>
                        );
                      })}
                    </div>
                  </div>

                  <div className="mt-6 flex items-center justify-between border-t border-zinc-300/80 pt-3.5 font-mono text-[11px] text-zinc-500">
                    <span>{group.items.length} skills</span>
                    <span
                      className={
                        isCardFocused
                          ? "font-semibold text-[#292929]"
                          : "text-zinc-500"
                      }
                    >
                      {isCardFocused ? "Inspecting" : "Hover or click"}
                    </span>
                  </div>
                </motion.div>
              </StaggerItem>
            );
          })}
        </StaggerContainer>

        {/* Live Interactive Skill Proof Inspector Bar */}
        <FadeIn delay={0.1}>
          <div className="relative mt-6 overflow-hidden rounded-3xl bg-[#292929] p-6 text-white shadow-lg sm:p-8">
            {/* Subtle matching architectural grid inside the dark inspector */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-[0.06]"
              style={{
                backgroundImage:
                  "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
                backgroundSize: "28px 28px",
              }}
            />
            <span
              aria-hidden="true"
              className="pointer-events-none absolute top-3.5 right-4 font-mono text-[11px] text-zinc-600 select-none"
            >
              +
            </span>

            <AnimatePresence mode="wait">
              <motion.div
                key={selectedSkill.name}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                className="relative z-10 flex flex-col justify-between gap-6 lg:flex-row lg:items-center"
              >
                <div className="max-w-2xl">
                  <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                    <span className="relative flex h-2 w-2">
                      <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white opacity-50" />
                      <span className="relative inline-flex h-2 w-2 rounded-full bg-white" />
                    </span>
                    <Sparkles className="h-3.5 w-3.5 text-zinc-300" />
                    <span>{selectedSkill.domain}</span>
                  </div>
                  <h3 className="mt-2 text-xl font-bold tracking-tight text-white sm:text-2xl">
                    {selectedSkill.name}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-zinc-300">
                    {selectedSkill.summary}
                  </p>
                </div>

                <div className="flex shrink-0 flex-col items-start gap-2.5 lg:items-end">
                  <span className="font-mono text-[10px] font-semibold uppercase tracking-[0.18em] text-zinc-400">
                    Applied In Case Studies
                  </span>
                  <div className="flex flex-wrap gap-2 lg:justify-end">
                    {selectedSkill.projects.map((proj) => (
                      <Link
                        key={proj.href}
                        href={proj.href}
                        className="group inline-flex items-center gap-1.5 rounded-full bg-white px-4 py-2 text-xs font-semibold text-[#292929] transition-all hover:bg-zinc-200"
                      >
                        {proj.title}
                        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    ))}
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
