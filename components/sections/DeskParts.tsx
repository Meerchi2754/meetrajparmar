import { Blocks } from "@/components/ui/PixelBody";
import { PALETTE } from "@/components/ui/PixelHead";
// The furniture and props of the hero scene. Each is drawn from its own (0, 0)
// and placed by DeskScene.tsx. Colours that change between day and night are
// CSS variables from app/styles/hero.css.
type Block = [number, number, number, number, string];

export type Weather = "snow" | "rain" | "clear" | "kites";

const INK = "#1d1b33";
const CREAM = "#fff3dc";

export const Scarf = () => (
  <Blocks
    blocks={[
      [8, 29, 16, 3, "#d3393a"],
      [7, 30, 18, 2, "#d3393a"],
      [10, 29, 2, 3, CREAM],
      [15, 29, 2, 3, CREAM],
      [20, 29, 2, 3, CREAM],
    ]}
  />
);

/* ---- Window: 84 x 82, glass at 2,2 and 80 x 78 ---- */
const GLASS = { width: 80, height: 78 };

// Cables of the bridge, stepped down from each side of the pylon.
const CABLES = Array.from({ length: 25 }, (_, i): Block[] => [
  [27 - i, 29 + i, 1, 1, "var(--bridge)"],
  [32 + i, 29 + i, 1, 1, "var(--bridge)"],
]).flat();

const FLAKES = [
  [32, 40], [15, 52], [63, 21], [13, 10], [4, 53], [72, 39], [9, 30], [68, 70],
  [48, 37], [24, 15], [35, 29], [23, 41], [39, 49], [13, 79], [66, 33], [24, 33],
  [40, 2], [41, 67], [26, 54], [56, 78], [38, 57], [62, 45], [47, 57], [73, 27],
  [43, 14], [80, 32], [12, 38], [54, 11], [75, 3], [48, 48], [17, 69], [27, 63],
  [58, 54], [64, 6], [58, 33], [6, 6], [33, 69], [74, 16], [74, 53], [7, 65],
];

// Two copies of the same drops, one window-height apart, so the loop is seamless.
const Falling = ({ length, fill }: { length: number; fill: string }) => (
  <Blocks
    blocks={[0, -GLASS.height].flatMap((shift) =>
      FLAKES.map(([x, y]): Block => [x, y + shift, 1, length, fill])
    )}
  />
);

const Kite = ({ x, y, fill, accent }: { x: number; y: number; fill: string; accent: string }) => (
  <g transform={`translate(${x} ${y})`}>
    <Blocks
      blocks={[
        [4, 0, 1, 9, fill],
        [3, 1, 3, 7, fill],
        [2, 2, 5, 5, fill],
        [1, 3, 7, 3, fill],
        [0, 4, 9, 1, fill],
        [4, 1, 1, 7, accent],
        [2, 4, 5, 1, accent],
        [3, 9, 3, 1, accent],
        // String, stepped down and to the left
        ...Array.from({ length: 11 }, (_, i): Block => [3 - i, 10 + i * 2, 1, 2, "var(--kite-string)"]),
      ]}
    />
  </g>
);

const Outside = ({ weather }: { weather: Weather }) => (
  <>
    <clipPath id="window-pane">
      <rect x="2" y="2" width={GLASS.width} height={GLASS.height} />
    </clipPath>
    <g clipPath="url(#window-pane)">
      {weather === "snow" && (
        <g className="window-snow">
          <Falling length={1} fill="#ffffff" />
        </g>
      )}
      {weather === "rain" && (
        <>
          <rect x="2" y="2" width={GLASS.width} height={GLASS.height} fill="#33415e88" />
          <g className="window-rain">
            <Falling length={4} fill="#bfe6f5" />
          </g>
        </>
      )}
      {weather === "kites" && (
        <>
          <g className="kite">
            <Kite x={14} y={9} fill="#d3393a" accent="#ffc93c" />
          </g>
          <g className="kite two">
            <Kite x={46} y={22} fill="#2f7de0" accent="#fff3dc" />
          </g>
          <g className="kite three">
            <Kite x={33} y={5} fill="#4d8a3f" accent="#f28c3c" />
          </g>
        </>
      )}
    </g>
  </>
);

// A stepped disc, 18 across.
const disc = (x: number, y: number, fill: string): Block[] => [
  [x + 5, y, 8, 18, fill],
  [x, y + 5, 18, 8, fill],
  [x + 3, y + 1, 12, 16, fill],
  [x + 1, y + 3, 16, 12, fill],
];

export const CityWindow = ({ weather }: { weather: Weather }) => (
  <>
    <Blocks
      blocks={[
        [2, 2, 80, 78, "var(--sky)"],
        // Sun or moon; a second disc bites the crescent out at night.
        ...disc(57, 9, "var(--orb)"),
        ...disc(63, 5, "var(--orb-cut)"),
        // Stars, invisible by day
        ...[
          [7, 8], [16, 14], [25, 6], [35, 11], [47, 7], [10, 22], [22, 19],
          [48, 20], [52, 29], [78, 28], [36, 21], [5, 31], [71, 5], [78, 12],
        ].map(([x, y]): Block => [x, y, 1, 1, "var(--star)"]),
        // Skyline
        [2, 36, 9, 24, "var(--city)"],
        [11, 28, 9, 32, "var(--city-2)"],
        [20, 41, 7, 19, "var(--city)"],
        [44, 42, 9, 18, "var(--city-2)"],
        [53, 33, 11, 27, "var(--city)"],
        [64, 43, 8, 17, "var(--city-2)"],
        [72, 36, 10, 24, "var(--city)"],
        ...[
          [4, 39], [8, 43], [4, 48], [13, 31], [17, 35], [13, 41], [17, 46],
          [22, 44], [47, 45], [50, 49], [55, 36], [60, 40], [56, 46], [61, 49],
          [66, 46], [69, 50], [74, 39], [79, 43], [75, 48],
        ].map(([x, y]): Block => [x, y, 1, 2, "var(--lit)"]),
        // River
        [2, 60, 80, 20, "var(--river)"],
        [6, 65, 11, 1, "var(--ripple)"],
        [20, 72, 13, 1, "var(--ripple)"],
        [47, 66, 12, 1, "var(--ripple)"],
        [62, 74, 14, 1, "var(--ripple)"],
        [8, 76, 7, 1, "var(--ripple)"],
        // Bridge
        [28, 26, 4, 42, "var(--bridge)"],
        [2, 54, 80, 3, "var(--bridge)"],
        ...CABLES,
      ]}
    />
    <Outside weather={weather} />
    <Blocks
      blocks={[
        [0, 0, 84, 2, "var(--frame)"],
        [0, 80, 84, 2, "var(--frame)"],
        [0, 0, 2, 82, "var(--frame)"],
        [82, 0, 2, 82, "var(--frame)"],
        [41, 2, 2, 78, "var(--frame)"],
        [-2, 82, 88, 2, "var(--frame)"],
      ]}
    />
  </>
);

/* ---- Shelf, 46 wide, with a hook for the headphones under it ---- */
export const Shelf = () => (
  <Blocks
    blocks={[
      [0, 0, 46, 2, "var(--frame)"],
      [27, 2, 12, 1, "#8794ad"],
      [31, 3, 4, 6, "#a9b3c7"],
      [29, 9, 8, 2, "#8794ad"],
    ]}
  />
);

// Stands on y = 0.
export const Books = () => (
  <Blocks
    blocks={[
      [0, -14, 4, 14, "#d3393a"],
      [1, -12, 2, 1, CREAM],
      [4, -12, 3, 12, CREAM],
      [4, -10, 3, 1, "#f28c3c"],
      [7, -16, 5, 16, "#2f8f9d"],
      [8, -13, 3, 1, CREAM],
      [8, -11, 3, 1, CREAM],
      [12, -13, 4, 13, "#f28c3c"],
      [13, -11, 2, 1, INK],
      [16, -15, 4, 15, "#4a5fb5"],
      [17, -13, 2, 3, "#ffc93c"],
    ]}
  />
);

export const MAX_GROWTH = 4;

// In a pot that stands on y = 0. Every watering makes it 4 taller.
export const Sunflower = ({ growth }: { growth: number }) => (
  <>
    <g className="sunflower" style={{ transform: `translateY(${-4 * growth}px)` }}>
      <g className="sway">
        <Blocks
          blocks={[
            // Longer than it looks: the rest is hidden behind the pot until it grows.
            [7, -14, 2, 7 + 4 * growth, "#4d8a3f"],
            [3, -11, 4, 2, "#6fb552"],
            [2, -12, 2, 2, "#6fb552"],
            [9, -10, 4, 2, "#4d8a3f"],
            [12, -11, 2, 2, "#4d8a3f"],
            // Petals
            [6, -26, 5, 13, "#ffc93c"],
            [2, -22, 13, 5, "#ffc93c"],
            [3, -25, 3, 3, "#ffc93c"],
            [11, -25, 3, 3, "#ffc93c"],
            [3, -17, 3, 3, "#ffc93c"],
            [11, -17, 3, 3, "#ffc93c"],
            [4, -24, 9, 9, "#f2a516"],
            // Seeds
            [5, -23, 7, 7, "#6b4428"],
            [6, -22, 1, 1, "#8a5a34"],
            [9, -22, 1, 1, "#8a5a34"],
            [7, -20, 1, 1, "#8a5a34"],
            [10, -20, 1, 1, "#8a5a34"],
            [6, -18, 1, 1, "#8a5a34"],
            [9, -18, 1, 1, "#8a5a34"],
          ]}
        />
      </g>
    </g>
    <Blocks
      blocks={[
        [4, -5, 8, 5, "#c9661c"],
        [3, -7, 10, 2, "#f28c3c"],
      ]}
    />
  </>
);

// Desk lamp whose shade points right. Stands on y = 38.
export const Lamp = () => (
  <>
    <polygon className="lamp-glow" points="29,7 14,12 12,38 46,38" />
    <Blocks
      blocks={[
        [0, 35, 20, 3, "#d3393a"],
        [3, 34, 14, 1, "#d3393a"],
        [4, 6, 3, 28, "var(--lamp-arm)"],
        [4, 4, 9, 3, "var(--lamp-arm)"],
        // Shade, stepped so its open side faces down and to the right
        [11, 0, 8, 1, "#d3393a"],
        [9, 1, 12, 1, "#d3393a"],
        [8, 2, 16, 1, "#d3393a"],
        [8, 3, 19, 1, "#d3393a"],
        [9, 4, 20, 1, "#d3393a"],
        [9, 5, 21, 1, "#d3393a"],
        [10, 6, 20, 1, "#d3393a"],
        [10, 7, 17, 1, "#d3393a"],
        [11, 8, 13, 1, "#d3393a"],
        [11, 9, 10, 1, "#d3393a"],
        [12, 10, 6, 1, "#d3393a"],
        [12, 11, 3, 1, "#d3393a"],
        // Bulb along the opening
        [27, 7, 3, 1, "var(--bulb)"],
        [24, 8, 3, 1, "var(--bulb)"],
        [21, 9, 3, 1, "var(--bulb)"],
        [18, 10, 3, 1, "var(--bulb)"],
        [15, 11, 3, 1, "var(--bulb)"],
      ]}
    />
  </>
);

export const Desk = () => (
  <Blocks
    blocks={[
      // Runs far past the drawing so it fills the hero's full width.
      [-1200, 80, 2600, 22, "var(--desk-top)"],
      [-1200, 80, 2600, 1, "var(--desk-line)"],
      [-1200, 102, 2600, 2, "var(--desk-line)"],
      [-1200, 104, 2600, 200, "var(--desk)"],
      // Laptop, seen from behind
      [57, 66, 26, 13, INK],
      [58, 67, 24, 12, "#aeb6cc"],
      [68, 71, 4, 4, "#f28c3c"],
      [54, 79, 32, 2, "#7f88a3"],
    ]}
  />
);

/* ---- Things you can pick up ---- */

// Glass of chai, 8 x 10
export const Chai = () => (
  <>
    <g className="chai-steam">
      <Blocks
        blocks={[
          [2, -4, 1, 2, "var(--steam)"],
          [5, -7, 1, 3, "var(--steam)"],
          [2, -10, 1, 2, "var(--steam)"],
        ]}
      />
    </g>
    <Blocks
      blocks={[
        [0, 0, 8, 10, CREAM],
        [1, 2, 6, 7, "#c5783a"],
        [1, 2, 6, 1, "#dd9a5c"],
      ]}
    />
  </>
);

// Headphones on their hook, 20 x 14
export const Headphones = () => (
  <Blocks
    blocks={[
      [5, 0, 10, 2, "#2f8f9d"],
      [3, 1, 3, 2, "#2f8f9d"],
      [14, 1, 3, 2, "#2f8f9d"],
      [2, 3, 2, 5, "#2f8f9d"],
      [16, 3, 2, 5, "#2f8f9d"],
      [0, 6, 5, 8, INK],
      [15, 6, 5, 8, INK],
      [1, 7, 3, 6, "#ffc93c"],
      [16, 7, 3, 6, "#ffc93c"],
    ]}
  />
);

const NOTE: Block[] = [
  [3, 0, 1, 6, "var(--note)"],
  [4, 0, 2, 1, "var(--note)"],
  [5, 1, 1, 2, "var(--note)"],
  [1, 5, 3, 2, "var(--note)"],
];

// Worn on the head, in the head's own pixels, with music coming out.
export const WornHeadphones = () => (
  <>
    <Blocks
      blocks={[
        [9, -2, 14, 2, "#2f8f9d"],
        [5, -1, 5, 3, "#2f8f9d"],
        [22, -1, 5, 3, "#2f8f9d"],
        [3, 2, 3, 3, "#2f8f9d"],
        [26, 2, 3, 3, "#2f8f9d"],
        [1, 4, 2, 5, "#2f8f9d"],
        [29, 4, 2, 5, "#2f8f9d"],
        [-1, 8, 2, 6, "#2f8f9d"],
        [31, 8, 2, 6, "#2f8f9d"],
        [-3, 13, 5, 10, INK],
        [30, 13, 5, 10, INK],
        [-2, 14, 3, 8, "#ffc93c"],
        [31, 14, 3, 8, "#ffc93c"],
      ]}
    />
    {[
      [-10, 12],
      [36, 12],
      [-12, 14],
      [38, 14],
    ].map(([x, y], i) => (
      <g key={i} transform={`translate(${x} ${y})`}>
        <g className={`music-note ${i % 2 ? "right" : "left"}`} style={{ animationDelay: `${i * 0.55}s` }}>
          <Blocks blocks={NOTE} />
        </g>
      </g>
    ))}
  </>
);

/* ---- Toy sports car, 13 x 5, facing right, with a little smoke behind it ---- */
// Drives itself, unless a visitor has taken over: then `car` says where it is.
export const SportsCar = ({ car }: { car: { x: number; facing: 1 | -1 } | null }) => (
  <g
    className={car ? undefined : "car-drive"}
    transform={car ? `translate(${Math.round(car.x)} 0)` : undefined}
  >
    <g
      className={car ? undefined : "car-turn"}
      transform={car?.facing === -1 ? "translate(13 0) scale(-1 1)" : undefined}
    >
      {[0, 1, 2].map((i) => (
        <rect
          key={i}
          className="car-smoke"
          style={{ animationDelay: `${i * 0.3}s` }}
          x="-2"
          y="2"
          width="2"
          height="2"
        />
      ))}
      <Blocks
        blocks={[
          [0, 0, 2, 1, INK],
          [4, 0, 5, 1, "#2f7de0"],
          [5, 0, 1, 1, "#cdeefa"],
          [7, 0, 1, 1, "#cdeefa"],
          [0, 1, 12, 1, "#2f7de0"],
          [0, 2, 13, 1, "#2f7de0"],
          // Flames
          [5, 1, 5, 1, "#ffc93c"],
          [7, 2, 4, 1, "#f28c3c"],
          // Lights
          [12, 2, 1, 1, "#fff0b0"],
          [0, 2, 1, 1, "#ff5a4f"],
          [0, 3, 13, 1, "#1f5cb0"],
          [2, 3, 2, 2, "#141414"],
          [9, 3, 2, 2, "#141414"],
        ]}
      />
    </g>
  </g>
);

/* ---- Small things on the desk and the shelf ---- */

// Glass of chai on its side, on the same spot as <Chai />
export const SpilledChai = () => (
  <Blocks
    blocks={[
      [-1, 3, 10, 7, CREAM],
      [0, 4, 8, 5, "#e8d9bd"],
      [-7, 9, 12, 2, "#c5783a"],
      [-10, 10, 20, 1, "#c5783a"],
      [-1, 7, 5, 2, "#c5783a"],
    ]}
  />
);

// Watering can, 15 x 10, spout to the right
export const WateringCan = () => (
  <Blocks
    blocks={[
      [3, 0, 5, 1, "#2f8f9d"],
      [1, 1, 2, 1, "#2f8f9d"],
      [0, 2, 1, 5, "#2f8f9d"],
      [1, 7, 2, 1, "#2f8f9d"],
      [8, 1, 1, 2, "#2f8f9d"],
      [2, 3, 8, 7, "#3fb0bf"],
      [2, 9, 8, 1, "#2f8f9d"],
      [10, 6, 2, 2, "#3fb0bf"],
      [11, 4, 2, 2, "#3fb0bf"],
      [12, 2, 3, 2, "#2f8f9d"],
    ]}
  />
);

// The can tipped over the flower, pouring. Its spout ends near 0, 0.
export const Pouring = () => (
  <>
    <g transform="rotate(35) translate(-15 -3)">
      <WateringCan />
    </g>
    {[0, 1, 2, 3].map((i) => (
      <rect
        key={i}
        className="water-drop"
        style={{ animationDelay: `${i * 0.12}s` }}
        x={i - 1}
        y="3"
        width="1"
        height="2"
        fill="#5cc4e8"
      />
    ))}
  </>
);

// Eyes closed in delight: skin over the eye whites, then an arch in each lens.
const HAPPY_EYES: Block[] = [6, 21].flatMap((x): Block[] => [
  [x, 16, 5, 5, PALETTE.S],
  [x - 1, 17, 7, 3, PALETTE.S],
  [x, 19, 1, 1, PALETTE.B],
  [x + 1, 18, 1, 1, PALETTE.B],
  [x + 2, 17, 1, 1, PALETTE.B],
  [x + 3, 18, 1, 1, PALETTE.B],
  [x + 4, 19, 1, 1, PALETTE.B],
]);

// Drinking the chai, in the head's own pixels: the glass at his mouth, emptying.
export const DrinkingChai = () => (
  <>
    <Blocks blocks={HAPPY_EYES} />
    <g className="sipping">
      <Blocks
        blocks={[
          [12, 22, 8, 10, CREAM],
          [13, 23, 6, 8, "#e8d9bd"],
        ]}
      />
      <rect className="chai-level" x="13" y="24" width="6" height="7" fill="#c5783a" />
      {/* Fingers around the glass */}
      <Blocks
        blocks={[
          [10, 25, 3, 5, PALETTE.S],
          [19, 25, 3, 5, PALETTE.S],
          [10, 27, 3, 1, PALETTE.s],
          [19, 27, 3, 1, PALETTE.s],
        ]}
      />
    </g>
  </>
);

// The face right after it: closed eyes, rosy cheeks and a wide open smile.
export const HappyFace = () => (
  <Blocks
    blocks={[
      ...HAPPY_EYES,
      [5, 22, 4, 2, "#ef8f7d"],
      [23, 22, 4, 2, "#ef8f7d"],
      [11, 24, 10, 3, "#7d3a2c"],
      [13, 27, 6, 1, "#7d3a2c"],
      [12, 24, 8, 1, "#ffffff"],
      [14, 26, 4, 1, "#ef6b5e"],
    ]}
  />
);

// Shown in the speech bubble when he has an idea.
export const IdeaBulb = () => (
  <svg className="idea-bulb" viewBox="0 0 11 14" shapeRendering="crispEdges" aria-hidden="true">
    <Blocks
      blocks={[
        [3, 0, 5, 1, INK],
        [2, 1, 7, 1, INK],
        [1, 2, 9, 5, INK],
        [2, 7, 7, 1, INK],
        [3, 8, 5, 6, INK],
        [3, 1, 5, 1, "#ffc93c"],
        [2, 2, 7, 5, "#ffc93c"],
        [3, 7, 5, 1, "#ffc93c"],
        [4, 8, 3, 1, "#ffc93c"],
        [3, 2, 2, 2, "#fff6d6"],
        [4, 10, 3, 1, "#c3cede"],
        [4, 12, 3, 1, "#c3cede"],
      ]}
    />
  </svg>
);

// Snow on the glasses, in the head's own pixels, wiped off after a moment.
export const SnowyGlasses = () => (
  <g className="snowy-glasses">
    <Blocks
      blocks={[
        [4, 15, 9, 6, "#ffffff"],
        [6, 13, 6, 9, "#ffffff"],
        [19, 15, 9, 6, "#ffffff"],
        [20, 14, 6, 8, "#ffffff"],
        [13, 12, 6, 4, "#ffffff"],
        [15, 9, 3, 4, "#ffffff"],
        [10, 21, 3, 1, "#b9d9ec"],
        [22, 21, 4, 1, "#b9d9ec"],
        [13, 16, 6, 1, "#b9d9ec"],
      ]}
    />
  </g>
);

const APP_ICONS: Record<string, Block[]> = {
  healthqueue: [
    [1, 1, 3, 1, "#d3393a"],
    [6, 1, 3, 1, "#d3393a"],
    [0, 2, 10, 3, "#d3393a"],
    [1, 5, 8, 1, "#d3393a"],
    [2, 6, 6, 1, "#d3393a"],
    [3, 7, 4, 1, "#d3393a"],
    [4, 8, 2, 1, "#d3393a"],
    [2, 2, 1, 1, "#ffffff"],
  ],
  bughive: [
    [3, 0, 4, 2, INK],
    [2, 2, 6, 7, "#d3393a"],
    [1, 3, 8, 5, "#d3393a"],
    [5, 2, 1, 7, INK],
    [2, 4, 2, 1, INK],
    [7, 4, 1, 2, INK],
    [3, 7, 1, 1, INK],
    [0, 3, 1, 1, INK],
    [9, 3, 1, 1, INK],
    [0, 7, 1, 1, INK],
    [9, 7, 1, 1, INK],
  ],
  "urban-rozgar": [
    [3, 1, 4, 1, "#f2a516"],
    [2, 2, 6, 1, "#f2a516"],
    [1, 3, 8, 3, "#f2a516"],
    [4, 1, 2, 5, "#ffd97a"],
    [0, 6, 10, 2, "#c97f0a"],
  ],
};

// Stand-in for a project that has no icon of its own yet.
const DEFAULT_ICON: Block[] = [[1, 1, 8, 8, "#f28c3c"]];

export const AppIcon = ({ id }: { id: string }) => (
  <svg viewBox="0 0 10 10" shapeRendering="crispEdges" aria-hidden="true">
    <Blocks blocks={APP_ICONS[id] ?? DEFAULT_ICON} />
  </svg>
);
