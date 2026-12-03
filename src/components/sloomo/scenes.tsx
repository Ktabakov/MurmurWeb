import { clsx } from "clsx";
import { Cloud, Star } from "./moonlit";

/**
 * The drawn background of each section, behind its text: a forest for Pip, a storybook land, a sleeping village, a
 * starry sky. Same ink-outline style as the app's rooms. To use hand-drawn art, replace a scene's <svg> with an <img>
 * (docs/SLOOMO_ART_SWAP.md). The mixer's weather is in `Weather` below.
 */
const INK = "#3a2217";
const MOON = "#f4d58d";
const line = { stroke: INK, strokeWidth: 5, strokeLinejoin: "round" as const, strokeLinecap: "round" as const };

/** A landscape along the bottom edge: 1440 × 360 units, the ground at about 230. Phones see the middle of it. */
function Landscape({ children }: { children: React.ReactNode }) {
  return (
    <svg viewBox="0 0 1440 360" preserveAspectRatio="xMidYMax slice" className="absolute inset-x-0 bottom-0 h-[max(230px,25vw)] w-full overflow-visible">
      {children}
    </svg>
  );
}

const Layer = ({ children }: { children: React.ReactNode }) => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
    {children}
  </div>
);

function RoundTree({ x, y, s = 1, fill = "#3f8f78" }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
      <path d="M-9 4V-60H9V4Z" fill="#8a5a3c" />
      <circle cy="-96" r="52" fill={fill} />
      <path d="M-26-108q10-18 28-18" fill="none" stroke="#fff6e6" strokeOpacity="0.35" />
    </g>
  );
}

function Pine({ x, y, s = 1, fill = "#2f7a5c" }: { x: number; y: number; s?: number; fill?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
      <path d="M-8 4V-30H8V4Z" fill="#8a5a3c" />
      <path d="M0-190 34-134H18L50-82H26L62-24H-62L-26-82H-50L-18-134H-34Z" fill={fill} />
    </g>
  );
}

function Mushroom({ x, y, s = 1, cap = "#ee7a59" }: { x: number; y: number; s?: number; cap?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
      <path d="M-8 2Q-6-14-8-24H8Q6-14 8 2Z" fill="#fff3e0" />
      <path d="M-30-22Q-26-54 0-54T30-22Z" fill={cap} />
      <g fill="#fff3e0" stroke="none">
        <circle cx="-11" cy="-34" r="4.5" />
        <circle cx="9" cy="-41" r="4" />
        <circle cx="14" cy="-29" r="3" />
      </g>
    </g>
  );
}

const Fern = ({ x, y, s = 1 }: { x: number; y: number; s?: number }) => (
  <g transform={`translate(${x} ${y}) scale(${s})`} {...line} fill="#54a57f">
    <path d="M0 4Q-44-4-54-40-14-38 0 4Z" />
    <path d="M0 4Q44-4 54-40 14-38 0 4Z" />
    <path d="M0 4Q-18-34 0-66 18-34 0 4Z" />
  </g>
);

/** Fireflies: [left %, top %, delay s] */
const FIREFLIES = [
  [6, 12, 0], [17, 46, 2.1], [29, 70, 1.2], [41, 9, 3], [47, 55, 0.6], [58, 78, 2.6], [71, 6, 1.6], [88, 64, 0.3], [94, 22, 2.3], [78, 74, 3.4],
];

export function ForestScene() {
  return (
    <Layer>
      {FIREFLIES.map(([left, top, delay]) => (
        <span key={left} className={clsx("sl-firefly", left < 60 && "hidden sm:block")} style={{ left: `${left}%`, top: `${top}%`, animationDelay: `${-delay}s` }} />
      ))}
      <Landscape>
        {/* far trees: shapes only, close to the sky's colour */}
        <path
          fill="#215845"
          d="M0 214 26 130 52 206 84 96 118 202 146 140 172 200 214 78 256 204 288 136 318 208 356 110 392 212 430 150 462 214 506 88 548 218 580 144 610 218 652 104 694 220 728 152 758 222 800 92 842 216 874 138 906 214 946 100 988 208 1020 146 1050 204 1092 82 1134 200 1166 136 1196 198 1236 98 1276 200 1306 142 1336 204 1378 90 1420 206 1440 160V360H0Z"
        />
        <Pine x={92} y={236} s={1.05} />
        <RoundTree x={208} y={240} s={0.95} />
        <Pine x={392} y={250} s={0.72} fill="#3b8a69" />
        <RoundTree x={548} y={250} s={0.78} fill="#54a57f" />
        <Pine x={858} y={246} s={0.86} />
        <RoundTree x={968} y={244} s={0.66} fill="#54a57f" />
        <Pine x={1192} y={232} s={1.1} fill="#3b8a69" />
        <RoundTree x={1330} y={238} s={1.05} />
        <path d="M-10 238Q180 206 420 244T880 240 1450 226V380H-10Z" fill="#2a6c50" {...line} />
        <Fern x={300} y={252} s={0.8} />
        <Mushroom x={664} y={268} s={0.95} />
        <Mushroom x={706} y={272} s={0.62} cap="#f4c24f" />
        <Fern x={778} y={268} s={0.7} />
        <Mushroom x={1084} y={252} s={0.8} cap="#f4c24f" />
        <Fern x={1256} y={248} s={0.85} />
      </Landscape>
    </Layer>
  );
}

/** The stories' own things: Briar Rose's castle, Dickens' street lamp, Alice's rabbit hole and her mushrooms. */
export function StoryScene() {
  return (
    <Layer>
      <Star className="left-[3%] top-[7%] hidden w-7 rotate-12 lg:block" />
      <Star className="right-[6%] top-5 w-8 -rotate-12 lg:right-[5%] lg:top-[10%] lg:w-9" />
      <Star className="left-[46%] top-6 w-5 lg:top-[4%]" />
      <Cloud className="-right-10 top-[34%] w-36 opacity-25 sm:w-52" />
      <Landscape>
        <path d="M-10 214Q150 150 380 200T860 190 1180 202 1450 168V380H-10Z" fill="#48449a" />
        {/* castle */}
        <g {...line} fill="#8d86cf">
          <path d="M196 206V112H326V206Z" />
          <path d="M172 210V86H214V210ZM308 210V86H350V210Z" />
          <path d="M238 116V58H284V116Z" />
          <path d="M164 88 193 34 222 88ZM300 88 329 34 358 88ZM230 60 261 2 292 60Z" fill="#c98fa4" />
          <path d="M244 210V178A17 17 0 0 1 278 178V210Z" fill="#2c2a66" />
          <path d="M186 124V110A7 7 0 0 1 200 110V124ZM322 124V110A7 7 0 0 1 336 110V124ZM254 92V80A7 7 0 0 1 268 80V92Z" fill={MOON} strokeWidth="4" />
        </g>
        <RoundTree x={420} y={226} s={0.6} fill="#5f9a9a" />
        {/* street lamp */}
        <circle cx="742" cy="92" r="74" fill="#ffe7a8" opacity="0.14" />
        <circle cx="742" cy="92" r="42" fill="#ffe7a8" opacity="0.22" />
        <g {...line} fill="#2c2a66">
          <path d="M737 250V122H747V250Z" />
          <path d="M724 70H760L754 120H730Z" fill={MOON} />
          <path d="M718 70 742 50 766 70Z" />
        </g>
        {/* the hollow tree and the rabbit hole */}
        <g {...line}>
          <path d="M1116 244Q1140 180 1126 92L1096 48 1112 42 1144 76 1152 20 1172 22 1176 78 1216 40 1230 52 1196 100Q1192 184 1222 244Z" fill="#a06d4a" />
          <circle cx="1098" cy="42" r="44" fill="#5f9a9a" />
          <circle cx="1234" cy="44" r="46" fill="#5f9a9a" />
          <circle cx="1164" cy="16" r="54" fill="#6fae9f" />
          <path d="M1146 244Q1146 190 1168 190T1192 244Z" fill="#2b1f4a" />
        </g>
        <path d="M-10 236Q210 262 480 236T980 250 1450 222V380H-10Z" fill="#55509f" {...line} />
        <Mushroom x={628} y={262} s={0.8} />
        <Mushroom x={854} y={268} s={1} />
        <Mushroom x={896} y={270} s={0.66} cap="#f4c24f" />
        <Mushroom x={1268} y={254} s={0.9} />
        <Mushroom x={80} y={258} s={0.8} cap="#f4c24f" />
      </Landscape>
    </Layer>
  );
}

function House({ x, y, s = 1, wall, roof, lit = false }: { x: number; y: number; s?: number; wall: string; roof: string; lit?: boolean }) {
  const pane = lit ? MOON : "#1d2145";
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`} {...line}>
      <path d="M26-118V-150H44V-100Z" fill="#a86a5c" />
      <path d="M-54 6V-78H54V6Z" fill={wall} />
      <path d="M-70-74 0-138 70-74Z" fill={roof} />
      <path d="M-12 6V-30A12 12 0 0 1 12-30V6Z" fill="#8a5a3c" />
      <path d="M-42-34V-58H-22V-34ZM22-34V-58H42V-34Z" fill={pane} />
      <path d="M-32-34V-58M32-34V-58" strokeWidth="3" />
    </g>
  );
}

const Zed = ({ x, y, s }: { x: number; y: number; s: number }) => (
  <path
    transform={`translate(${x} ${y}) scale(${s})`}
    d="M-12-14H12L-12 14H12"
    fill="none"
    stroke="#c9d2ff"
    strokeWidth="7"
    strokeLinecap="round"
    strokeLinejoin="round"
  />
);

/** Everyone in the village is asleep; someone is snoring. */
export function VillageScene() {
  return (
    <Layer>
      <svg viewBox="0 0 120 120" className="absolute left-[46%] top-[5%] hidden w-24 -rotate-12 lg:block">
        <path d="M78 12A50 50 0 1 0 108 82 42 42 0 1 1 78 12Z" fill={MOON} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
      </svg>
      <Star className="left-[4%] top-[6%] hidden w-6 lg:block" />
      <Star className="right-[6%] top-6 w-8 rotate-12 lg:top-[5%]" />
      <Cloud className="-left-10 top-[70%] w-36 opacity-20 sm:w-52" />
      <Cloud className="-right-12 top-[44%] w-40 opacity-20 sm:w-56" />
      <Landscape>
        <path d="M-10 190Q200 130 460 182T960 160 1450 186V380H-10Z" fill="#1f2459" />
        <Pine x={70} y={232} s={0.8} fill="#2f5f7a" />
        <House x={196} y={236} s={0.95} wall="#7f86c9" roof="#4d4a9a" />
        <House x={336} y={244} s={0.8} wall="#c98fa4" roof="#6c5fa6" />
        <RoundTree x={448} y={250} s={0.62} fill="#3c7f8c" />
        <House x={610} y={252} s={0.86} wall="#8a9bd6" roof="#3f5fa8" />
        <House x={756} y={252} s={1} wall="#e0b4a2" roof="#8a5a86" lit />
        <g className="sl-snore">
          <Zed x={806} y={84} s={0.8} />
          <Zed x={836} y={50} s={1.05} />
          <Zed x={872} y={14} s={1.3} />
        </g>
        <Pine x={884} y={250} s={0.66} fill="#2f5f7a" />
        <House x={1050} y={240} s={0.8} wall="#7f86c9" roof="#6c5fa6" />
        <RoundTree x={1150} y={238} s={0.7} fill="#3c7f8c" />
        <House x={1272} y={232} s={1} wall="#c98fa4" roof="#4d4a9a" />
        <Pine x={1392} y={230} s={0.9} fill="#2f5f7a" />
        <path d="M-10 238Q240 214 520 248T1040 240 1450 224V380H-10Z" fill="#353a86" {...line} />
      </Landscape>
    </Layer>
  );
}

/** The quiet part of the night, behind prices and questions: stars at the edges, the first clouds at the bottom. */
export function SkyScene() {
  return (
    <Layer>
      <Star className="left-[2%] top-[4%] hidden w-6 rotate-12 lg:block" />
      <Star className="right-[5%] top-4 w-8 lg:right-[3%] lg:top-[3%]" />
      <Star className="left-[30%] top-[33%] hidden w-7 -rotate-12 lg:block" />
      <Star className="left-[6%] top-[52%] hidden w-9 rotate-6 lg:block" />
      <Star className="left-[24%] top-[66%] hidden w-5 lg:block" />
      <Star className="left-[12%] top-[78%] hidden w-7 rotate-12 lg:block" />
      <Cloud className="bottom-4 left-[10%] w-28 sm:bottom-10 sm:left-[16%] sm:w-52" fill="#6a68ad" />
      <Cloud className="-right-8 bottom-10 w-32 sm:bottom-16 sm:w-52" fill="#55549c" />
    </Layer>
  );
}

/** The mixer's weather: as much rain, sparks and sea as the sliders say, moving only while the sound plays. */
export function Weather({ rain, fire, ocean, moving }: { rain: number; fire: number; ocean: number; moving: boolean }) {
  return (
    <div aria-hidden="true" className={clsx("sl-weather pointer-events-none absolute inset-0 overflow-hidden", moving && "sl-weather-on")}>
      <div className="sl-weather-fade absolute inset-0" style={{ opacity: rain }}>
        <Cloud className="-left-10 top-0 w-24 opacity-40 sm:top-2 sm:w-64" fill="#a9ccd6" />
        <Cloud className="left-[44%] top-8 hidden w-48 opacity-30 sm:block" fill="#a9ccd6" />
        <Cloud className="-right-8 top-1 w-28 opacity-40 sm:-right-12 sm:top-0 sm:w-72" fill="#a9ccd6" />
        <div className="sl-rain" />
      </div>
      <div className="sl-weather-fade sl-fire-glow absolute inset-0" style={{ opacity: fire }}>
        <div className="sl-sparks" />
      </div>
      <div className="sl-sea" style={{ transform: `translateY(${Math.round((1 - ocean) * 100)}%)`, opacity: ocean > 0 ? 1 : 0 }}>
        <svg viewBox="0 0 2880 360" preserveAspectRatio="none" className="sl-wave sl-wave-back">
          <path d="M0 60Q120 10 240 60T480 60 720 60 960 60 1200 60 1440 60 1680 60 1920 60 2160 60 2400 60 2640 60 2880 60V380H0Z" fill="#2a59b5" stroke={INK} strokeWidth="4" vectorEffect="non-scaling-stroke" />
        </svg>
        <svg viewBox="0 0 2880 360" preserveAspectRatio="none" className="sl-wave sl-wave-front">
          <path d="M0 130Q120 180 240 130T480 130 720 130 960 130 1200 130 1440 130 1680 130 1920 130 2160 130 2400 130 2640 130 2880 130V380H0Z" fill="#214a9c" stroke={INK} strokeWidth="4" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>
    </div>
  );
}
