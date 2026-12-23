"use client";

import { useRef } from "react";
import { HEAD_HEIGHT, HEAD_WIDTH, PixelHead, useGaze } from "./PixelHead";

// Just the head, cropped below the cheeks so it peeks over a line.
const PixelPeek = ({ className = "" }: { className?: string }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const gaze = useGaze(svgRef);

  return (
    <svg
      ref={svgRef}
      className={`pixel-peek ${className}`.trim()}
      viewBox={`0 0 ${HEAD_WIDTH} ${HEAD_HEIGHT}`}
      shapeRendering="crispEdges"
      role="img"
      aria-label="Pixel-art portrait of Meetraj, eyes following the cursor"
    >
      <PixelHead gaze={gaze} />
    </svg>
  );
};

export default PixelPeek;
