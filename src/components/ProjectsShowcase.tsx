"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  BookOpen,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  Figma,
  Github,
} from "lucide-react";
import type { ProjectCategory, ProjectMeta } from "@/lib/projects";
import { FadeIn } from "./MotionPrimitives";

const FILTERS: Array<"All" | ProjectCategory> = [
  "All",
  "Data & AI",
  "Frontend",
  "UI/UX",
];

const ITEMS_PER_PAGE = 4;

export function ProjectsShowcase({ projects }: { projects: ProjectMeta[] }) {
  const sectionRef = useRef<HTMLElement>(null);
  const [active, setActive] = useState<"All" | ProjectCategory>("All");
  const [page, setPage] = useState(1);

  const filtered =
    active === "All"
      ? projects
      : projects.filter((p) => p.category === active);

  const totalPages = Math.max(1, Math.ceil(filtered.length / ITEMS_PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const startIndex = (safePage - 1) * ITEMS_PER_PAGE;
  const paginated = filtered.slice(startIndex, startIndex + ITEMS_PER_PAGE);

  const handleFilterChange = (cat: "All" | ProjectCategory) => {
    setActive(cat);
    setPage(1);
  };

  const handlePageChange = (nextPage: number) => {
    const clamped = Math.max(1, Math.min(totalPages, nextPage));
    if (clamped === safePage) return;
    setPage(clamped);
    // Gently scroll back to top of Selected Projects when changing pages
    if (sectionRef.current) {
      const top =
        sectionRef.current.getBoundingClientRect().top + window.scrollY - 76;
      window.scrollTo({ top, behavior: "smooth" });
    }
  };

  const rangeStart = filtered.length === 0 ? 0 : startIndex + 1;
  const rangeEnd = Math.min(startIndex + ITEMS_PER_PAGE, filtered.length);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="border-b border-zinc-300/80 bg-[#dcdce0] py-20"
    >
      <div className="mx-auto max-w-6xl px-6">
        <FadeIn>
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-zinc-500">
                Documented Case Studies
              </p>
              <h2 className="mt-1 text-3xl font-extrabold tracking-tight text-[#292929] sm:text-4xl">
                Selected Projects
              </h2>
              <p className="mt-2 max-w-xl text-sm text-zinc-600">
                Each project includes full technical documentation covering the
                problem statement, architecture, decisions, and measurable
                outcomes.
              </p>
            </div>

            {/* Animated Filter Tabs */}
            <div className="inline-flex flex-wrap gap-1.5 rounded-2xl border border-zinc-200 bg-white p-1.5 shadow-xs sm:rounded-full">
              {FILTERS.map((cat) => {
                const isActive = active === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => handleFilterChange(cat)}
                    className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                      isActive
                        ? "text-white"
                        : "text-zinc-600 hover:text-zinc-900"
                    }`}
                  >
                    {isActive ? (
                      <motion.span
                        layoutId="activeFilterPill"
                        transition={{
                          type: "spring",
                          stiffness: 420,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-full bg-[#292929]"
                      />
                    ) : null}
                    <span className="relative z-10">{cat}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </FadeIn>

        <AnimatePresence mode="wait">
          <motion.div
            key={`${active}-${safePage}`}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            className="mt-10 grid gap-6 md:grid-cols-2"
          >
            {paginated.map((project) => (
              <motion.article
                key={project.slug}
                whileHover={{ y: -4 }}
                transition={{ duration: 0.2 }}
                className="group flex flex-col justify-between overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-xs transition-shadow hover:border-zinc-300 hover:shadow-lg"
              >
                <div>
                  {project.image ? (
                    <Link
                      href={`/projects/${project.slug}`}
                      className="block overflow-hidden border-b border-zinc-100 bg-zinc-50"
                    >
                      <img
                        src={project.image}
                        alt={project.title}
                        className="aspect-[16/9] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                      />
                    </Link>
                  ) : (
                    <Link
                      href={`/projects/${project.slug}`}
                      className="flex h-36 items-end justify-between border-b border-zinc-100 bg-gradient-to-br from-zinc-200/80 via-zinc-100 to-white p-6"
                    >
                      <span className="rounded-full bg-[#383838] px-3 py-1 text-[11px] font-semibold text-white">
                        {project.category}
                      </span>
                      <span className="text-xs font-medium text-zinc-500">
                        {project.period}
                      </span>
                    </Link>
                  )}

                  <div className="p-6">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-md bg-zinc-100 px-2.5 py-1 text-[11px] font-bold uppercase tracking-wide text-zinc-700">
                        {project.category}
                      </span>
                      <span className="inline-flex items-center gap-1 font-mono text-[11px] font-semibold text-zinc-500">
                        <Calendar className="h-3 w-3 text-zinc-400" />
                        {project.period}
                      </span>
                    </div>

                    <Link href={`/projects/${project.slug}`}>
                      <h3 className="mt-3 text-xl font-bold text-[#292929] transition-colors group-hover:text-zinc-600">
                        {project.title}
                      </h3>
                    </Link>
                    <p className="mt-1 text-xs font-medium text-zinc-500">
                      {project.role} &bull; {project.highlight}
                    </p>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600">
                      {project.summary}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.techStack.slice(0, 6).map((tech) => (
                        <span
                          key={tech}
                          className="rounded-md border border-zinc-200 bg-zinc-50 px-2 py-0.5 text-[11px] font-medium text-zinc-700"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="flex items-center justify-between border-t border-zinc-100 bg-zinc-50/70 px-6 py-3.5">
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-1.5 text-xs font-bold text-[#292929] hover:underline"
                  >
                    <BookOpen className="h-3.5 w-3.5" />
                    Read Documentation
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </Link>

                  <div className="flex items-center gap-3">
                    {project.githubUrl ? (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 hover:text-zinc-900"
                      >
                        <Github className="h-3.5 w-3.5" /> Code
                      </a>
                    ) : null}
                    {project.figmaUrl ? (
                      <a
                        href={project.figmaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 hover:text-zinc-900"
                      >
                        <Figma className="h-3.5 w-3.5" /> Figma
                      </a>
                    ) : null}
                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 text-xs font-medium text-zinc-600 hover:text-zinc-900"
                      >
                        <ExternalLink className="h-3.5 w-3.5" /> Live
                      </a>
                    ) : null}
                  </div>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Pagination Controls (4 per page) */}
        <div className="mt-10 flex flex-col items-center justify-between gap-4 border-t border-zinc-300/90 pt-6 sm:flex-row">
          <p className="font-mono text-xs text-zinc-600">
            Showing{" "}
            <span className="font-bold text-[#292929]">
              {rangeStart}&ndash;{rangeEnd}
            </span>{" "}
            of{" "}
            <span className="font-bold text-[#292929]">{filtered.length}</span>{" "}
            projects
          </p>

          {totalPages > 1 ? (
            <nav
              aria-label="Projects pagination"
              className="inline-flex items-center gap-2"
            >
              <button
                type="button"
                onClick={() => handlePageChange(safePage - 1)}
                disabled={safePage === 1}
                className="inline-flex items-center gap-1 rounded-full border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-[#292929] transition-colors hover:border-[#292929] disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
                Prev
              </button>

              <div className="inline-flex items-center gap-1 rounded-full border border-zinc-300 bg-white p-1">
                {Array.from({ length: totalPages }, (_, i) => i + 1).map(
                  (num) => {
                    const isCurrent = num === safePage;
                    return (
                      <button
                        key={num}
                        type="button"
                        onClick={() => handlePageChange(num)}
                        aria-current={isCurrent ? "page" : undefined}
                        className={`relative h-8 w-8 rounded-full font-mono text-xs font-bold transition-colors ${
                          isCurrent
                            ? "text-white"
                            : "text-zinc-600 hover:text-[#292929]"
                        }`}
                      >
                        {isCurrent ? (
                          <motion.span
                            layoutId="activeProjectPage"
                            transition={{
                              type: "spring",
                              stiffness: 420,
                              damping: 32,
                            }}
                            className="absolute inset-0 rounded-full bg-[#292929]"
                          />
                        ) : null}
                        <span className="relative z-10">{num}</span>
                      </button>
                    );
                  }
                )}
              </div>

              <button
                type="button"
                onClick={() => handlePageChange(safePage + 1)}
                disabled={safePage === totalPages}
                className="inline-flex items-center gap-1 rounded-full border border-zinc-300 bg-white px-4 py-2 text-xs font-semibold text-[#292929] transition-colors hover:border-[#292929] disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </nav>
          ) : null}
        </div>
      </div>
    </section>
  );
}
