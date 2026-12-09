"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";
import SpotlightCard from "./SpotlightCard";
import { GeminiSparkle } from "./GeminiBankLogo";

type CategoryId = "ai" | "frontend" | "backend" | "platform";

interface TechItem {
  name: string;
  glyph: string;
  /** show the Gemini sparkle icon instead of the text glyph */
  sparkle?: boolean;
  version?: string;
  category: CategoryId;
  description: string;
  tag: string;
  href: string;
}

const CATEGORIES: { id: "all" | CategoryId; label: string }[] = [
  { id: "all", label: "All" },
  { id: "ai", label: "AI & Agents" },
  { id: "frontend", label: "Frontend" },
  { id: "backend", label: "Backend & Data" },
  { id: "platform", label: "Platform & Ops" },
];

// Accent per category: [tile gradient, spotlight glow]
const ACCENTS: Record<CategoryId, { tile: string; glow: string; text: string }> = {
  ai: {
    tile: "from-[#4285f4] to-[#9b72cb]",
    glow: "rgba(155,114,203,0.22)",
    text: "text-brand-accent",
  },
  frontend: {
    tile: "from-[#1ea7fd] to-[#4285f4]",
    glow: "rgba(66,133,244,0.22)",
    text: "text-brand-primary",
  },
  backend: {
    tile: "from-[#10b981] to-[#1ea7fd]",
    glow: "rgba(16,185,129,0.20)",
    text: "text-emerald-500",
  },
  platform: {
    tile: "from-[#f59e0b] to-[#d96570]",
    glow: "rgba(217,101,112,0.20)",
    text: "text-[#d96570]",
  },
};

// Everything below is taken from package.json, the Dockerfile, netlify.toml and the source tree.
const TECH_STACK: TechItem[] = [
  // ---- AI & Agents ----
  {
    name: "Gemini API",
    glyph: "G",
    sparkle: true,
    version: "@google/genai 3",
    category: "ai",
    description: "One unified client for chat, structured routing output and function calling.",
    tag: "lib/geminiClient.ts",
    href: "https://ai.google.dev/gemini-api/docs",
  },
  {
    name: "Gemini 2.5 Flash & Pro",
    glyph: "2.5",
    category: "ai",
    description: "Flash is the fast default; Pro handles long, multi-page loan applications.",
    tag: "Model picker",
    href: "https://ai.google.dev/gemini-api/docs/models",
  },
  {
    name: "Gemini Live API",
    glyph: "Lv",
    category: "ai",
    description: "Real-time voice banking in the browser using short-lived ephemeral tokens.",
    tag: "/api/live-token",
    href: "https://ai.google.dev/gemini-api/docs/live",
  },
  {
    name: "Gemma 3 27B",
    glyph: "Gm",
    category: "ai",
    description: "Google's open model, selectable in the model picker next to the Gemini family.",
    tag: "Open model",
    href: "https://ai.google.dev/gemma",
  },
  {
    name: "ADK-pattern Agents",
    glyph: "3×",
    category: "ai",
    description: "A TypeScript coordinator routes each prompt to Form Filler, Rate Analyst or Loan Advisor.",
    tag: "lib/agents",
    href: "https://google.github.io/adk-docs/",
  },
  {
    name: "Vertex AI",
    glyph: "Vx",
    category: "ai",
    description: "Optional enterprise mode — flip one env flag to run the same agents on Google Cloud.",
    tag: "Optional mode",
    href: "https://cloud.google.com/vertex-ai",
  },

  // ---- Frontend ----
  {
    name: "Next.js",
    glyph: "N",
    version: "16.2",
    category: "frontend",
    description: "App Router pages and API route handlers together in a single codebase.",
    tag: "App Router",
    href: "https://nextjs.org/",
  },
  {
    name: "React",
    glyph: "Re",
    version: "19.2",
    category: "frontend",
    description: "The chat studio, live voice panel, dashboard and admin console.",
    tag: "UI library",
    href: "https://react.dev/",
  },
  {
    name: "TypeScript",
    glyph: "TS",
    version: "5",
    category: "frontend",
    description: "End-to-end types from agent traces and model configs to the UI.",
    tag: "Strict typing",
    href: "https://www.typescriptlang.org/",
  },
  {
    name: "Tailwind CSS",
    glyph: "Tw",
    version: "4",
    category: "frontend",
    description: "Material 3-inspired design tokens with light and dark themes.",
    tag: "next-themes",
    href: "https://tailwindcss.com/",
  },
  {
    name: "Framer Motion",
    glyph: "Fm",
    version: "12",
    category: "frontend",
    description: "Scroll reveals, shared-layout transitions and spring physics.",
    tag: "Animation",
    href: "https://motion.dev/",
  },
  {
    name: "Lenis",
    glyph: "Ls",
    version: "1.3",
    category: "frontend",
    description: "Inertia-style smooth scrolling on the landing page.",
    tag: "Smooth scroll",
    href: "https://lenis.darkroom.engineering/",
  },

  // ---- Backend & Data ----
  {
    name: "Google Identity",
    glyph: "Id",
    category: "backend",
    description: "The official \"Sign in with Google\" button; ID tokens are verified server-side before login.",
    tag: "google-auth-library",
    href: "https://developers.google.com/identity/gsi/web",
  },
  {
    name: "NextAuth.js",
    glyph: "Au",
    version: "4",
    category: "backend",
    description: "Stateless JWT sessions, with suspended-user and admin-role checks on the server.",
    tag: "JWT sessions",
    href: "https://next-auth.js.org/",
  },
  {
    name: "Prisma",
    glyph: "Pr",
    version: "6",
    category: "backend",
    description: "Type-safe ORM for users, applications, payments and admin logs.",
    tag: "ORM",
    href: "https://www.prisma.io/",
  },
  {
    name: "PostgreSQL",
    glyph: "Pg",
    category: "backend",
    description: "Relational store connected through node-postgres and the Prisma pg adapter.",
    tag: "pg + adapter-pg",
    href: "https://www.postgresql.org/",
  },
  {
    name: "pdf-lib & unpdf",
    glyph: "PDF",
    category: "backend",
    description: "Reads AcroForm fields from bank PDFs and writes the answers back in.",
    tag: "Form filling",
    href: "https://pdf-lib.js.org/",
  },

  // ---- Platform & Ops ----
  {
    name: "Sentry",
    glyph: "Sy",
    version: "10",
    category: "platform",
    description: "Error and performance monitoring, tunnelled through our own domain.",
    tag: "/monitoring",
    href: "https://sentry.io/",
  },
  {
    name: "Netlify",
    glyph: "Nl",
    category: "platform",
    description: "Git-based builds and hosting, configured in netlify.toml.",
    tag: "netlify.toml",
    href: "https://www.netlify.com/",
  },
  {
    name: "Node.js",
    glyph: "Js",
    version: "22",
    category: "platform",
    description: "The runtime for every API route, pinned in the Docker image (node:22-alpine).",
    tag: "LTS runtime",
    href: "https://nodejs.org/",
  },
  {
    name: "Docker + Cloud Run",
    glyph: "Dk",
    category: "platform",
    description: "A multi-stage Node 22 Alpine image ready to deploy on Google Cloud Run.",
    tag: "Dockerfile",
    href: "https://cloud.google.com/run",
  },
];

const PIPELINE = [
  { label: "Next.js UI", sub: "React 19 · Tailwind" },
  { label: "Route Handler", sub: "/api/chat · NextAuth" },
  { label: "ADK Coordinator", sub: "Intent routing" },
  { label: "Gemini + Tools", sub: "Function calling" },
  { label: "Prisma · Postgres", sub: "Usage & applications" },
];

/** "4" → "v4"; labels that already read as text (e.g. "@google/genai 3") stay as they are. */
const formatVersion = (v: string) => (/^\d/.test(v) ? `v${v}` : v);

function Glyph({ item, large = false }: { item: TechItem; large?: boolean }) {
  const accent = ACCENTS[item.category];
  const size = large ? "w-12 h-12 rounded-2xl text-sm" : "w-6 h-6 rounded-lg text-[10px]";
  return (
    <span
      className={`shrink-0 inline-flex items-center justify-center bg-gradient-to-br ${accent.tile} text-white font-mono font-extrabold shadow-sm ${size}`}
    >
      {item.sparkle ? (
        <GeminiSparkle className={large ? "w-6 h-6 brightness-[3]" : "w-3.5 h-3.5 brightness-[3]"} />
      ) : (
        item.glyph
      )}
    </span>
  );
}

function MarqueeRow({ items, reverse = false }: { items: TechItem[]; reverse?: boolean }) {
  // The list is doubled so the loop is seamless (the track moves exactly -50%).
  const doubled = [...items, ...items];
  return (
    <div className="marquee-mask overflow-hidden py-1.5">
      <div className={`marquee-track gap-3 ${reverse ? "reverse" : ""}`}>
        {doubled.map((item, i) => (
          <span
            key={`${item.name}-${i}`}
            aria-hidden={i >= items.length}
            className="mr-3 inline-flex items-center gap-2.5 rounded-full bg-surface-container border border-outline pl-2 pr-4 py-1.5 text-sm font-semibold text-foreground whitespace-nowrap shadow-sm"
          >
            <Glyph item={item} />
            {item.name}
            {item.version && (
              <span className="text-[11px] font-mono font-medium text-brand-muted">{formatVersion(item.version)}</span>
            )}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function TechStackGrid() {
  const [active, setActive] = useState<"all" | CategoryId>("all");
  const visible = active === "all" ? TECH_STACK : TECH_STACK.filter((t) => t.category === active);

  const rowOne = TECH_STACK.filter((_, i) => i % 2 === 0);
  const rowTwo = TECH_STACK.filter((_, i) => i % 2 === 1);

  return (
    <section id="stack" className="w-full max-w-[1160px] mx-auto px-4 sm:px-6 mt-24 md:mt-32 mb-20">
      <Reveal className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-brand-primary mb-2 flex items-center gap-2">
            <span className="soft-pulse inline-block w-1.5 h-1.5 rounded-full bg-brand-primary" aria-hidden="true" />
            Our Tech Stack
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            Built with <span className="gemini-gradient-text animate-gradient">modern tools</span>
          </h2>
        </div>
        <p className="text-sm text-brand-muted max-w-md">
          Every technology below ships in the Doctor Bank AI codebase — from the Gemini agents and
          live voice to the database, monitoring and deployment pipeline.
        </p>
      </Reveal>

      {/* Endless scrolling strip */}
      <Reveal delay={0.05} className="mb-10 -mx-4 sm:mx-0">
        <MarqueeRow items={rowOne} />
        <MarqueeRow items={rowTwo} reverse />
      </Reveal>

      {/* Category filter */}
      <Reveal delay={0.08} className="mb-6">
        <div
          role="tablist"
          aria-label="Filter the tech stack by category"
          className="inline-flex flex-wrap gap-1 rounded-3xl sm:rounded-full bg-surface-container border border-outline p-1 shadow-sm"
        >
          {CATEGORIES.map((cat) => {
            const selected = active === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(cat.id)}
                className={`relative rounded-full px-4 py-2 text-xs sm:text-sm font-semibold touch-target ${
                  selected ? "text-white" : "text-brand-muted hover:text-foreground"
                }`}
              >
                {selected && (
                  <motion.span
                    layoutId="stackFilterPill"
                    transition={{ type: "spring", stiffness: 420, damping: 34 }}
                    className="absolute inset-0 rounded-full gemini-gradient-bg gemini-pill-glow"
                  />
                )}
                <span className="relative">{cat.label}</span>
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Tech cards */}
      <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <AnimatePresence mode="popLayout">
          {visible.map((item, index) => {
            const accent = ACCENTS[item.category];
            return (
              <motion.div
                key={item.name}
                layout
                initial={{ opacity: 0, y: 28, scale: 0.94 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                viewport={{ once: true, margin: "0px 0px -60px 0px" }}
                transition={{
                  duration: 0.5,
                  ease: [0.22, 1, 0.36, 1],
                  delay: (index % 3) * 0.07,
                  layout: { type: "spring", stiffness: 300, damping: 30 },
                }}
              >
                <SpotlightCard
                  href={item.href}
                  glow={accent.glow}
                  className="block h-full rounded-2xl bg-surface-container border border-outline hover:border-brand-primary/60 p-5 sm:p-6 shadow-sm hover:shadow-lg hover:shadow-black/5 transition-[border-color,box-shadow] duration-200"
                >
                  <span className="flex items-start gap-4">
                    <motion.span
                      className="inline-flex"
                      whileHover={{ rotate: [0, -8, 8, 0], scale: 1.08 }}
                      transition={{ duration: 0.5 }}
                    >
                      <Glyph item={item} large />
                    </motion.span>
                    <span className="min-w-0 flex-1">
                      <span className="flex items-center justify-between gap-2">
                        <span className="text-base sm:text-lg font-bold text-foreground group-hover/spot:text-brand-primary transition-colors flex items-center gap-1.5">
                          {item.name}
                          <span
                            aria-hidden="true"
                            className="text-sm opacity-60 transition-transform duration-200 group-hover/spot:translate-x-0.5 group-hover/spot:-translate-y-0.5"
                          >
                            ↗
                          </span>
                        </span>
                        {item.version && (
                          <span className="shrink-0 rounded-full bg-surface-high border border-outline px-2 py-0.5 text-[10px] font-mono font-semibold text-brand-muted">
                            {formatVersion(item.version)}
                          </span>
                        )}
                      </span>
                      <span className="mt-1.5 block text-sm text-brand-muted leading-relaxed">
                        {item.description}
                      </span>
                      <span
                        className={`mt-3 inline-block text-[11px] font-mono font-semibold ${accent.text}`}
                      >
                        {item.tag}
                      </span>
                    </span>
                  </span>
                </SpotlightCard>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </motion.div>

      {/* How the pieces connect */}
      <Reveal delay={0.05} className="mt-14">
        <div className="m3-card p-6 sm:p-8 overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-2 mb-7">
            <p className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-brand-muted">
              How a request flows
            </p>
            <span className="inline-flex items-center gap-2 text-[11px] font-mono text-brand-muted">
              <span className="soft-pulse inline-block w-2 h-2 rounded-full bg-emerald-500" aria-hidden="true" />
              live pipeline
            </span>
          </div>

          <div className="relative">
            {/* connecting rail (desktop) with a travelling pulse */}
            <div
              aria-hidden="true"
              className="hidden sm:block absolute left-[10%] right-[10%] top-5 h-px bg-gradient-to-r from-[#4285f4]/40 via-[#9b72cb]/40 to-[#d96570]/40"
            >
              <motion.span
                className="absolute -top-[3px] w-2 h-2 rounded-full gemini-gradient-bg shadow-[0_0_12px_2px_rgba(66,133,244,0.7)]"
                animate={{ left: ["0%", "100%"], opacity: [0, 1, 1, 0] }}
                transition={{ duration: 3.4, repeat: Infinity, ease: "easeInOut", repeatDelay: 0.4 }}
              />
            </div>

            <ol className="relative grid grid-cols-2 sm:grid-cols-5 gap-x-3 gap-y-6">
              {PIPELINE.map((step, i) => (
                <motion.li
                  key={step.label}
                  initial={{ opacity: 0, y: 18 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "0px 0px -40px 0px" }}
                  transition={{ duration: 0.5, delay: 0.1 + i * 0.1, ease: [0.22, 1, 0.36, 1] }}
                  className="flex flex-col items-center text-center"
                >
                  <motion.span
                    whileHover={{ scale: 1.12 }}
                    className="relative z-10 w-10 h-10 rounded-full gemini-gradient-bg text-white text-sm font-extrabold flex items-center justify-center shadow-md ring-4 ring-[var(--surface-container)]"
                  >
                    {i + 1}
                  </motion.span>
                  <span className="mt-3 text-sm font-bold text-foreground">{step.label}</span>
                  <span className="mt-0.5 text-[11px] font-mono text-brand-muted">{step.sub}</span>
                </motion.li>
              ))}
            </ol>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
