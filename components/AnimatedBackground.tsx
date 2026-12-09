"use client";

import { useEffect, useRef } from "react";
import { useTheme } from "next-themes";
import { motion, useScroll, useTransform } from "framer-motion";

interface Node {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
  color: number; // index into the palette
  phase: number; // offset for the soft "breathing" glow
}

// RGB triplets taken from the Gemini brand gradient (blue → violet → coral)
const PALETTE_DARK = ["138,180,248", "184,158,255", "242,139,130", "30,167,253"];
const PALETTE_LIGHT = ["26,115,232", "124,93,250", "217,101,112", "30,167,253"];

const LINK_DISTANCE = 150;
const MOUSE_RADIUS = 190;

/**
 * Full-page animated backdrop for the landing page:
 *  1. drifting, blurred gradient orbs (with scroll parallax)
 *  2. a slowly moving perspective-style grid
 *  3. an interactive "banking network" canvas — nodes drift, link up when close
 *     and react to the cursor.
 * Pure decoration: aria-hidden, never captures pointer events, pauses when the
 * tab is hidden and renders a single still frame for reduced-motion users.
 */
export default function AnimatedBackground() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const { resolvedTheme } = useTheme();
  const isDarkRef = useRef(true);

  const { scrollY } = useScroll();
  const orbOneY = useTransform(scrollY, [0, 1600], [0, -220]);
  const orbTwoY = useTransform(scrollY, [0, 1600], [0, 260]);
  const orbThreeY = useTransform(scrollY, [0, 1600], [0, -120]);

  useEffect(() => {
    isDarkRef.current = resolvedTheme !== "light";
  }, [resolvedTheme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const coarse = window.matchMedia("(pointer: coarse)").matches;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let nodes: Node[] = [];
    let rafId = 0;
    let running = false;
    const mouse = { x: -9999, y: -9999, active: false };

    const seed = () => {
      const density = coarse ? 22000 : 14000;
      const count = Math.max(34, Math.min(coarse ? 56 : 105, Math.round((width * height) / density)));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: 1.1 + Math.random() * 1.9,
        color: Math.floor(Math.random() * 4),
        phase: Math.random() * Math.PI * 2,
      }));
    };

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      seed();
      if (reduceMotion) draw(0);
    };

    const draw = (time: number) => {
      const dark = isDarkRef.current;
      const palette = dark ? PALETTE_DARK : PALETTE_LIGHT;
      const linkAlpha = dark ? 0.34 : 0.26;
      const dotAlpha = dark ? 0.9 : 0.75;

      ctx.clearRect(0, 0, width, height);

      for (const n of nodes) {
        if (!reduceMotion) {
          n.x += n.vx;
          n.y += n.vy;

          // gentle push away from the cursor
          if (mouse.active) {
            const dx = n.x - mouse.x;
            const dy = n.y - mouse.y;
            const dist = Math.hypot(dx, dy);
            if (dist < MOUSE_RADIUS && dist > 0.01) {
              const force = (1 - dist / MOUSE_RADIUS) * 0.9;
              n.x += (dx / dist) * force;
              n.y += (dy / dist) * force;
            }
          }

          // wrap around the edges so the field never empties out
          if (n.x < -20) n.x = width + 20;
          else if (n.x > width + 20) n.x = -20;
          if (n.y < -20) n.y = height + 20;
          else if (n.y > height + 20) n.y = -20;
        }
      }

      // links between nearby nodes
      ctx.lineWidth = 1;
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const dx = a.x - b.x;
          if (dx > LINK_DISTANCE || dx < -LINK_DISTANCE) continue;
          const dy = a.y - b.y;
          const dist = Math.hypot(dx, dy);
          if (dist < LINK_DISTANCE) {
            const alpha = (1 - dist / LINK_DISTANCE) * linkAlpha;
            ctx.strokeStyle = `rgba(${palette[a.color]},${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }

        // nodes close to the cursor connect to it
        if (mouse.active) {
          const dx = a.x - mouse.x;
          const dy = a.y - mouse.y;
          const dist = Math.hypot(dx, dy);
          if (dist < MOUSE_RADIUS) {
            const alpha = (1 - dist / MOUSE_RADIUS) * (linkAlpha + 0.22);
            ctx.strokeStyle = `rgba(${palette[(a.color + 1) % 4]},${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(mouse.x, mouse.y);
            ctx.stroke();
          }
        }
      }

      // the nodes themselves, with a soft breathing glow
      for (const n of nodes) {
        const breathe = 0.65 + 0.35 * Math.sin(time * 0.0018 + n.phase);
        const rgb = palette[n.color];
        const glow = n.r * 5.5;
        const g = ctx.createRadialGradient(n.x, n.y, 0, n.x, n.y, glow);
        g.addColorStop(0, `rgba(${rgb},${0.34 * breathe})`);
        g.addColorStop(1, `rgba(${rgb},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(n.x, n.y, glow, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = `rgba(${rgb},${dotAlpha * breathe})`;
        ctx.beginPath();
        ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const loop = (time: number) => {
      draw(time);
      rafId = requestAnimationFrame(loop);
    };

    const start = () => {
      if (running || reduceMotion) return;
      running = true;
      rafId = requestAnimationFrame(loop);
    };
    const stop = () => {
      running = false;
      cancelAnimationFrame(rafId);
    };

    const onVisibility = () => (document.hidden ? stop() : start());
    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      mouse.x = e.clientX;
      mouse.y = e.clientY;
      mouse.active = true;
    };
    const onPointerLeave = () => {
      mouse.active = false;
    };

    resize();
    start();

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    document.addEventListener("pointerleave", onPointerLeave);
    document.addEventListener("visibilitychange", onVisibility);

    return () => {
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
      document.removeEventListener("pointerleave", onPointerLeave);
      document.removeEventListener("visibilitychange", onVisibility);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none select-none"
    >
      {/* Drifting gradient orbs */}
      <motion.div style={{ y: orbOneY }} className="absolute -top-40 -left-32">
        <motion.div
          animate={{ x: [0, 90, -30, 0], y: [0, 60, 110, 0], scale: [1, 1.12, 0.96, 1] }}
          transition={{ duration: 26, repeat: Infinity, ease: "easeInOut" }}
          className="w-[34rem] h-[34rem] rounded-full blur-3xl bg-[radial-gradient(circle_at_center,rgba(66,133,244,0.30),transparent_68%)] dark:bg-[radial-gradient(circle_at_center,rgba(66,133,244,0.34),transparent_68%)]"
        />
      </motion.div>

      <motion.div style={{ y: orbTwoY }} className="absolute top-1/4 -right-40">
        <motion.div
          animate={{ x: [0, -110, 20, 0], y: [0, 80, -40, 0], scale: [1, 0.94, 1.1, 1] }}
          transition={{ duration: 32, repeat: Infinity, ease: "easeInOut" }}
          className="w-[38rem] h-[38rem] rounded-full blur-3xl bg-[radial-gradient(circle_at_center,rgba(155,114,203,0.28),transparent_68%)] dark:bg-[radial-gradient(circle_at_center,rgba(155,114,203,0.32),transparent_68%)]"
        />
      </motion.div>

      <motion.div style={{ y: orbThreeY }} className="absolute -bottom-52 left-1/4">
        <motion.div
          animate={{ x: [0, 70, -60, 0], y: [0, -50, 30, 0], scale: [1, 1.1, 0.95, 1] }}
          transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
          className="w-[32rem] h-[32rem] rounded-full blur-3xl bg-[radial-gradient(circle_at_center,rgba(217,101,112,0.22),transparent_68%)] dark:bg-[radial-gradient(circle_at_center,rgba(217,101,112,0.24),transparent_68%)]"
        />
      </motion.div>

      {/* Slowly moving grid, faded toward the edges */}
      <div className="absolute inset-0 bg-grid-drift opacity-60 dark:opacity-45" />

      {/* Interactive node network */}
      <canvas ref={canvasRef} className="absolute inset-0" />

      {/* Soft vignette keeps text readable over the busy parts */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_45%,var(--surface)_100%)] opacity-70" />
    </div>
  );
}
