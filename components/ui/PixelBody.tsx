import { PALETTE } from "./PixelHead";

export type Outfit = "hoodie" | "doctor" | "bugcatcher" | "builder";

// [x, y, width, height, colour], in the head's own pixel units.
type Block = [number, number, number, number, string];

export const Blocks = ({ blocks }: { blocks: Block[] }) =>
  blocks.map(([x, y, w, h, fill], i) => (
    <rect key={i} x={x} y={y} width={w} height={h} fill={fill} />
  ));

const { S: SKIN, s: SHADE } = PALETTE;
const MOUTH = "#7d3a2c";

const CHIN: Block[] = [
  [4, 24, 24, 2, SHADE],
  [5, 24, 22, 2, SKIN],
  [6, 26, 20, 1, SHADE],
  [7, 26, 18, 1, SKIN],
  [8, 27, 16, 1, SHADE],
  [9, 27, 14, 1, SKIN],
  [11, 28, 10, 1, SHADE],
  [12, 28, 8, 4, SHADE],
  // Smile
  [10, 24, 1, 1, MOUTH],
  [21, 24, 1, 1, MOUTH],
  [11, 25, 1, 1, MOUTH],
  [20, 25, 1, 1, MOUTH],
  [12, 26, 8, 1, MOUTH],
];

const torso = (main: string, shade: string): Block[] => [
  [6, 30, 6, 1, main],
  [20, 30, 6, 1, main],
  [4, 31, 8, 1, main],
  [20, 31, 8, 1, main],
  [3, 32, 26, 2, main],
  [2, 34, 28, 14, main],
  [6, 38, 1, 10, shade],
  [25, 38, 1, 10, shade],
];

const BODIES: Record<Outfit, Block[]> = {
  hoodie: [
    ...torso("#d9c2a0", "#b99f7a"),
    [9, 30, 3, 2, "#b99f7a"],
    [20, 30, 3, 2, "#b99f7a"],
    [11, 32, 10, 1, "#b99f7a"],
    [13, 33, 1, 5, "#fff6e6"],
    [18, 33, 1, 5, "#fff6e6"],
  ],
  doctor: [
    ...torso("#f7f9fc", "#c3cede"),
    [12, 32, 8, 2, "#2f8f9d"],
    [13, 34, 6, 3, "#2f8f9d"],
    [14, 37, 4, 3, "#2f8f9d"],
    [15, 40, 2, 8, "#c3cede"],
    // Stethoscope
    [10, 31, 1, 7, "#1d1b33"],
    [21, 31, 1, 6, "#1d1b33"],
    [11, 38, 1, 1, "#1d1b33"],
    [20, 37, 3, 3, "#8794ad"],
    [21, 38, 1, 1, "#f7f9fc"],
    // Red cross
    [26, 36, 1, 3, "#d3393a"],
    [25, 37, 3, 1, "#d3393a"],
  ],
  bugcatcher: [
    ...torso("#6f8f45", "#4d6a2c"),
    [12, 32, 8, 2, "#fff6e6"],
    [13, 34, 6, 14, "#fff6e6"],
    [5, 37, 6, 4, "#4d6a2c"],
    [21, 37, 6, 4, "#4d6a2c"],
  ],
  builder: [
    ...torso("#3f62b5", "#2c478a"),
    [12, 32, 8, 2, "#fff6e6"],
    [10, 31, 3, 6, "#f28c3c"],
    [19, 31, 3, 6, "#f28c3c"],
    [9, 37, 14, 11, "#f28c3c"],
    [13, 40, 6, 4, "#c9661c"],
  ],
};

// Drawn over the head and body.
const PROPS: Record<Outfit, Block[]> = {
  hoodie: [],
  doctor: [],
  bugcatcher: [
    // Net
    [37, 9, 2, 39, "#8a5a34"],
    [33, -4, 10, 1, "#1d1b33"],
    [32, -3, 1, 10, "#1d1b33"],
    [43, -3, 1, 10, "#1d1b33"],
    [33, 7, 10, 1, "#1d1b33"],
    [33, -3, 10, 10, "#fff6e688"],
    [35, 8, 6, 1, "#1d1b33"],
    [36, 34, 4, 4, SKIN],
  ],
  builder: [
    // Hard hat
    [10, -3, 12, 1, "#ffc93c"],
    [7, -2, 18, 1, "#ffc93c"],
    [5, -1, 22, 6, "#ffc93c"],
    [14, -4, 4, 9, "#ffe08a"],
    [2, 5, 28, 2, "#d99a12"],
    // Wrench
    [36, 14, 3, 34, "#a9b3c7"],
    [33, 5, 3, 8, "#a9b3c7"],
    [39, 5, 3, 8, "#a9b3c7"],
    [35, 11, 5, 3, "#a9b3c7"],
    [35, 34, 5, 4, SKIN],
  ],
};

export const PixelBody = ({ outfit }: { outfit: Outfit }) => (
  <>
    <Blocks blocks={BODIES[outfit]} />
    <Blocks blocks={CHIN} />
  </>
);

export const PixelProps = ({ outfit }: { outfit: Outfit }) => <Blocks blocks={PROPS[outfit]} />;
