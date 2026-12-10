"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import RotatingText from "./RotatingText";
import Magnetic from "./Magnetic";
import SpotlightCard from "./SpotlightCard";
import { DoctorBankLogo, GeminiSparkle } from "./GeminiBankLogo";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1, delayChildren: 0.08 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 24 },
  show: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const wordContainer: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.07, delayChildren: 0.05 } },
};

const word: Variants = {
  hidden: { y: "115%", opacity: 0, rotate: 4 },
  show: { y: "0%", opacity: 1, rotate: 0, transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] } },
};

/** Splits a phrase into words that slide up one after another. */
function AnimatedWords({ text, className = "" }: { text: string; className?: string }) {
  return (
    <>
      {text.split(" ").map((w, i) => (
        <span key={`${w}-${i}`} className="inline-block overflow-hidden align-bottom pb-[0.14em] -mb-[0.14em]">
          <motion.span variants={word} className={`inline-block ${className}`}>
            {w}
          </motion.span>
          {"\u00A0"}
        </span>
      ))}
    </>
  );
}

const AGENT_CARDS = [
  {
    step: "01 · Form Filler Agent",
    stepColor: "text-brand-primary",
    meta: "PDF Vision",
    glow: "rgba(66,133,244,0.22)",
    body: "Reads blank loan PDFs, interviews in plain language, and fills AcroForm fields safely.",
  },
  {
    step: "02 · Rate Analyst Agent",
    stepColor: "text-brand-accent",
    meta: "Function Calling",
    glow: "rgba(155,114,203,0.24)",
    body: null,
  },
  {
    step: "03 · Loan Advisor Agent",
    stepColor: "text-emerald-500",
    meta: "DTI & EMI",
    glow: "rgba(16,185,129,0.20)",
    body: "Models monthly EMI, debt-to-income ceilings, and bank document checklists in real time.",
  },
];

export default function Hero() {
  // The coordinator "routes" a request to each agent in turn; hovering a card takes over.
  const [cycle, setCycle] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);

  useEffect(() => {
    const id = window.setInterval(() => setCycle((c) => (c + 1) % AGENT_CARDS.length), 2600);
    return () => window.clearInterval(id);
  }, []);

  const current = hovered ?? cycle;

  return (
    <motion.section
      variants={container}
      initial="hidden"
      animate="show"
      className="w-full max-w-[1160px] mx-auto px-4 sm:px-6 flex flex-col items-center text-center relative z-10"
    >
      {/* Doctor Bank AI Emblem + Gemini Badge */}
      <motion.div
        variants={item}
        whileHover={{ scale: 1.04 }}
        className="shine-sweep inline-flex items-center gap-2.5 rounded-full bg-surface-container border border-outline pl-2 pr-4 py-1.5 shadow-sm mb-6"
      >
        <DoctorBankLogo size={28} />
        <motion.span
          animate={{ rotate: [0, 90, 180, 270, 360], scale: [1, 1.25, 1, 1.25, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
          className="inline-flex"
        >
          <GeminiSparkle className="w-4 h-4" />
        </motion.span>
        <span className="text-xs sm:text-sm font-semibold text-foreground">
          Doctor Bank AI · Powered by Google Gemini 2.5 &amp; ADK
        </span>
      </motion.div>

      {/* Main Title */}
      <motion.h1
        variants={wordContainer}
        aria-label="Intelligent Banking, Reimagined with Gemini"
        className="text-4xl sm:text-6xl md:text-7xl font-extrabold tracking-tight text-foreground leading-[1.06] max-w-4xl"
      >
        <span aria-hidden="true">
          <AnimatedWords text="Intelligent Banking," />
          <span className="block sm:inline">
            <AnimatedWords text="Reimagined with Gemini" className="gemini-gradient-text animate-gradient" />
          </span>
        </span>
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        variants={item}
        className="mt-5 text-base sm:text-lg md:text-xl text-brand-muted max-w-2xl leading-relaxed"
      >
        Doctor Bank AI combines Gemini multimodal PDF form filling, ADK specialist agents for Sri
        Lankan bank rates and loan math, and real-time Gemini Live voice conversations.
      </motion.p>

      {/* Rotating Banking Capabilities */}
      <motion.div
        variants={item}
        className="mt-7 flex flex-wrap items-center justify-center gap-2.5 text-base sm:text-xl font-bold text-foreground"
      >
        <span className="text-brand-muted font-semibold">Built for</span>
        <RotatingText
          texts={[
            "PDF Loan Applications",
            "Live Voice Banking",
            "Sri Lankan Bank Rates",
            "EMI & Affordability Math",
            "SME Financing Prep",
          ]}
          mainClassName="px-4 py-1.5 rounded-2xl bg-surface-high border border-outline text-brand-primary shadow-sm"
          staggerFrom="last"
          initial={{ y: "100%" }}
          animate={{ y: 0 }}
          exit={{ y: "-120%" }}
          staggerDuration={0.01}
          splitLevelClassName="overflow-hidden pb-0.5"
          transition={{ type: "spring", damping: 30, stiffness: 600, mass: 0.6 }}
          rotationInterval={1500}
          splitBy="characters"
          auto
          loop
        />
      </motion.div>

      {/* Primary Material 3 CTAs */}
      <motion.div
        variants={item}
        className="mt-9 flex flex-wrap items-center justify-center gap-3.5"
      >
        <Magnetic>
          <Link
            href="/chat"
            className="shine-sweep inline-flex items-center gap-2.5 rounded-full gemini-gradient-bg gemini-pill-glow text-white px-7 py-3.5 text-sm sm:text-base font-bold hover:brightness-110 transition-[filter,box-shadow] hover:shadow-[0_14px_40px_-8px_rgba(26,115,232,0.6)] touch-target group"
          >
            <GeminiSparkle className="w-4 h-4 brightness-200" />
            <span>Launch Banking Studio</span>
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-1">
              →
            </span>
          </Link>
        </Magnetic>

        <Magnetic>
          <Link
            href="/chat?mode=live"
            className="inline-flex items-center gap-2.5 rounded-full bg-surface-container hover:bg-surface-high border border-outline hover:border-emerald-500/50 text-foreground px-6 py-3.5 text-sm sm:text-base font-semibold shadow-sm transition-colors touch-target"
          >
            <span className="relative flex w-2.5 h-2.5" aria-hidden="true">
              <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-70 animate-ping" />
              <span className="relative inline-flex w-2.5 h-2.5 rounded-full bg-emerald-500" />
            </span>
            <span>Gemini Live Voice</span>
          </Link>
        </Magnetic>
      </motion.div>

      {/* Interactive Studio Architecture Preview Card */}
      <motion.div variants={item} className="mt-12 w-full">
        {/* rotating gradient border */}
        <div className="relative rounded-[1.85rem] p-px overflow-hidden shadow-xl shadow-black/5">
          <div
            aria-hidden="true"
            className="spin-slow absolute -inset-[60%] bg-[conic-gradient(from_0deg,transparent_0deg,#4285f4_70deg,#9b72cb_140deg,#d96570_200deg,transparent_270deg)] opacity-60"
          />
          <div className="relative m3-card p-5 sm:p-7 text-left">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-4 border-b border-outline">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5" aria-hidden="true">
                  <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-70 animate-ping" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500" />
                </span>
                <span className="text-xs font-mono font-semibold uppercase tracking-wider text-brand-muted">
                  ADK Coordinator · @google/genai v3
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {["Gemini 2.5 Flash", "Gemini 2.5 Pro", "Gemma 3 27B", "Gemini Live API"].map((pill, i) => (
                  <motion.span
                    key={pill}
                    animate={{ y: [0, -3, 0] }}
                    transition={{ duration: 3.2, repeat: Infinity, ease: "easeInOut", delay: i * 0.35 }}
                    whileHover={{ scale: 1.08 }}
                    className="rounded-full bg-surface-high border border-outline px-2.5 py-1 text-[11px] font-semibold text-foreground"
                  >
                    {pill}
                  </motion.span>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-5">
              {AGENT_CARDS.map((card, i) => {
                const isActive = current === i;
                return (
                  <div
                    key={card.step}
                    onPointerEnter={() => setHovered(i)}
                    onPointerLeave={() => setHovered(null)}
                    className="relative"
                  >
                    <SpotlightCard
                      glow={card.glow}
                      className={`h-full rounded-2xl bg-surface-high/70 border p-4 transition-colors duration-300 ${
                        isActive ? "border-brand-primary/70" : "border-outline"
                      }`}
                    >
                      <span className="flex items-center justify-between mb-2">
                        <span className={`text-xs font-bold uppercase tracking-wider ${card.stepColor}`}>
                          {card.step}
                        </span>
                        <span className="text-[11px] font-mono text-brand-muted">{card.meta}</span>
                      </span>
                      <span className="block text-sm text-foreground font-medium">
                        {card.body ?? (
                          <>
                            Calls{" "}
                            <code className="font-mono text-xs text-brand-primary">compare_bank_rates()</code>{" "}
                            to rank Sri Lankan loan &amp; FD schedules accurately.
                          </>
                        )}
                      </span>

                      {/* routing progress bar */}
                      <span className="mt-4 block h-0.5 w-full rounded-full bg-outline overflow-hidden">
                        {isActive && (
                          <motion.span
                            key={hovered === i ? "hover" : `cycle-${cycle}`}
                            initial={{ scaleX: hovered === i ? 1 : 0 }}
                            animate={{ scaleX: 1 }}
                            transition={{ duration: hovered === i ? 0.3 : 2.6, ease: "linear" }}
                            className="block h-full w-full origin-left gemini-gradient-bg"
                          />
                        )}
                      </span>
                    </SpotlightCard>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </motion.section>
  );
}
