"use client";

import { motion, useMotionTemplate, useMotionValue } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";

interface SpotlightCardProps {
  children: ReactNode;
  className?: string;
  /** colour of the light that follows the cursor */
  glow?: string;
  /** when set the card renders as an external link */
  href?: string;
  /** how far the card lifts on hover (px) */
  lift?: number;
}

/**
 * Card with a soft light that follows the mouse pointer and a small hover lift.
 * Touch devices simply get the lift/press feedback — no cursor light.
 */
export default function SpotlightCard({
  children,
  className = "",
  glow = "rgba(66,133,244,0.20)",
  href,
  lift = 4,
}: SpotlightCardProps) {
  const x = useMotionValue(-400);
  const y = useMotionValue(-400);
  const background = useMotionTemplate`radial-gradient(340px circle at ${x}px ${y}px, ${glow}, transparent 72%)`;

  const onMove = (e: PointerEvent<HTMLElement>) => {
    if (e.pointerType !== "mouse") return;
    const rect = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - rect.left);
    y.set(e.clientY - rect.top);
  };
  const onLeave = () => {
    x.set(-400);
    y.set(-400);
  };

  const common = {
    onPointerMove: onMove,
    onPointerLeave: onLeave,
    whileHover: { y: -lift },
    whileTap: { scale: 0.985 },
    transition: { type: "spring" as const, stiffness: 320, damping: 24 },
    className: `group/spot relative overflow-hidden ${className}`,
  };

  const content = (
    <>
      <motion.span
        aria-hidden="true"
        style={{ background }}
        className="pointer-events-none absolute inset-0 rounded-[inherit] opacity-0 group-hover/spot:opacity-100 transition-opacity duration-300"
      />
      <span className="relative block h-full">{children}</span>
    </>
  );

  if (href) {
    return (
      <motion.a href={href} target="_blank" rel="noopener noreferrer" {...common}>
        {content}
      </motion.a>
    );
  }
  return <motion.div {...common}>{content}</motion.div>;
}
