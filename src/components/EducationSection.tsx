"use client";

import Image from "next/image";
import { FadeIn, StaggerContainer, StaggerItem } from "./MotionPrimitives";

interface EducationItem {
  id: string;
  index: string;
  period: string;
  institution: string;
  program: string;
  credential: string;
  logo: string;
  logoAlt: string;
  highlights: string[];
}

const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: "telkom-university",
    index: "01",
    period: "2022 – 2026",
    institution: "Telkom University",
    program: "Bachelor of Computer Engineering (S1 Teknik Komputer)",
    credential: "GPA 3.63 / 4.00",
    logo: "/images/logo-telkom-university.png",
    logoAlt: "Telkom University Logo",
    highlights: [
      "Built end-to-end big data ETL (Python) and ELT (PostgreSQL Star Schema) pipelines visualized in Power BI.",
      "Completed Clactify IoT/AI Classroom Activity Monitoring capstone — passed Study Program UAT (June 17, 2026).",
      "Strong foundation across data engineering, machine learning, and modern web software engineering.",
    ],
  },
  {
    id: "hacktiv8",
    index: "02",
    period: "July – September 2024",
    institution: "Hacktiv8",
    program: "UI/UX Design Bootcamp",
    credential: "End-to-End Product Design",
    logo: "/images/logo-hacktiv8.png",
    logoAlt: "Hacktiv8 Logo",
    highlights: [
      "Trained in end-to-end UX research, Crazy 8 ideation, user flow, and wireflow architecture in Whimsical.",
      "Built reusable Figma design systems, high-fidelity mockups, interactive prototypes, and usability testing.",
      "Delivered complete product case studies including MyPertamina Improvement and TripEase Hotel Booking.",
    ],
  },
];

export function EducationSection() {
  return (
    <section
      id="education"
      className="relative overflow-hidden border-b border-zinc-300/80 bg-[#dcdce0] py-20 md:py-24"
    >
      {/* Subtle monochrome dot-matrix architectural backdrop */}
      <div
        aria-hidden="true"
        className="bg-dot-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_85%)]"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <FadeIn>
          <div className="flex flex-wrap items-end justify-between gap-4 border-b border-zinc-400/50 pb-6">
            <div>
              <div className="flex items-center gap-2.5 font-mono text-xs font-bold uppercase tracking-widest text-zinc-600">
                <span className="h-1.5 w-1.5 rounded-full bg-[#292929]" />
                <span>Academic &amp; Bootcamp</span>
              </div>
              <h2 className="mt-1.5 text-3xl font-extrabold tracking-tight text-[#292929] sm:text-4xl">
                Education
              </h2>
            </div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-zinc-600">
              2022 — 2026 &bull; Degree &amp; Training
            </p>
          </div>
        </FadeIn>

        <StaggerContainer className="mt-10 grid gap-6 md:grid-cols-2">
          {EDUCATION_ITEMS.map((edu) => (
            <StaggerItem key={edu.id}>
              <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-3xl border border-zinc-300/90 bg-[#ebebef] p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-zinc-400 hover:shadow-md sm:p-8">
                {/* Animated top architectural hairline bar */}
                <span
                  aria-hidden="true"
                  className="absolute top-0 left-0 h-[3px] w-14 bg-[#292929] transition-all duration-500 ease-out group-hover:w-full"
                />

                {/* Oversized faint editorial index watermark */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-4 right-6 font-mono text-6xl font-black tracking-tighter text-zinc-900/[0.045] select-none transition-colors duration-300 group-hover:text-zinc-900/[0.08]"
                >
                  {edu.index}
                </span>

                <div className="relative z-10">
                  <div className="flex items-start gap-4">
                    <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border border-zinc-300/80 bg-white p-2 shadow-xs transition-transform duration-300 group-hover:scale-105">
                      <Image
                        src={edu.logo}
                        alt={edu.logoAlt}
                        width={64}
                        height={64}
                        className="h-full w-full object-contain"
                      />
                    </div>

                    <div className="min-w-0 pr-8">
                      <p className="font-mono text-xs font-bold text-zinc-600">
                        {edu.period}
                      </p>
                      <h3 className="mt-1 text-xl font-extrabold tracking-tight text-[#292929] sm:text-2xl">
                        {edu.institution}
                      </h3>
                      <p className="mt-0.5 text-sm font-semibold text-zinc-700">
                        {edu.program}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 border-t border-zinc-300/80 pt-5">
                    <ul className="space-y-2.5 text-sm leading-relaxed text-zinc-700">
                      {edu.highlights.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#292929]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="relative z-10 mt-6 flex items-center justify-between border-t border-zinc-300/80 pt-4 font-mono text-xs font-semibold text-[#292929]">
                  <span>{edu.credential}</span>
                  <span className="text-zinc-500">{edu.period}</span>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerContainer>
      </div>
    </section>
  );
}
