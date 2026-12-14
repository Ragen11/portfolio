"use client";

import type { ReactNode } from "react";

export interface TechItem {
  id: string;
  name: string;
  category: string;
  usage: string;
  icon: ReactNode;
}

export const TECH_ITEMS: TechItem[] = [
  {
    id: "python",
    name: "Python",
    category: "Data & AI",
    usage: "Airbnb ETL pipeline (328K rows) & Telkom PII ML/NLP workflows.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
        <path
          d="M11.9 2C7.8 2 8.1 3.8 8.1 3.8v2h4v.7H6.5S3 6.1 3 10.6s2.8 4.4 2.8 4.4h1.7v-2.1s-.1-2.8 2.8-2.8h4.5s2.6 0 2.6-2.5V4.4S17.8 2 11.9 2Zm-2.1 1.5a.9.9 0 1 1 0 1.8.9.9 0 0 1 0-1.8Z"
          fill="#3776AB"
        />
        <path
          d="M12.1 22c4.1 0 3.8-1.8 3.8-1.8v-2h-4v-.7h5.6s3.5.4 3.5-4.1-2.8-4.4-2.8-4.4h-1.7v2.1s.1 2.8-2.8 2.8H9.2s-2.6 0-2.6 2.5v3.2S6.2 22 12.1 22Zm2.1-1.5a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Z"
          fill="#FFD43B"
        />
      </svg>
    ),
  },
  {
    id: "postgresql",
    name: "PostgreSQL & SQL",
    category: "Data Warehouse",
    usage: "ELT star schema (fact_listing, dim_host, dim_property) on 259K rows.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
        <ellipse cx="12" cy="6" rx="7.5" ry="3" fill="#336791" />
        <path
          d="M4.5 6v5.2c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3V6"
          stroke="#336791"
          strokeWidth="1.8"
        />
        <path
          d="M4.5 11.2V17c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-5.8"
          stroke="#336791"
          strokeWidth="1.8"
        />
        <ellipse cx="12" cy="6" rx="5.2" ry="1.6" fill="#5A8FB8" />
      </svg>
    ),
  },
  {
    id: "indobert",
    name: "IndoBERT (NLP)",
    category: "Deep Learning",
    usage: "Fine-tuned IndoBERT-base-p1 + regex hybrid for 290,230 PII records.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
        <circle cx="12" cy="12" r="9.5" fill="#FFCA28" />
        <circle cx="8.8" cy="10.2" r="1.2" fill="#292929" />
        <circle cx="15.2" cy="10.2" r="1.2" fill="#292929" />
        <path
          d="M8.5 14.3c.9 1.3 2.1 2 3.5 2s2.6-.7 3.5-2"
          stroke="#292929"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
        <circle cx="6.2" cy="13" r="1.2" fill="#F59E0B" />
        <circle cx="17.8" cy="13" r="1.2" fill="#F59E0B" />
      </svg>
    ),
  },
  {
    id: "xgboost",
    name: "XGBoost",
    category: "Machine Learning",
    usage: "Tabular PII classification baseline & used-car price prediction.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#189FDD" />
        <path
          d="M7 16.5 12 7l5 9.5M9 13h6"
          stroke="#FFFFFF"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="12" cy="7" r="1.5" fill="#FFFFFF" />
      </svg>
    ),
  },
  {
    id: "powerbi",
    name: "Power BI",
    category: "BI & Analytics",
    usage: "Interactive Airbnb executive dashboard connected to PostgreSQL.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
        <rect x="4" y="12.5" width="3.8" height="8" rx="1" fill="#F2C811" />
        <rect x="10.1" y="8" width="3.8" height="12.5" rx="1" fill="#E6AD10" />
        <rect x="16.2" y="3.5" width="3.8" height="17" rx="1" fill="#C88A04" />
      </svg>
    ),
  },
  {
    id: "react",
    name: "React",
    category: "Frontend",
    usage: "9 UAT-approved dashboard pages in Clactify & QR Cafe Self-Order.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
        <circle cx="12" cy="12" r="2.1" fill="#61DAFB" />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          stroke="#61DAFB"
          strokeWidth="1.5"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(60 12 12)"
          stroke="#61DAFB"
          strokeWidth="1.5"
        />
        <ellipse
          cx="12"
          cy="12"
          rx="9.5"
          ry="3.8"
          transform="rotate(120 12 12)"
          stroke="#61DAFB"
          strokeWidth="1.5"
        />
      </svg>
    ),
  },
  {
    id: "typescript",
    name: "TypeScript",
    category: "Frontend",
    usage: "Type-safe API contracts, RBAC route guards & UI state management.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="3.5" fill="#3178C6" />
        <path
          d="M6.5 11h5.8v1.6h-2v6.4H8.5v-6.4h-2V11Zm7.3 5.7c.4.4 1.1.7 1.9.7.8 0 1.2-.3 1.2-.8 0-.5-.4-.7-1.4-1-1.4-.4-2.3-1-2.3-2.3 0-1.4 1.1-2.4 2.8-2.4 1 0 1.8.3 2.3.7l-.7 1.4c-.4-.3-1-.5-1.6-.5-.7 0-1.1.3-1.1.7 0 .5.4.7 1.5 1 1.5.4 2.2 1.1 2.2 2.4 0 1.4-1.1 2.5-3 2.5-1.2 0-2.1-.3-2.7-.9l.9-1.5Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    id: "nextjs",
    name: "Next.js",
    category: "Web Framework",
    usage: "Static MDX case studies & production full-stack web apps.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
        <circle cx="12" cy="12" r="9.5" fill="#18181B" />
        <path
          d="M8.5 16V8.2l7.9 9.7"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <path
          d="M15.5 8.2v5.4"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "tailwind",
    name: "Tailwind CSS",
    category: "UI Engineering",
    usage: "Responsive design systems across Clactify, SpeakUp & Portfolio.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
        <path
          d="M12 6c-2.6 0-4.2 1.3-4.9 3.9 1-1.3 2.1-1.8 3.4-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.1 4.5 2.1 2.6 0 4.2-1.3 4.9-3.9-1 1.3-2.1 1.8-3.4 1.5-.8-.2-1.3-.7-1.9-1.3C15.5 7.1 14.4 6 12 6Zm-4.9 6.1c-2.6 0-4.2 1.3-4.9 3.9 1-1.3 2.1-1.8 3.4-1.5.8.2 1.3.7 1.9 1.3 1 1 2.1 2.1 4.5 2.1 2.6 0 4.2-1.3 4.9-3.9-1 1.3-2.1 1.8-3.4 1.5-.8-.2-1.3-.7-1.9-1.3-1-1-2.1-2.1-4.5-2.1Z"
          fill="#06B6D4"
        />
      </svg>
    ),
  },
  {
    id: "supabase",
    name: "Supabase",
    category: "Backend & Realtime",
    usage: "Realtime telemetry & role-based auth replacing polling in Clactify.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
        <path
          d="M13.3 21.1c-.5.6-1.5.3-1.5-.5v-7.4h7.5c1.1 0 1.7 1.3 1 2.2l-7 5.7Z"
          fill="#3ECF8E"
        />
        <path
          d="M10.7 2.9c.5-.6 1.5-.3 1.5.5v7.4H4.7c-1.1 0-1.7-1.3-1-2.2l7-5.7Z"
          fill="#24B47E"
        />
      </svg>
    ),
  },
  {
    id: "fastapi",
    name: "FastAPI",
    category: "Backend API",
    usage: "REST endpoints bridging IoT/AI classroom inference to React UI.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
        <circle cx="12" cy="12" r="9.5" fill="#009688" />
        <path
          d="M12.9 6.2 7.8 13.1h4l-.7 4.7 5.1-6.9h-4l.7-4.7Z"
          fill="#FFFFFF"
        />
      </svg>
    ),
  },
  {
    id: "figma",
    name: "Figma",
    category: "UI/UX Design",
    usage: "Hi-fi design systems & prototypes for Clactify, MyPertamina & TripEase.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
        <path d="M9 3h3v6H9a3 3 0 0 1 0-6Z" fill="#F24E1E" />
        <path d="M12 3h3a3 3 0 0 1 0 6h-3V3Z" fill="#FF7262" />
        <path d="M12 12a3 3 0 1 1 6 0 3 3 0 0 1-6 0Z" fill="#1ABCFE" />
        <path d="M6 12a3 3 0 0 1 3-3h3v6H9a3 3 0 0 1-3-3Z" fill="#A259FF" />
        <path d="M6 18a3 3 0 0 1 3-3h3v3a3 3 0 0 1-6 0Z" fill="#0ACF83" />
      </svg>
    ),
  },
  {
    id: "docker",
    name: "Docker",
    category: "DevOps",
    usage: "Containerized local PostgreSQL & reproducible project environments.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
        <rect x="6" y="10" width="2.5" height="2.2" rx="0.4" fill="#2496ED" />
        <rect x="9.2" y="10" width="2.5" height="2.2" rx="0.4" fill="#2496ED" />
        <rect x="12.4" y="10" width="2.5" height="2.2" rx="0.4" fill="#2496ED" />
        <rect x="9.2" y="7.1" width="2.5" height="2.2" rx="0.4" fill="#2496ED" />
        <rect x="12.4" y="7.1" width="2.5" height="2.2" rx="0.4" fill="#2496ED" />
        <path
          d="M3.5 13.4h14.4c1 0 1.9-.6 2.4-1.4.8.4 1.3 1.2 1.2 2.2-.3 2.8-2.6 5.3-7.8 5.3-5.7 0-10.2-2.4-10.2-6.1Z"
          fill="#2496ED"
        />
      </svg>
    ),
  },
  {
    id: "claude",
    name: "Claude Code",
    category: "AI-Assisted Dev",
    usage: "Spec-driven development partner for Clactify & QR Cafe Self-Order.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
        <rect x="2.5" y="2.5" width="19" height="19" rx="5" fill="#D97757" />
        <path
          d="M12 6.2v11.6M6.2 12h11.6M7.9 7.9l8.2 8.2M16.1 7.9l-8.2 8.2"
          stroke="#FFFFFF"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  {
    id: "antigravity",
    name: "Antigravity",
    category: "Agentic AI IDE",
    usage: "AI-assisted full-stack engineering, portfolio build & agentic workflows.",
    icon: (
      <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none">
        <defs>
          <linearGradient
            id="agGrad"
            x1="4"
            y1="20"
            x2="20"
            y2="4"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#4285F4" />
            <stop offset="48%" stopColor="#8B5CF6" />
            <stop offset="82%" stopColor="#EC4899" />
            <stop offset="100%" stopColor="#F59E0B" />
          </linearGradient>
        </defs>
        <path
          d="M12 3.2c1.1 0 2 .65 2.55 1.8l5.55 11.9c.72 1.54-.38 3.2-2.02 2.84-2.16-.48-4.18-1.94-6.08-1.94s-3.92 1.46-6.08 1.94c-1.64.36-2.74-1.3-2.02-2.84L9.45 5C10 3.85 10.9 3.2 12 3.2Z"
          fill="url(#agGrad)"
        />
        <path
          d="M9.6 14.3c.75-.45 1.55-.72 2.4-.72s1.65.27 2.4.72L12 8.9l-2.4 5.4Z"
          fill="#FFFFFF"
          fillOpacity="0.92"
        />
      </svg>
    ),
  },
];
