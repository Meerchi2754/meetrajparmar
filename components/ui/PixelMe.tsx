"use client";

import { useRef } from "react";
import { Blocks, PixelBody, PixelProps, type Outfit } from "./PixelBody";
import { PixelHead, useGaze } from "./PixelHead";

const VIEW = { x: -14, y: -6, width: 60, height: 48 };
const GAZE = { originX: -VIEW.x, originY: -VIEW.y, viewWidth: VIEW.width };

const LABELS: Record<Outfit, string> = {
  hoodie: "Pixel Meetraj in his hoodie",
  doctor: "Pixel Meetraj dressed as a doctor",
  bugcatcher: "Pixel Meetraj catching bugs with a net",
  builder: "Pixel Meetraj in a hard hat, holding a wrench",
};

// Pixel-Meetraj from the chest up, dressed for the project he stands behind.
const PixelMe = ({ outfit }: { outfit: Outfit }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const gaze = useGaze(svgRef, GAZE);

  return (
    <svg
      ref={svgRef}
      className={`pixel-me pixel-me-${outfit}`}
      viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.width} ${VIEW.height}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label={LABELS[outfit]}
    >
      <PixelBody outfit={outfit} />
      <PixelHead gaze={gaze} />
      <PixelProps outfit={outfit} />
      {outfit === "bugcatcher" && (
        <g className="pixel-bug">
          <Blocks
            blocks={[
              [-11, 6, 5, 5, "#d3393a"],
              [-10, 5, 3, 1, "#1d1b33"],
              [-9, 6, 1, 5, "#1d1b33"],
              [-11, 7, 1, 1, "#1d1b33"],
              [-7, 9, 1, 1, "#1d1b33"],
              [-12, 6, 1, 1, "#1d1b33"],
              [-6, 6, 1, 1, "#1d1b33"],
              [-12, 10, 1, 1, "#1d1b33"],
              [-6, 10, 1, 1, "#1d1b33"],
            ]}
          />
        </g>
      )}
      {outfit === "doctor" && (
        <g className="pixel-heart">
          <Blocks
            blocks={[
              [-11, 8, 3, 3, "#ff8f8f"],
              [-7, 8, 3, 3, "#ff8f8f"],
              [-11, 9, 7, 3, "#ff8f8f"],
              [-10, 12, 5, 1, "#ff8f8f"],
              [-9, 13, 3, 1, "#ff8f8f"],
              [-8, 14, 1, 1, "#ff8f8f"],
              [-10, 9, 1, 1, "#ffffff"],
            ]}
          />
        </g>
      )}
    </svg>
  );
};

export default PixelMe;
