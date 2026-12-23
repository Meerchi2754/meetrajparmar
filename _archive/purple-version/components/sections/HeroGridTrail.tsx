"use client";

import { useEffect, useRef } from "react";

// Lights up the hero's grid squares along the cursor's path; each square
// fades back out. The cell size and centring must match the CSS grid in
// app/styles/hero.css (.hero-section::after: 40px squares, 28px on phones, centred).
const FADE_MS = 1000;
const MAX_ALPHA = 0.22;
const LIGHT_GLOW = "255, 255, 255";
const DARK_GLOW = "167, 139, 250";

const cellSize = () =>
  window.matchMedia && window.matchMedia("(max-width: 640px)").matches ? 28 : 40;

const HeroGridTrail = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const hero = canvas && canvas.parentElement;
    if (!canvas || !hero) return undefined;
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return undefined;
    }

    const ctx = canvas.getContext("2d");
    if (!ctx) return undefined;

    const lit = new Map<string, number>(); // "col,row" -> time it was lit
    let width = 0;
    let height = 0;
    let size = cellSize();
    let offsetX = 0;
    let offsetY = 0;
    let frame = 0;
    let last: { x: number; y: number } | null = null; // last pointer position, for filling gaps on fast moves

    const resize = () => {
      const rect = hero.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      width = rect.width;
      height = rect.height;
      size = cellSize();
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      // A centred background tile starts at (W - size) / 2; grid lines repeat
      // every `size` px from there.
      offsetX = ((((width - size) / 2) % size) + size) % size;
      offsetY = ((((height - size) / 2) % size) + size) % size;
      lit.clear();
      ctx.clearRect(0, 0, width, height);
    };

    const render = () => {
      frame = 0;
      const now = performance.now();
      const rgb = document.documentElement.classList.contains("dark-mode")
        ? DARK_GLOW
        : LIGHT_GLOW;
      ctx.clearRect(0, 0, width, height);

      lit.forEach((time, key) => {
        const age = now - time;
        if (age >= FADE_MS) {
          lit.delete(key);
          return;
        }
        const t = 1 - age / FADE_MS;
        const [col, row] = key.split(",").map(Number);
        ctx.fillStyle = `rgba(${rgb}, ${(MAX_ALPHA * t * t).toFixed(3)})`;
        // Inset 1px so the grid line itself stays visible.
        ctx.fillRect(offsetX + col * size + 1, offsetY + row * size + 1, size - 1, size - 1);
      });

      if (lit.size) frame = window.requestAnimationFrame(render);
    };

    const light = (x: number, y: number, now: number) => {
      const col = Math.floor((x - offsetX) / size);
      const row = Math.floor((y - offsetY) / size);
      lit.set(`${col},${row}`, now);
    };

    const onMove = (e: PointerEvent) => {
      const rect = hero.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      const now = performance.now();

      // Fill in the squares between samples so quick swipes leave no gaps.
      if (last) {
        const dx = x - last.x;
        const dy = y - last.y;
        const steps = Math.min(40, Math.ceil(Math.hypot(dx, dy) / (size / 2)));
        for (let i = 1; i < steps; i += 1) {
          light(last.x + (dx * i) / steps, last.y + (dy * i) / steps, now);
        }
      }
      light(x, y, now);
      last = { x, y };

      if (!frame) frame = window.requestAnimationFrame(render);
    };

    const onLeave = () => {
      last = null;
    };

    resize();
    const observer = "ResizeObserver" in window ? new ResizeObserver(resize) : null;
    if (observer) observer.observe(hero);
    else window.addEventListener("resize", resize);

    hero.addEventListener("pointermove", onMove, { passive: true });
    hero.addEventListener("pointerleave", onLeave);
    hero.addEventListener("pointercancel", onLeave);

    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      if (observer) observer.disconnect();
      else window.removeEventListener("resize", resize);
      hero.removeEventListener("pointermove", onMove);
      hero.removeEventListener("pointerleave", onLeave);
      hero.removeEventListener("pointercancel", onLeave);
    };
  }, []);

  return <canvas ref={canvasRef} className="hero-grid-trail" aria-hidden="true" />;
};

export default HeroGridTrail;
