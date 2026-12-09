"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useTransform,
  type Variants,
} from "framer-motion";
import Reveal from "./Reveal";
import Magnetic from "./Magnetic";
import { AGENTS_INFO, type ConcreteAgentId } from "@/lib/agents/types";

const AUTOPLAY_MS = 6500;

const panelVariants: Variants = {
  hidden: { opacity: 0, y: 18, scale: 0.98 },
  show: { opacity: 1, y: 0, scale: 1, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
  exit: { opacity: 0, y: -14, scale: 0.98, transition: { duration: 0.2 } },
};

const chipsContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.15 } },
};

const chip: Variants = {
  hidden: { opacity: 0, y: 10, scale: 0.9 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 380, damping: 22 } },
};

/** Types the text out character by character (no React state — driven by a motion value). */
function Typewriter({ text }: { text: string }) {
  const count = useMotionValue(0);
  const shown = useTransform(count, (v) => text.slice(0, Math.round(v)));

  useEffect(() => {
    const controls = animate(count, text.length, {
      duration: Math.min(2.4, text.length * 0.018),
      ease: "linear",
      delay: 0.35,
    });
    return () => controls.stop();
  }, [count, text]);

  return (
    <span className="relative">
      {/* invisible full text reserves the final height so nothing jumps while typing */}
      <span className="invisible block" aria-hidden="true">
        {text}
      </span>
      <span className="absolute inset-0">
        <motion.span>{shown}</motion.span>
        <span className="soft-pulse ml-0.5 inline-block w-[2px] h-[1em] align-[-0.15em] bg-brand-primary" aria-hidden="true" />
      </span>
      <span className="sr-only">{text}</span>
    </span>
  );
}

const SAMPLE_PROMPTS: Record<ConcreteAgentId, string> = {
  "form-filler":
    '"I uploaded my SME Business Loan PDF. Start a step-by-step interview and skip my NIC/account fields."',
  "rate-analyst":
    '"Compare the lowest housing loan rates and highest 12-month fixed deposit rates across Sri Lankan banks."',
  "loan-advisor":
    '"My monthly income is LKR 280,000 with LKR 35,000 existing debt. How much housing loan can I safely afford?"',
};

export default function AgentsShowcase() {
  const [selected, setSelected] = useState<ConcreteAgentId>("form-filler");
  // Auto-cycling stops as soon as the visitor interacts with the section.
  const [autoplay, setAutoplay] = useState(true);
  const [paused, setPaused] = useState(false);
  const active = AGENTS_INFO.find((a) => a.id === selected) ?? AGENTS_INFO[0];

  const goNext = () => {
    const idx = AGENTS_INFO.findIndex((a) => a.id === selected);
    setSelected(AGENTS_INFO[(idx + 1) % AGENTS_INFO.length].id);
  };
  const choose = (id: ConcreteAgentId) => {
    setAutoplay(false);
    setSelected(id);
  };

  return (
    <section id="agents" className="w-full max-w-[1160px] mx-auto px-4 sm:px-6 mt-24 md:mt-32">
      <Reveal className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-xs font-mono font-bold uppercase tracking-[0.2em] text-brand-primary mb-2">
            Agent Development Kit (ADK) Pattern
          </p>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight text-foreground">
            Multi-Agent Banking Orchestration
          </h2>
        </div>
        <p className="text-sm sm:text-base text-brand-muted max-w-md">
          Every prompt is routed by our ADK Coordinator to a specialized Gemini sub-agent equipped
          with deterministic banking tools and strict PII guardrails.
        </p>
      </Reveal>

      <div
        className="grid grid-cols-1 lg:grid-cols-12 gap-5"
        onPointerEnter={() => setPaused(true)}
        onPointerLeave={() => setPaused(false)}
      >
        {/* Agent Selector Cards */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          {/* Coordinator status chip */}
          <div className="flex items-center gap-2.5 px-1 pb-1">
            <span className="relative flex h-2 w-2" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-brand-primary opacity-70 animate-ping" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-brand-primary" />
            </span>
            <span className="text-[11px] font-mono font-semibold uppercase tracking-wider text-brand-muted">
              Coordinator routing → {active.shortName}
            </span>
          </div>

          {AGENTS_INFO.map((agent) => {
            const isSelected = agent.id === selected;
            return (
              <motion.button
                key={agent.id}
                type="button"
                onClick={() => choose(agent.id)}
                whileHover={{ x: 6 }}
                whileTap={{ scale: 0.98 }}
                transition={{ type: "spring", stiffness: 340, damping: 26 }}
                className={`relative overflow-hidden text-left rounded-3xl p-5 border transition-colors ${
                  isSelected
                    ? "border-brand-primary shadow-md"
                    : "bg-surface-container border-outline hover:bg-surface-high/60"
                }`}
              >
                {isSelected && (
                  <motion.span
                    layoutId="agentSelectorBg"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-0 bg-surface-high"
                    aria-hidden="true"
                  />
                )}
                <span className="relative block">
                  <span className="flex items-center justify-between gap-2">
                    <span className="text-base sm:text-lg font-bold text-foreground">{agent.name}</span>
                    <span
                      className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition-colors ${
                        isSelected
                          ? "bg-brand-primary/15 text-brand-primary"
                          : "bg-surface-variant text-brand-muted"
                      }`}
                    >
                      {agent.shortName}
                    </span>
                  </span>
                  <span className="mt-1 block text-xs sm:text-sm text-brand-muted">{agent.tagline}</span>
                </span>

                {/* autoplay progress */}
                {isSelected && autoplay && !paused && (
                  <motion.span
                    key={`progress-${agent.id}`}
                    aria-hidden="true"
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
                    onAnimationComplete={goNext}
                    className="absolute left-0 bottom-0 h-0.5 w-full origin-left gemini-gradient-bg"
                  />
                )}
              </motion.button>
            );
          })}
        </div>

        {/* Agent Inspector Panel */}
        <div className="lg:col-span-7 relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              variants={panelVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              className="h-full m3-card p-6 sm:p-8 flex flex-col justify-between shadow-lg shadow-black/5"
            >
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                  <span className="inline-flex items-center gap-2 rounded-full bg-surface-high border border-outline px-3 py-1 text-xs font-bold text-brand-primary">
                    <span className="soft-pulse inline-block w-1.5 h-1.5 rounded-full bg-brand-primary" aria-hidden="true" />
                    Active Sub-Agent · {active.name}
                  </span>
                  <span className="text-xs font-mono text-brand-muted">{active.tagline}</span>
                </div>

                <p className="text-base sm:text-lg text-foreground leading-relaxed mb-6">
                  {active.description}
                </p>

                <div className="mb-6">
                  <p className="text-xs font-mono uppercase tracking-wider text-brand-muted mb-2.5">
                    Bound Gemini Tools &amp; Capabilities
                  </p>
                  <motion.div
                    variants={chipsContainer}
                    initial="hidden"
                    animate="show"
                    className="flex flex-wrap gap-2"
                  >
                    {active.tools.map((tool) => (
                      <motion.span
                        key={tool}
                        variants={chip}
                        whileHover={{ y: -3, scale: 1.05 }}
                        className="rounded-xl bg-surface-high border border-outline hover:border-brand-primary/60 px-3 py-1.5 text-xs font-mono font-semibold text-foreground cursor-default"
                      >
                        {tool}()
                      </motion.span>
                    ))}
                  </motion.div>
                </div>

                <div className="rounded-2xl bg-surface-high/70 border border-outline p-4">
                  <p className="text-[11px] font-mono uppercase tracking-wider text-brand-muted mb-1.5">
                    Example Prompt
                  </p>
                  <p className="text-sm font-medium text-foreground italic">
                    <Typewriter text={SAMPLE_PROMPTS[active.id]} />
                  </p>
                </div>
              </div>

              <div className="mt-7 pt-5 border-t border-outline flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-brand-muted">
                  Zero PII retention for NIC, passport &amp; account numbers
                </span>
                <Magnetic>
                  <Link
                    href={`/chat?agent=${active.id}`}
                    className="shine-sweep group inline-flex items-center gap-2 rounded-full gemini-gradient-bg text-white px-5 py-2.5 text-sm font-semibold shadow-sm hover:brightness-110 transition-[filter] touch-target"
                  >
                    <span>Run {active.shortName}</span>
                    <span
                      aria-hidden="true"
                      className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                    >
                      ↗
                    </span>
                  </Link>
                </Magnetic>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
