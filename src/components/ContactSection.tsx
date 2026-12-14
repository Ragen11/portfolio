"use client";

import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
} from "lucide-react";
import { useState } from "react";
import { FadeIn } from "./MotionPrimitives";

interface InquiryTopic {
  id: string;
  label: string;
  note: string;
  subject: string;
  body: string;
}

const INQUIRY_TOPICS: InquiryTopic[] = [
  {
    id: "data-ai",
    label: "Data & AI",
    note: "Data Engineering, ETL/ELT pipelines, SQL warehousing, or applied ML/NLP roles.",
    subject: "Opportunity — Data & AI Role",
    body: "Hi Fadhil,%0D%0A%0D%0AI came across your portfolio and would love to discuss a Data / AI opportunity with you.",
  },
  {
    id: "frontend",
    label: "Frontend & Web",
    note: "React, TypeScript, Next.js dashboards, Realtime web apps, and API integrations.",
    subject: "Opportunity — Frontend / Web Developer",
    body: "Hi Fadhil,%0D%0A%0D%0AI reviewed your web projects and would love to connect regarding a Frontend / Web Engineering role.",
  },
  {
    id: "uiux",
    label: "UI/UX Design",
    note: "Product design, UX research, Figma design systems, prototyping, and usability testing.",
    subject: "Opportunity — UI/UX Designer",
    body: "Hi Fadhil,%0D%0A%0D%0AI saw your UI/UX case studies and would love to chat about a Product / UI/UX Design opportunity.",
  },
  {
    id: "general",
    label: "General Chat",
    note: "Graduate programs, project collaborations, or just saying hello.",
    subject: "Hello Fadhil — Let's Connect",
    body: "Hi Fadhil,%0D%0A%0D%0AI'd love to connect and chat further about your work.",
  },
];

const CHANNELS = [
  {
    index: "01",
    label: "Email",
    value: "fadhilizzati11@gmail.com",
    hint: "Direct inbox",
    href: "mailto:fadhilizzati11@gmail.com",
    icon: Mail,
  },
  {
    index: "02",
    label: "LinkedIn",
    value: "linkedin.com/in/fadhilahmad",
    hint: "Professional profile",
    href: "https://www.linkedin.com/in/fadhilahmad",
    icon: Linkedin,
  },
  {
    index: "03",
    label: "GitHub",
    value: "github.com/Ragen11",
    hint: "Repositories & code",
    href: "https://github.com/Ragen11",
    icon: Github,
  },
  {
    index: "04",
    label: "WhatsApp",
    value: "(+62) 857 1958 0393",
    hint: "Fast response",
    href: "https://wa.me/6285719580393",
    icon: Phone,
  },
];

export function ContactSection() {
  const [selectedTopic, setSelectedTopic] = useState<InquiryTopic>(
    INQUIRY_TOPICS[0]
  );
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("fadhilizzati11@gmail.com");
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Ignore if clipboard API is unavailable
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const mailtoHref = `mailto:fadhilizzati11@gmail.com?subject=${encodeURIComponent(
    selectedTopic.subject
  )}&body=${selectedTopic.body}`;

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-[#292929] py-20 text-white md:py-28"
    >
      {/* Subtle monochrome architectural grid matching Hero */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
          backgroundSize: "36px 36px",
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <FadeIn>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
            {/* Left Column (6 cols): Editorial Headline + Interactive Topic Mail Composer */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div>
                <div className="flex items-center gap-2.5 font-mono text-xs font-semibold uppercase tracking-[0.2em] text-zinc-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span>Open to Opportunities &bull; Bandung, ID</span>
                </div>

                <h2 className="mt-4 text-4xl font-extrabold tracking-[-0.035em] text-white sm:text-5xl sm:leading-[1.06]">
                  Ready to build{" "}
                  <span className="text-zinc-400">something meaningful.</span>
                </h2>

                <p className="mt-4 max-w-lg text-sm leading-relaxed text-zinc-300 sm:text-base">
                  Available for full-time roles, graduate programs, and
                  internships. Pick a topic below to start a tailored email or
                  reach out through any direct channel on the right.
                </p>

                {/* Interactive Role / Inquiry Topic Switcher */}
                <div className="mt-8">
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                    What would you like to discuss?
                  </p>

                  <div className="mt-3 flex flex-wrap gap-2">
                    {INQUIRY_TOPICS.map((topic) => {
                      const isSelected = selectedTopic.id === topic.id;
                      return (
                        <motion.button
                          key={topic.id}
                          type="button"
                          whileTap={{ scale: 0.97 }}
                          onClick={() => setSelectedTopic(topic)}
                          className={`rounded-lg px-3.5 py-2 font-mono text-xs font-semibold transition-colors ${
                            isSelected
                              ? "bg-white text-[#292929]"
                              : "bg-[#353538] text-zinc-300 hover:bg-[#434347] hover:text-white"
                          }`}
                        >
                          {topic.label}
                        </motion.button>
                      );
                    })}
                  </div>

                  {/* Dynamic Context Note */}
                  <div className="mt-4 min-h-[2.75rem] border-l-2 border-zinc-600 pl-3.5">
                    <AnimatePresence mode="wait">
                      <motion.p
                        key={selectedTopic.id}
                        initial={{ opacity: 0, y: 4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18 }}
                        className="text-xs leading-relaxed text-zinc-300 sm:text-sm"
                      >
                        {selectedTopic.note}
                      </motion.p>
                    </AnimatePresence>
                  </div>
                </div>
              </div>

              {/* Action Row: Pre-filled Email + 1-Click Copy */}
              <div className="mt-8 flex flex-wrap items-center gap-3">
                <a
                  href={mailtoHref}
                  className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-semibold text-[#292929] transition-all hover:bg-zinc-200"
                >
                  <Mail className="h-4 w-4" />
                  Email about {selectedTopic.label}
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-600 px-5 py-3 font-mono text-xs font-semibold text-zinc-200 transition-colors hover:border-white hover:bg-white/10 hover:text-white"
                >
                  {copied ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-400" />
                      Copied!
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      Copy Email
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Right Column (6 cols): High-Contrast Architectural Channel Directory */}
            <div className="flex flex-col justify-between lg:col-span-6">
              <div className="border-t border-zinc-700/80">
                {CHANNELS.map((channel) => {
                  const Icon = channel.icon;
                  const isExternal = channel.href.startsWith("http");
                  return (
                    <a
                      key={channel.label}
                      href={channel.href}
                      target={isExternal ? "_blank" : undefined}
                      rel={isExternal ? "noopener noreferrer" : undefined}
                      className="group flex items-center justify-between gap-4 border-b border-zinc-700/80 px-3 py-5 transition-all duration-200 hover:bg-white hover:px-5 hover:text-[#292929]"
                    >
                      <div className="flex min-w-0 items-center gap-4">
                        <span className="font-mono text-xs font-bold text-zinc-500 transition-colors group-hover:text-zinc-500">
                          {channel.index}
                        </span>
                        <Icon className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-[#292929]" />
                        <div className="min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-sm font-bold tracking-tight text-white transition-colors group-hover:text-[#292929] sm:text-base">
                              {channel.label}
                            </span>
                            <span className="hidden font-mono text-[11px] text-zinc-500 sm:inline">
                              &bull; {channel.hint}
                            </span>
                          </div>
                          <p className="truncate font-mono text-xs text-zinc-400 transition-colors group-hover:text-zinc-700">
                            {channel.value}
                          </p>
                        </div>
                      </div>

                      <ArrowUpRight className="h-5 w-5 shrink-0 text-zinc-500 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#292929]" />
                    </a>
                  );
                })}
              </div>

              <div className="mt-6 flex items-center justify-between text-xs text-zinc-400">
                <span className="font-mono">
                  Usually responds within 24 hours.
                </span>
                <button
                  type="button"
                  onClick={scrollToTop}
                  className="group inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-zinc-300 transition-colors hover:text-white"
                >
                  Back to top
                  <ArrowUp className="h-3.5 w-3.5 transition-transform group-hover:-translate-y-0.5" />
                </button>
              </div>
            </div>
          </div>
        </FadeIn>
      </div>
    </section>
  );
}
