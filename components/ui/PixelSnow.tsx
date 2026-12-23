"use client";

import { useEffect, useRef } from "react";

// Snow that settles on ledges and can be brushed off with the cursor or a
// finger. It comes loose in clumps, then slowly builds up again.

// A ledge, in canvas pixels: snow piles `up` above row `y` and hangs `down` below it.
// With `clickOnly`, passing over it does nothing: only a click or tap takes snow away.
export type Ledge = {
  x: number;
  y: number;
  w: number;
  up: number;
  down: number;
  clickOnly?: boolean;
};

export type SnowConfig = {
  cols?: number; // canvas width; left out, it is one column per 4 CSS pixels
  rows: number;
  ledges: (cols: number) => Ledge[];
  start: number; // how settled the snow is at first, 0 to 1
  brush: number; // how far around the cursor snow is knocked off
};

type Column = Omit<Ledge, "w"> & { level: number; rate: number };
type Clump = { x: number; y: number; vx: number; vy: number };

const CSS_PIXELS_PER_COLUMN = 4;
const MAX_CLUMPS = 160;

// Lumpy but repeatable outlines, between 0 and 1.
const lump = (i: number) =>
  0.5 + 0.28 * Math.sin(i * 0.55) + 0.22 * Math.sin(i * 0.23 + 1.7);
const drip = (i: number) => {
  const wave = Math.sin(i * 0.42 + 0.8) + 0.6 * Math.sin(i * 0.17);
  return wave > 0.9 ? 1 : wave > 0.2 ? 0.5 : 0;
};

const toColumns = (ledges: Ledge[]): Omit<Column, "level">[] =>
  ledges.flatMap(({ x, y, w, up, down, clickOnly }) =>
    Array.from({ length: w }, (_, i) => {
      // Rounded off at both ends of the ledge.
      const edge = Math.min(1, (Math.min(i, w - 1 - i) + 1) / 3);
      const seed = x + i + y * 3;
      return {
        x: x + i,
        y,
        up: Math.max(1, up * edge * (0.45 + 0.55 * lump(seed))),
        down: down * edge * drip(seed),
        rate: 0.04 + 0.03 * Math.random(),
        clickOnly,
      };
    })
  );

export const PixelSnow = ({ config, className }: { config: SnowConfig; className: string }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return undefined;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let columns: Column[] = [];
    let clumps: Clump[] = [];
    let frame = 0;
    let last = 0;
    let visible = false;
    let previousX: number | null = null;

    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      columns.forEach(({ x, y, up, down, level }) => {
        if (level <= 0) return;
        const above = Math.max(1, Math.round(up * level));
        const below = Math.round(down * level);
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(x, y - above, 1, above + below);
        if (below) {
          ctx.fillStyle = "#b9d9ec";
          ctx.fillRect(x, y + below, 1, 1);
        }
      });
      ctx.fillStyle = "#ffffff";
      clumps.forEach(({ x, y }) => ctx.fillRect(Math.round(x), Math.round(y), 1, 1));
    };

    const render = (now: number) => {
      const seconds = Math.min(0.1, (now - last) / 1000);
      last = now;
      columns.forEach((column) => {
        column.level = Math.min(1, column.level + column.rate * seconds);
      });
      clumps.forEach((clump) => {
        clump.vy += 90 * seconds;
        clump.x += clump.vx * seconds;
        clump.y += clump.vy * seconds;
      });
      clumps = clumps.filter((clump) => clump.y < canvas.height);
      draw();
      const settled = !clumps.length && columns.every((column) => column.level === 1);
      frame = visible && !settled ? window.requestAnimationFrame(render) : 0;
    };

    const wake = () => {
      if (frame || !visible) return;
      last = performance.now();
      frame = window.requestAnimationFrame(render);
    };

    const resize = () => {
      const cols = config.cols ?? Math.ceil(canvas.clientWidth / CSS_PIXELS_PER_COLUMN);
      if (!cols || (columns.length && cols === canvas.width)) return;
      canvas.width = cols;
      canvas.height = config.rows;
      columns = toColumns(config.ledges(cols)).map((c) => ({ ...c, level: config.start }));
      draw();
      wake();
    };

    const onPointer = (e: PointerEvent) => {
      if (!visible) return;
      const rect = canvas.getBoundingClientRect();
      const scale = canvas.width / rect.width;
      const x = (e.clientX - rect.left) * scale;
      const y = (e.clientY - rect.top) * scale;
      if (y < -config.brush || y > canvas.height + config.brush) {
        previousX = null;
        return;
      }
      const pressed = e.type === "pointerdown";
      if (pressed) previousX = null; // a new touch, not a swipe from the last one
      // Covers the gap between samples, so quick swipes clear everything they cross.
      const from = Math.min(x, previousX ?? x) - config.brush;
      const to = Math.max(x, previousX ?? x) + config.brush;
      previousX = x;

      let brushed = false;
      columns.forEach((column) => {
        if (column.level <= 0 || column.x < from || column.x > to) return;
        if (column.clickOnly && !pressed) return;
        if (y < column.y - column.up - config.brush || y > column.y + column.down + config.brush) {
          return;
        }
        if (!still && column.level > 0.15 && clumps.length < MAX_CLUMPS) {
          clumps.push({
            x: column.x,
            y: column.y - Math.random() * column.up,
            vx: (Math.random() - 0.5) * 24,
            vy: -Math.random() * 22,
          });
        }
        // Below zero, so the ledge stays bare for a few seconds.
        column.level = -0.2;
        brushed = true;
      });
      if (brushed) {
        draw();
        wake();
      }
    };

    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      if (visible) wake();
    });
    visibility.observe(canvas);
    window.addEventListener("pointermove", onPointer, { passive: true });
    window.addEventListener("pointerdown", onPointer, { passive: true });

    return () => {
      window.cancelAnimationFrame(frame);
      resizeObserver.disconnect();
      visibility.disconnect();
      window.removeEventListener("pointermove", onPointer);
      window.removeEventListener("pointerdown", onPointer);
    };
  }, [config]);

  return <canvas ref={canvasRef} className={className} aria-hidden="true" />;
};

const CAP: SnowConfig = {
  rows: 30,
  ledges: (cols) => [{ x: 0, y: 7, w: cols, up: 4, down: 5 }],
  start: 1,
  brush: 6,
};

// Snow along the top edge of a card. The card needs `position: relative`.
export const SnowCap = () => <PixelSnow config={CAP} className="snow-cap" />;

const DRIFT: SnowConfig = {
  ...CAP,
  rows: 7,
  ledges: (cols) => [{ x: 0, y: 7, w: cols, up: 6, down: 0 }],
};

// The loose top of the snowdrift that ends the page.
export const SnowDrift = () => <PixelSnow config={DRIFT} className="snow-cap" />;
