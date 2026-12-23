"use client";

import {
  useCallback,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type KeyboardEvent,
  type MouseEvent,
} from "react";
import DragButton, { leftOf } from "@/components/ui/DragButton";
import { Blocks, PixelBody } from "@/components/ui/PixelBody";
import { PixelHead, useGaze } from "@/components/ui/PixelHead";
import { PixelSnow, type SnowConfig } from "@/components/ui/PixelSnow";
import { DISCOVERIES, discover, useDiscoveries } from "@/lib/discoveries";
import { startLofi, type Lofi } from "@/lib/lofi";
import { WINTER } from "@/lib/siteConfig";
import { useTheme } from "@/lib/theme";
import { EducationDialog, FoundDialog } from "./DeskDialogs";
import {
  AppIcon,
  Books,
  Chai,
  CityWindow,
  Desk,
  DrinkingChai,
  HappyFace,
  Headphones,
  IdeaBulb,
  Lamp,
  MAX_GROWTH,
  Pouring,
  Scarf,
  Shelf,
  SnowyGlasses,
  SpilledChai,
  SportsCar,
  Sunflower,
  WateringCan,
  WornHeadphones,
  type Weather,
} from "./DeskParts";
import Terminal from "./Terminal";

export type SceneProject = {
  id: string;
  name: string;
  description: string;
  technologies: string[];
  liveLink?: string;
  githubLink?: string;
};
export type SceneSkills = { title: string; names: string[] };

// The hero scene, drawn in "pixels" of a 160 x 160 grid that starts at y = -56.
const VIEW = { x: 0, y: -56, width: 160, height: 160 };
const HEAD = { x: 54, y: 34 };
const GAZE = { originX: HEAD.x, originY: HEAD.y - VIEW.y, viewWidth: VIEW.width };

const WINDOW = { x: 72, y: -52 };
const SILL_Y = WINDOW.y + 82;
const SHELF = { x: 2, y: -14 };
const BOOKS_X = SHELF.x + 3;
const LAMP = { x: 8, y: 42 };
const PLANT = { x: 145, y: 81 };
const CAR = { y: 76, width: 13 };

// Things that can be dragged: where they rest, their size, and where they can be dropped.
type Point = { x: number; y: number };
const isOnMe = ({ x, y }: Point) =>
  x > HEAD.x - 6 && x < HEAD.x + 38 && y > HEAD.y - 8 && y < 81;
const isOnPlant = ({ x, y }: Point) => x > PLANT.x - 8 && y > 30 && y < 86;
const ITEMS = {
  headphones: { x: SHELF.x + 23, y: SHELF.y + 7, w: 20, h: 14, accepts: isOnMe },
  chai: { x: 89, y: 71, w: 8, h: 10, accepts: isOnMe },
  can: { x: SHELF.x + 27, y: SHELF.y - 10, w: 15, h: 10, accepts: isOnPlant },
};
type Item = keyof typeof ITEMS;
type Drag = { item: Item; dx: number; dy: number };

type Panel = "books" | "terminal" | "found";

const MOTTO = ["Discover", "your best."];
const MOTTO_LENGTH = MOTTO.join("").length;

// What he says, in turn. The last three hint at the chai, headphones and books.
const LINES = [
  "Kem cho! I'm Meerchi.",
  "I want to drink tea. Help me!",
  "I want to listen to music.",
  "See how educated I am.",
];
const MUSIC_LINE = 2;
const LINE_MS = 7000;
const DRINK_MS = 2000;
const HAPPY_MS = 2200;
const IDEA_LINE = "I got an idea!";

const NEXT_WEATHER: Record<Weather, Weather> = {
  snow: "rain",
  rain: "clear",
  clear: "kites",
  kites: "snow",
};
const WEATHER_LINES: Record<Weather, string> = {
  snow: "Snow again! Good thing I have a scarf.",
  rain: "Rain. Perfect chai weather.",
  clear: "Clear skies!",
  kites: "Uttarayan! Kai po che!",
};

// Where snow settles, measured from the top of the grid.
const row = (y: number) => y - VIEW.y;
const SCENE_SNOW: SnowConfig = {
  cols: VIEW.width,
  rows: VIEW.height,
  start: 0.3,
  brush: 4,
  ledges: () => [
    { x: WINDOW.x, y: row(WINDOW.y), w: 84, up: 3, down: 1 },
    // Stays put under the cursor, so it can be clicked to throw a snowball.
    { x: WINDOW.x - 2, y: row(SILL_Y), w: 88, up: 4, down: 1, clickOnly: true },
    { x: SHELF.x, y: row(SHELF.y), w: 3, up: 2, down: 1 },
    { x: BOOKS_X + 20, y: row(SHELF.y), w: 23, up: 3, down: 1 },
    { x: 100, y: row(40), w: 46, up: 5, down: 3 },
  ],
};

// Places a real button over a part of the drawing, given in grid units.
const over = (x: number, y: number, w: number, h: number): CSSProperties => ({
  left: `${((x - VIEW.x) / VIEW.width) * 100}%`,
  top: `${((y - VIEW.y) / VIEW.height) * 100}%`,
  width: `${(w / VIEW.width) * 100}%`,
  height: `${(h / VIEW.height) * 100}%`,
});

// Puts a state back to `resting` a while after it last changed.
function useReset<T>(value: T, resting: T, set: (value: T) => void, ms: number) {
  useEffect(() => {
    if (value === resting) return undefined;
    const timer = window.setTimeout(() => set(resting), ms);
    return () => window.clearTimeout(timer);
  }, [value, resting, set, ms]);
}

// Types the motto onto the monitor, holds it, then starts again.
function useTypedLength() {
  const [length, setLength] = useState(0);
  useEffect(() => {
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let count = still ? MOTTO_LENGTH : 0;
    let timer = 0;
    const tick = () => {
      setLength(count);
      if (still) return;
      const done = count === MOTTO_LENGTH;
      count = done ? 0 : count + 1;
      timer = window.setTimeout(tick, done ? 5000 : 130);
    };
    timer = window.setTimeout(tick, 400);
    return () => window.clearTimeout(timer);
  }, []);
  return length;
}

const Monitor = ({ typed }: { typed: number }) => {
  const first = MOTTO[0].slice(0, typed);
  const second = MOTTO[1].slice(0, Math.max(0, typed - MOTTO[0].length));
  const onSecond = typed > MOTTO[0].length;
  return (
    <g>
      <Blocks
        blocks={[
          [100, 40, 46, 34, "#1d1b33"],
          [101, 41, 44, 32, "#e6d6b8"],
          [104, 44, 38, 24, "#1d1b33"],
          [105, 45, 36, 22, "#10261f"],
          [137, 70, 4, 1, "#d3393a"],
          [104, 70, 10, 1, "#b8a583"],
          [116, 74, 14, 4, "#b8a583"],
          [110, 78, 26, 3, "#e6d6b8"],
        ]}
      />
      <g className="monitor-text" aria-hidden="true">
        <text x="107" y="54">
          {first}
          {!onSecond && <tspan className="monitor-cursor">_</tspan>}
        </text>
        <text x="107" y="63">
          {second}
          {onSecond && <tspan className="monitor-cursor">_</tspan>}
        </text>
      </g>
    </g>
  );
};

const DeskScene = ({ projects, skills }: { projects: SceneProject[]; skills: SceneSkills[] }) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const gaze = useGaze(svgRef, GAZE);
  const typed = useTypedLength();
  const { isDarkMode, toggleTheme } = useTheme();
  const found = useDiscoveries();

  const [panel, setPanel] = useState<Panel | null>(null);
  const [line, setLine] = useState(0);
  // Says this instead of his usual lines, until the next one is due.
  const [reply, setReply] = useState<string | null>(null);
  const [showApps, setShowApps] = useState(false);
  const [drag, setDrag] = useState<Drag | null>(null);
  const [wearing, setWearing] = useState(false);
  const [music, setMusic] = useState<Lofi | null>(null);
  const [muted, setMuted] = useState(false);
  const [weather, setWeather] = useState<Weather>(WINTER ? "snow" : "clear");
  const [growth, setGrowth] = useState(0);
  const [pouring, setPouring] = useState(false);
  const [snowball, setSnowball] = useState<{ from: number; id: number } | null>(null);
  // After he gets his chai: he drinks it, enjoys it, and then has an idea.
  const [sip, setSip] = useState<"drinking" | "happy" | null>(null);
  const [car, setCar] = useState<{ x: number; facing: 1 | -1 } | null>(null);
  const [carGrab, setCarGrab] = useState(0);
  const [spilled, setSpilled] = useState(false);

  useReset(pouring, false, setPouring, 1600);
  useReset(snowball, null, setSnowball, 3600);
  useReset(spilled, false, setSpilled, 5000);
  useReset(car, null, setCar, 8000); // back to driving itself

  // Stops the music when the headphones come off or the page goes away.
  useEffect(() => () => music?.stop(), [music]);

  useEffect(() => {
    if (!sip) return undefined;
    const timer = window.setTimeout(
      () => {
        setShowApps(false);
        setSip(sip === "drinking" ? "happy" : null);
        setReply(sip === "drinking" ? "Ahh... now that is chai." : IDEA_LINE);
      },
      sip === "drinking" ? DRINK_MS : HAPPY_MS
    );
    return () => window.clearTimeout(timer);
  }, [sip]);

  const nextLine = useCallback(() => {
    setReply(null);
    setShowApps(false);
    setLine((current) => {
      const next = (current + 1) % LINES.length;
      // He has his music already.
      return wearing && next === MUSIC_LINE ? next + 1 : next;
    });
  }, [wearing]);

  useEffect(() => {
    // The app icons stay until one is picked or something else happens.
    if (showApps) return undefined;
    const timer = window.setTimeout(nextLine, LINE_MS);
    return () => window.clearTimeout(timer);
  }, [line, reply, showApps, nextLine]);

  const say = (text: string) => {
    setShowApps(false);
    setReply(text);
  };

  const open = (next: Panel) => {
    if (next !== "found") discover(next);
    setPanel(next);
  };

  const takeOffHeadphones = () => {
    setWearing(false);
    setMusic(null);
  };

  const give = (item: Item) => {
    if (item === "headphones") {
      discover("headphones");
      setWearing(true);
      if (!music) {
        // Has to start right here, while the browser still counts it as a tap.
        const lofi = startLofi();
        lofi.setMuted(muted);
        setMusic(lofi);
      }
    } else if (item === "chai") {
      discover("chai");
      setSip("drinking");
      say("Sluuurp...");
    } else {
      discover("water");
      setPouring(true);
      setGrowth(Math.min(MAX_GROWTH, growth + 1));
      say(growth + 1 >= MAX_GROWTH ? "It's as tall as my monitor!" : "It was thirsty. Thank you!");
    }
  };

  const dragProps = (item: Item) => ({
    onMove: (dx: number, dy: number) =>
      setDrag({ item, dx: dx * VIEW.width, dy: dy * VIEW.height }),
    onRelease: (x: number, y: number) => {
      setDrag(null);
      const point = { x: VIEW.x + x * VIEW.width, y: VIEW.y + y * VIEW.height };
      if (ITEMS[item].accepts(point)) give(item);
      else if (item === "headphones") takeOffHeadphones();
    },
    onAbort: () => setDrag(null),
    onActivate: () => {
      if (item === "headphones" && wearing) takeOffHeadphones();
      else give(item);
    },
  });

  const drive = (from: number, to: number) => {
    const x = Math.max(-150, Math.min(VIEW.width - CAR.width, to));
    discover("car");
    setCar({ x, facing: x < from ? -1 : 1 });
    // Anything between the old and new place gets run over.
    const { chai } = ITEMS;
    const hit = Math.min(from, x) < chai.x + chai.w && Math.max(from, x) + CAR.width > chai.x;
    if (hit && from !== x && !spilled && sip !== "drinking") {
      setSpilled(true);
      say("Hey! My chai!");
    }
  };

  const onCarKey = (e: KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
    e.preventDefault();
    const x = car ? car.x : leftOf(e.currentTarget) * VIEW.width + 2;
    drive(x, x + (e.key === "ArrowLeft" ? -5 : 5));
  };

  const throwSnowball = (e: MouseEvent<HTMLButtonElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    // From the keyboard there is no position, so take it from the middle.
    const along = e.detail === 0 ? 0.5 : (e.clientX - rect.left) / rect.width;
    discover("snowball");
    setSnowball({ from: WINDOW.x + along * 84, id: e.timeStamp });
    say("Brr! Good throw.");
  };

  const changeWeather = () => {
    const next = NEXT_WEATHER[weather];
    discover("weather");
    setWeather(next);
    say(WEATHER_LINES[next]);
  };

  const draggingHeadphones = drag?.item === "headphones";
  const onHead = wearing && !draggingHeadphones;

  // Worn headphones are picked up from the head, so they follow from there.
  const positionOf = (item: Item) => {
    const home =
      item === "headphones" && wearing ? { x: HEAD.x + 6, y: HEAD.y - 4 } : ITEMS[item];
    const moved = drag?.item === item ? drag : { dx: 0, dy: 0 };
    return `translate(${Math.round(home.x + moved.dx)} ${Math.round(home.y + moved.dy)})`;
  };
  const dragClass = (item: Item) =>
    `scene-hit draggable ${drag?.item === item ? "dragging" : ""}`.trim();

  const { headphones, chai, can } = ITEMS;
  const closePanel = () => setPanel(null);

  return (
    <div className="desk-scene" data-weather={weather}>
      {showApps ? (
        <div className="speech-bubble laptop-apps">
          <p>I built these. Pick one!</p>
          <ul>
            {projects.map(({ id, name }) => (
              <li key={id}>
                <a href={`#project-${id}`} onClick={() => setShowApps(false)}>
                  <AppIcon id={id} />
                  {name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        // Only replies are announced; the changing lines would never stop.
        <p className="speech-bubble" aria-live={reply ? "polite" : "off"}>
          {reply === IDEA_LINE && <IdeaBulb />}
          {reply ?? LINES[line]}
        </p>
      )}

      <svg
        ref={svgRef}
        className="desk-drawing"
        viewBox={`${VIEW.x} ${VIEW.y} ${VIEW.width} ${VIEW.height}`}
        shapeRendering="crispEdges"
        aria-hidden="true"
      >
        <g transform={`translate(${WINDOW.x} ${WINDOW.y})`}>
          <CityWindow weather={weather} />
        </g>
        <g transform={`translate(${SHELF.x} ${SHELF.y})`}>
          <Shelf />
        </g>
        <g transform={`translate(${BOOKS_X} ${SHELF.y})`}>
          <Books />
        </g>
        <g transform={`translate(${HEAD.x} ${HEAD.y})`}>
          <g className="scene-me">
            <PixelBody outfit="hoodie" />
            <PixelHead gaze={gaze} />
            {WINTER && <Scarf />}
            {sip === "drinking" && <DrinkingChai />}
            {sip === "happy" && <HappyFace />}
            {snowball && <SnowyGlasses key={snowball.id} />}
            {onHead && <WornHeadphones />}
          </g>
        </g>
        <Desk />
        <g transform={`translate(${LAMP.x} ${LAMP.y})`}>
          <Lamp />
        </g>
        <Monitor typed={typed} />
        <g transform={`translate(${PLANT.x} ${PLANT.y})`}>
          <Sunflower growth={growth} />
        </g>
        {!onHead && (
          <g transform={positionOf("headphones")}>
            <Headphones />
          </g>
        )}
        <g transform={spilled ? `translate(${chai.x} ${chai.y})` : positionOf("chai")}>
          {spilled && <SpilledChai />}
          {!spilled && sip !== "drinking" && <Chai />}
        </g>
        {/* Wheels on the same line as the lamp and the monitor. */}
        <g transform={`translate(0 ${CAR.y})`}>
          <SportsCar car={car} />
        </g>
        {pouring ? (
          <g transform={`translate(${PLANT.x + 2} ${PLANT.y - 32 - 4 * growth})`}>
            <Pouring />
          </g>
        ) : (
          <g transform={positionOf("can")}>
            <WateringCan />
          </g>
        )}
        {snowball && (
          <g key={snowball.id} transform={`translate(${HEAD.x + 14} ${HEAD.y + 14})`}>
            <rect
              className="snowball"
              style={
                {
                  "--from-x": `${snowball.from - HEAD.x - 14}px`,
                  "--from-y": `${SILL_Y - HEAD.y - 16}px`,
                } as CSSProperties
              }
              width="4"
              height="4"
              fill="#ffffff"
            />
          </g>
        )}
      </svg>

      {WINTER && <PixelSnow config={SCENE_SNOW} className="scene-snow" />}

      {/* Real buttons laid over the drawing, so keyboards can use them too. */}
      <button
        type="button"
        className="scene-hit"
        style={over(BOOKS_X - 2, SHELF.y - 18, 23, 20)}
        onClick={() => open("books")}
        aria-label="Open the books: my education"
        aria-haspopup="dialog"
        title="My education"
      />
      <button
        type="button"
        className="scene-hit"
        style={over(WINDOW.x, WINDOW.y, 84, 78)}
        onClick={changeWeather}
        aria-label="Change the weather outside"
        title="Change the weather"
      />
      <button
        type="button"
        className="scene-hit"
        style={over(WINDOW.x, SILL_Y - 4, 84, 8)}
        onClick={throwSnowball}
        aria-label="Throw a snowball from the window sill"
        title="Throw a snowball"
      />
      <button
        type="button"
        className="scene-hit"
        style={over(LAMP.x, LAMP.y - 1, 31, 39)}
        onClick={() => {
          discover("lamp");
          toggleTheme();
        }}
        aria-label={isDarkMode ? "Turn the lamp off: light mode" : "Turn the lamp on: dark mode"}
        title={isDarkMode ? "Lights off" : "Lights on"}
      />
      <DragButton
        className={`scene-hit draggable ${car ? "" : "car-hit"}`.trim()}
        style={over((car?.x ?? 0) - 2, CAR.y - 3, CAR.width + 4, 10)}
        onPickUp={(left) => {
          const x = left * VIEW.width + 2;
          setCarGrab(x);
          setCar({ x, facing: car?.facing ?? 1 });
        }}
        onMove={(dx) => drive(car?.x ?? carGrab, carGrab + dx * VIEW.width)}
        onRelease={() => {}}
        onAbort={() => {}}
        onActivate={() => {
          discover("car");
          say("Drive it! Arrow keys, or just drag.");
        }}
        onKeyDown={onCarKey}
        aria-label="Toy car: drive it with the left and right arrow keys"
        title="Drive me"
      />
      <button
        type="button"
        className="scene-hit"
        style={over(100, 40, 45, 41)}
        onClick={() => open("terminal")}
        aria-label="Use the terminal"
        aria-haspopup="dialog"
        title="Use the terminal"
      />
      <button
        type="button"
        className="scene-hit"
        style={over(HEAD.x, HEAD.y, 32, 31)}
        onClick={nextLine}
        aria-label="Talk to pixel Meetraj"
      />
      <button
        type="button"
        className="scene-hit"
        style={over(HEAD.x + 1, 65, 30, 16)}
        onClick={() => {
          discover("laptop");
          setReply(null);
          setShowApps(!showApps);
        }}
        aria-label="Open the laptop: my projects"
        aria-expanded={showApps}
        title="My projects"
      />
      <DragButton
        className={dragClass("headphones")}
        style={
          wearing
            ? over(HEAD.x - 3, HEAD.y - 4, 38, 14)
            : over(headphones.x - 3, headphones.y - 3, headphones.w + 6, headphones.h + 6)
        }
        {...dragProps("headphones")}
        aria-label={wearing ? "Take the headphones off" : "Put the headphones on pixel Meetraj"}
        aria-pressed={wearing}
        title={wearing ? "Drag me off" : "Drag me to Meetraj (plays music)"}
      />
      <DragButton
        className={dragClass("chai")}
        style={over(chai.x - 3, chai.y - 6, chai.w + 6, chai.h + 9)}
        {...dragProps("chai")}
        disabled={spilled || sip !== null}
        aria-label="Give pixel Meetraj some chai"
        title="Drag me to Meetraj"
      />
      <DragButton
        className={dragClass("can")}
        style={over(can.x - 1, can.y - 5, can.w + 2, can.h + 5)}
        {...dragProps("can")}
        aria-label="Water the sunflower"
        title="Drag me to the sunflower"
      />

      <div className="desk-controls">
        <button type="button" onClick={() => open("found")} aria-haspopup="dialog">
          {found.length === DISCOVERIES.length
            ? "All found! Open me"
            : `Found ${found.length} of ${DISCOVERIES.length}`}
        </button>
        {wearing && (
          <button
            type="button"
            onClick={() => {
              music?.setMuted(!muted);
              setMuted(!muted);
            }}
          >
            {muted ? "Unmute music" : "Mute music"}
          </button>
        )}
      </div>

      {panel === "books" && <EducationDialog onClose={closePanel} />}
      {panel === "terminal" && (
        <Terminal projects={projects} skills={skills} onClose={closePanel} />
      )}
      {panel === "found" && (
        <FoundDialog found={found} onClose={closePanel} />
      )}
    </div>
  );
};

export default DeskScene;
