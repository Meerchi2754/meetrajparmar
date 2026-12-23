"use client";

import { useEffect, useRef } from "react";

// Pixel snow drifting down behind the hero's text and scene. It stops while
// the hero is off screen, and never runs for visitors who prefer less motion.
const CELL = 3; // flakes move on a 3px grid so they stay chunky
const AREA_PER_FLAKE = 14000;

type Flake = { x: number; y: number; size: number; speed: number; sway: number; phase: number };

const SnowFall = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;

    let flakes: Flake[] = [];
    let width = 0;
    let height = 0;
    let frame = 0;
    let last = 0;

    const resize = () => {
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width;
      canvas.height = height;
      const count = Math.min(110, Math.round((width * height) / AREA_PER_FLAKE));
      flakes = Array.from({ length: count }, () => {
        const size = Math.random() < 0.3 ? CELL * 2 : CELL;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          size,
          speed: (size === CELL ? 26 : 44) + Math.random() * 18,
          sway: 6 + Math.random() * 14,
          phase: Math.random() * Math.PI * 2,
        };
      });
    };

    const render = (now: number) => {
      const seconds = Math.min(0.1, (now - last) / 1000);
      last = now;
      ctx.clearRect(0, 0, width, height);
      ctx.fillStyle = "rgba(255, 255, 255, 0.85)";
      flakes.forEach((flake) => {
        flake.y += flake.speed * seconds;
        if (flake.y > height) {
          flake.y = -flake.size;
          flake.x = Math.random() * width;
        }
        const x = flake.x + Math.sin(now / 1400 + flake.phase) * flake.sway;
        ctx.fillRect(
          Math.round(x / CELL) * CELL,
          Math.round(flake.y / CELL) * CELL,
          flake.size,
          flake.size
        );
      });
      frame = window.requestAnimationFrame(render);
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      window.cancelAnimationFrame(frame);
      if (entry.isIntersecting) {
        last = performance.now();
        frame = window.requestAnimationFrame(render);
      }
    });
    visibility.observe(canvas);

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
    };
  }, []);

  return <canvas ref={canvasRef} className="snow-fall" aria-hidden="true" />;
};

export default SnowFall;
