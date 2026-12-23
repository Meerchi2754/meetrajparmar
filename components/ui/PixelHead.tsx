"use client";

import { useEffect, useId, useState, type RefObject } from "react";

// The pixel-art head whose eyes follow the cursor, shared by the hero, the
// project cards and the contact portrait.
// Each character is one pixel; "." is transparent. Edit the grid to tweak it.
// The eyes are left blank (W) here: the irises are drawn separately so they
// can move.
const SPRITE = [
  "...........O........O...........",
  "..........OHO......OHO..........",
  "........OOHHHOOOOOOHHHOO........",
  "......OOHHHHHHHHHHHhhHHHOO......",
  ".....OHHHhhHHHHHHHHHHhhHHHO.....",
  "....OHHHHHHhhHHHHHHHHHHHHHHO....",
  "...OHHHHHHHHHHHhhHHHHHHHHHHHO...",
  "...OHHHHHHHHHTssssTHHHHHhhHHO...",
  "..OHHHHhhHHHsTSSSSTsHHHHHHHHHO..",
  "..OHHHHHHHHsSTSRRSTSsHHHHHHHHO..",
  "..OHHHHHHHssSTRrRRTSssHHHHHHHO..",
  "..OHHHHHHHsssTRRRRTSsssssHHHHO..",
  ".OHHHHssssSSSSTTTTSSSSSSSHHHHHO.",
  ".OHHssBBBBBSSSSSSSSSSBBBBBssHHO.",
  ".OHHSBSSSSSSSSSSSSSSSSSSSSBSHHO.",
  ".OHHSSGGGGGSSSSSSSSSSGGGGGSSHHO.",
  "ssssSGWWWWWGSSSSSSSSGWWWWWGSssss",
  "sSGGGWWWWWWWGGGGGGGGWWWWWWWGGGSs",
  "sSSSGWWWWWWWGSSSSSSGWWWWWWWGSSSs",
  "sSSSGWWWWWWWGSSSSSSGWWWWWWWGSSSs",
  "sSSSSGWWWWWGSSSSSSSSGWWWWWGSSSSs",
  "..sSSSGGGGGSSSSSSSSSSGGGGGSSSs..",
  "..sSSbbbbSSSSSSNNSSSSSSbbbbSSs..",
  "...sSSSSSSSSSSSssSSSSSSSSSSSs...",
];

// 3×3 iris with a catch-light in the top-left corner.
const IRIS = ["LEE", "EEE", "EEe"];

export const PALETTE: Record<string, string> = {
  O: "#1a110c", // hair outline
  H: "#2e1f17", // hair
  h: "#4f3628", // hair highlight
  S: "#c98f6b", // skin
  s: "#ad7552", // skin shadow
  B: "#24170f", // eyebrows
  T: "#f28c3c", // tilak (orange U)
  R: "#d3393a", // tilak dot
  r: "#ef6b5e", // tilak dot highlight
  G: "#141414", // glasses frame
  W: "#f6f2ec", // eye white
  E: "#3a2416", // iris
  e: "#6b4428", // iris light
  L: "#ffffff", // catch-light
  N: "#9c6447", // nose
  b: "#e39a86", // blush
};

export const HEAD_WIDTH = SPRITE[0].length;
export const HEAD_HEIGHT = SPRITE.length;

// Each eye: where its white area is centred, and where the iris sits at rest.
const EYES = [
  { id: "left", minX: 5, maxX: 11, cx: 8.5, cy: 18.5, irisX: 7, irisY: 17 },
  { id: "right", minX: 20, maxX: 26, cx: 23.5, cy: 18.5, irisX: 22, irisY: 17 },
];

type Run = { x: number; y: number; w: number; fill: string };

// Merge horizontal runs of the same colour into one rect each.
function toRuns(
  rows: string[],
  match: (ch: string, x: number) => string | null | undefined,
  offsetX = 0,
  offsetY = 0
) {
  const runs: Run[] = [];
  rows.forEach((row, y) => {
    let x = 0;
    while (x < row.length) {
      const c = match(row[x], x + offsetX);
      if (!c) {
        x += 1;
        continue;
      }
      let end = x + 1;
      while (end < row.length && match(row[end], end + offsetX) === c) end += 1;
      runs.push({ x: x + offsetX, y: y + offsetY, w: end - x, fill: c });
      x = end;
    }
  });
  return runs;
}

const PIXELS = toRuns(SPRITE, (ch) => PALETTE[ch]);
const IRIS_PIXELS = toRuns(IRIS, (ch) => PALETTE[ch]);
// Per-eye white area: clips the iris and doubles as the eyelid for blinking.
const EYE_WHITES = EYES.map((eye) =>
  toRuns(SPRITE, (ch, x) => (ch === "W" && x >= eye.minX && x <= eye.maxX ? PALETTE.S : null))
);

const REST = EYES.map(() => [0, 0]);

// Turn a direction into a one-pixel step in each axis (8 directions).
const step = (n: number) => (n > 0.38 ? 1 : n < -0.38 ? -1 : 0);

const Rects = ({ runs, prefix, fill }: { runs: Run[]; prefix: string; fill?: string }) =>
  runs.map(({ x, y, w, fill: runFill }) => (
    <rect key={`${prefix}${x}-${y}`} x={x} y={y} width={w} height={1} fill={fill || runFill} />
  ));

type Gaze = number[][];

// Follows the cursor. `originX/Y` is where the head's top-left pixel sits in
// the SVG's own units, and `viewWidth` is the width of its viewBox.
export function useGaze(
  svgRef: RefObject<SVGSVGElement | null>,
  { originX = 0, originY = 0, viewWidth = HEAD_WIDTH } = {}
): Gaze {
  const [gaze, setGaze] = useState<Gaze>(REST);

  useEffect(() => {
    let pointer: { x: number; y: number } | null = null;
    let frame = 0;

    const update = () => {
      frame = 0;
      const svg = svgRef.current;
      if (!svg) return;
      if (!pointer) {
        setGaze((prev) => (prev.every(([x, y]) => !x && !y) ? prev : REST));
        return;
      }
      const { x: px, y: py } = pointer;
      const rect = svg.getBoundingClientRect();
      const scale = rect.width / viewWidth;
      const next = EYES.map((eye) => {
        const vx = px - (rect.left + (originX + eye.cx) * scale);
        const vy = py - (rect.top + (originY + eye.cy) * scale);
        const dist = Math.hypot(vx, vy);
        // Cursor right on the eye: look straight ahead.
        if (dist < scale * 2) return [0, 0];
        return [step(vx / dist), step(vy / dist)];
      });
      setGaze((prev) =>
        prev.every(([x, y], i) => x === next[i][0] && y === next[i][1]) ? prev : next
      );
    };

    const schedule = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const onMove = (e: PointerEvent) => {
      pointer = { x: e.clientX, y: e.clientY };
      schedule();
    };
    const onLeave = (e: MouseEvent) => {
      if (!e.relatedTarget) {
        pointer = null;
        schedule();
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    window.addEventListener("scroll", schedule, { passive: true });
    document.addEventListener("mouseout", onLeave);
    return () => {
      if (frame) window.cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      window.removeEventListener("scroll", schedule);
      document.removeEventListener("mouseout", onLeave);
    };
  }, [svgRef, originX, originY, viewWidth]);

  return gaze;
}

// The head itself, for use inside any <svg>.
export const PixelHead = ({ gaze }: { gaze: Gaze }) => {
  // Unique per instance so portraits on the same page don't share clip paths.
  const uid = useId().replace(/[^a-zA-Z0-9_-]/g, "");
  return (
    <>
      <defs>
        {EYES.map((eye, i) => (
          <clipPath key={eye.id} id={`pp-${uid}-${eye.id}`}>
            <Rects runs={EYE_WHITES[i]} prefix="c" />
          </clipPath>
        ))}
      </defs>

      <Rects runs={PIXELS} prefix="p" />

      {EYES.map((eye, i) => (
        <g key={eye.id} clipPath={`url(#pp-${uid}-${eye.id})`}>
          <g transform={`translate(${eye.irisX + gaze[i][0]} ${eye.irisY + gaze[i][1]})`}>
            <Rects runs={IRIS_PIXELS} prefix="i" />
          </g>
        </g>
      ))}

      {/* Eyelids: shown for a split second to make the portrait blink. */}
      <g className="pixel-peek-lids">
        {EYES.map((eye, i) => (
          <Rects key={eye.id} runs={EYE_WHITES[i]} prefix={`l${eye.id}`} />
        ))}
      </g>
    </>
  );
};
