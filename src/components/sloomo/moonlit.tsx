import { clsx } from "clsx";

/**
 * The page's scenery, drawn like the App Store screenshots ("Moonlit panorama"): ink outlines, round clouds, a big
 * moon, hills. Each piece is one component, so hand-drawn art can replace it here without touching the page
 * (docs/SLOOMO_ART_SWAP.md). All of it is decoration and hidden from screen readers.
 */
const INK = "#3a2217";
const MOON = "#f4d58d";

type Piece = { className?: string; style?: React.CSSProperties };

export function Moon({ className, style }: Piece) {
  return (
    <svg viewBox="0 0 400 400" aria-hidden="true" className={clsx("pointer-events-none absolute", className)} style={style}>
      <circle cx="200" cy="200" r="194" fill={MOON} stroke={INK} strokeWidth="6" />
      <g fill="#e9c271">
        <circle cx="122" cy="140" r="30" />
        <circle cx="282" cy="112" r="19" />
        <circle cx="262" cy="276" r="25" />
        <circle cx="88" cy="248" r="13" />
      </g>
    </svg>
  );
}

const PUFFS = [
  [-100, 15, 55], [-45, -25, 70], [25, -40, 80], [95, -5, 60], [145, 25, 42], [40, 30, 55], [-40, 35, 50],
] as const;

export function Cloud({ className, style, fill = "#f6e9f4" }: Piece & { fill?: string }) {
  const shape = (
    <>
      {PUFFS.map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} />)}
      <rect x={-135} y={10} width={300} height={72} rx={30} />
    </>
  );
  return (
    <svg viewBox="-166 -131 364 232" aria-hidden="true" className={clsx("pointer-events-none absolute", className)} style={style}>
      <g fill={INK} stroke={INK} strokeWidth="14">{shape}</g>
      <g fill={fill}>{shape}</g>
    </svg>
  );
}

export function Star({ className, style }: Piece) {
  return (
    <svg viewBox="-12 -12 24 24" aria-hidden="true" className={clsx("pointer-events-none absolute", className)} style={style}>
      <path
        d="M0-10 3-3.6 9.5-3.1 4.6 1.3 5.9 8.1 0 4.7-5.9 8.1-4.6 1.3-9.5-3.1-3-3.6Z"
        fill={MOON}
        stroke={INK}
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Tree({ className, style }: Piece) {
  return (
    <svg viewBox="0 0 100 150" aria-hidden="true" className={clsx("pointer-events-none absolute", className)} style={style}>
      <rect x="43" y="78" width="14" height="80" rx="5" fill="#8a5a3c" stroke={INK} strokeWidth="5" />
      <circle cx="50" cy="48" r="43" fill="#3f8f78" stroke={INK} strokeWidth="6" />
    </svg>
  );
}

const RIDGES = {
  a: "M-20 74C150 22 330 12 540 44S940 112 1130 72 1380 28 1460 46",
  b: "M-20 34C130 62 300 104 520 86S850 18 1060 26 1340 88 1460 70",
  c: "M-20 60C220 108 390 70 610 40S1010 30 1180 62 1370 92 1460 58",
} as const;

/** One hill line across the page. `fill` is the colour of the ground below it. */
export function Hill({ shape = "a", fill, className }: { shape?: keyof typeof RIDGES; fill: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 1440 130"
      preserveAspectRatio="none"
      aria-hidden="true"
      className={clsx("sl-hill pointer-events-none absolute inset-x-0 block w-full", className)}
    >
      <path d={`${RIDGES[shape]}V180H-20Z`} style={{ fill }} stroke={INK} strokeWidth="4" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

/** A full-width band in one scene colour; its top edge is a hill that overlaps the band above. */
export function Band({
  color,
  shape,
  id,
  className,
  style,
  labelledBy,
  scene,
  children,
}: {
  color?: string;
  shape?: keyof typeof RIDGES;
  id?: string;
  className?: string;
  style?: React.CSSProperties;
  labelledBy?: string;
  /** The drawn background (scenes.tsx). */
  scene?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      className="sl-band relative scroll-mt-4"
      style={{ ...(color ? { "--band": color } : {}), ...style } as React.CSSProperties}
    >
      <Hill shape={shape} fill="var(--band)" className="bottom-[calc(100%-2px)] h-14 sm:h-24 lg:h-32" />
      <div aria-hidden="true" className="sl-stars pointer-events-none absolute inset-0 opacity-60" />
      {scene}
      <div className={clsx("page-shell relative", className)}>{children}</div>
    </section>
  );
}
