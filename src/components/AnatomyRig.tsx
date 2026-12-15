import * as React from "react";
import { COPY } from "@/data/i18n";
import { useLanguage } from "@/context/LanguageContext";
import { Badge } from "@/components/ui/badge";

/* -------------------------------------------------------------------------- */
/*  Isometric Projection & Solid Geometry Kit (adapted from anatomy/iso-kit)  */
/* -------------------------------------------------------------------------- */

type Flat = [number, number];
type Point3 = [number, number, number];
type Plane = [number, number];
type Tone = "hi" | "mid" | "lo" | "faint";

interface Projection {
  origin: Flat;
  scale: number;
  azimuth: number;
  elevation: number;
}

interface Plan {
  x: number;
  y: number;
  w: number;
  d: number;
  r: number;
}

interface SolidPaths {
  fill: string;
  outline: string;
  crease: string;
  top: string;
  shades: string[];
  bevel?: string;
}

const RADIANS = Math.PI / 180;
const UNIT = Math.sqrt(1.6);
const SHADES = 4;
const DEFAULT_AZIMUTH = 42;
const DEFAULT_ELEVATION = 30;

function cameraOf(p: Projection) {
  const a = p.azimuth * RADIANS;
  const e = p.elevation * RADIANS;
  return {
    sinA: Math.sin(a),
    cosA: Math.cos(a),
    sinE: Math.sin(e),
    cosE: Math.cos(e),
    k: p.scale * UNIT,
  };
}

function iso([x, y, z]: Point3, p: Projection): Flat {
  const { origin } = p;
  const { sinA, cosA, sinE, cosE, k } = cameraOf(p);
  return [
    origin[0] + (x * sinA - y * cosA) * k,
    origin[1] + ((x * cosA + y * sinA) * sinE - z * cosE) * k,
  ];
}

function towardViewer(p: Projection): Plane {
  const { sinA, cosA } = cameraOf(p);
  return [cosA, sinA];
}

function depthOf([x, y, z]: Point3, p: Projection): number {
  const { sinA, cosA, sinE, cosE } = cameraOf(p);
  return (x * cosA + y * sinA) * cosE + z * sinE;
}

function axisVector(p: Projection, [dx, dy, dz]: Point3): Flat {
  const o = iso([0, 0, 0], p);
  const m = iso([dx, dy, dz], p);
  return [m[0] - o[0], m[1] - o[1]];
}

const tenth = (v: number) => {
  const text = (Math.round(v * 10) / 10).toFixed(1).replace(/\.0$/, "");
  return text === "-0" ? "0" : text;
};

function pathOf(points: Flat[], closed = false): string {
  if (!points.length) return "";
  return (
    points
      .map(([x, y], i) => `${i ? "L" : "M"}${tenth(x)} ${tenth(y)}`)
      .join("") + (closed ? "Z" : "")
  );
}

function roundedPlan({ x, y, w, d, r }: Plan, steps = 6): Plane[] {
  const radius = Math.max(0, Math.min(r, w / 2, d / 2));
  const corners: [number, number, number][] = [
    [x + w - radius, y + radius, -90],
    [x + w - radius, y + d - radius, 0],
    [x + radius, y + d - radius, 90],
    [x + radius, y + radius, 180],
  ];
  const out: Plane[] = [];
  for (const [cx, cy, start] of corners) {
    const count = radius > 0 ? steps : 0;
    for (let s = 0; s <= count; s++) {
      const ang = (start + (count ? (90 * s) / count : 45)) * RADIANS;
      out.push([cx + radius * Math.cos(ang), cy + radius * Math.sin(ang)]);
    }
  }
  return out;
}

function signedArea(points: Plane[] | Flat[]): number {
  let area = 0;
  for (let i = 0; i < points.length; i++) {
    const [ax, ay] = points[i];
    const [bx, by] = points[(i + 1) % points.length];
    area += ax * by - bx * ay;
  }
  return area / 2;
}

const oriented = (points: Flat[]) =>
  signedArea(points) < 0 ? [...points].reverse() : points;

function convexHull(points: Flat[]): Flat[] {
  const sorted = [...points].sort((a, b) => a[0] - b[0] || a[1] - b[1]);
  if (sorted.length < 3) return sorted;
  const cross = (o: Flat, a: Flat, b: Flat) =>
    (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]);
  const lower: Flat[] = [];
  for (const pt of sorted) {
    while (
      lower.length >= 2 &&
      cross(lower[lower.length - 2], lower[lower.length - 1], pt) <= 0
    ) {
      lower.pop();
    }
    lower.push(pt);
  }
  const upper: Flat[] = [];
  for (let i = sorted.length - 1; i >= 0; i--) {
    const pt = sorted[i];
    while (
      upper.length >= 2 &&
      cross(upper[upper.length - 2], upper[upper.length - 1], pt) <= 0
    ) {
      upper.pop();
    }
    upper.push(pt);
  }
  return [...lower.slice(0, -1), ...upper.slice(0, -1)];
}

function runsOf(flags: boolean[], want: boolean): number[][] {
  const count = flags.length;
  const runs: number[][] = [];
  const start = flags.findIndex(
    (flag, idx) => flag !== flags[(idx + count - 1) % count]
  );
  if (start < 0) {
    return flags[0] === want
      ? [Array.from({ length: count + 1 }, (_, i) => i % count)]
      : [];
  }
  let run: number[] | null = null;
  for (let s = 0; s < count; s++) {
    const i = (start + s) % count;
    if (flags[i] === want) {
      if (!run) run = [i];
      run.push((i + 1) % count);
    } else if (run) {
      runs.push(run);
      run = null;
    }
  }
  if (run) runs.push(run);
  return runs;
}

function extrude(
  ring: Plane[],
  z: number,
  height: number,
  p: Projection,
  bevel = 0
): SolidPaths {
  const count = ring.length;
  const counter = signedArea(ring) > 0;
  const [vx, vy] = towardViewer(p);
  const { sinA, cosA } = cameraOf(p);

  const normals = ring.map(([ax, ay], i) => {
    const [bx, by] = ring[(i + 1) % count];
    const dx = bx - ax;
    const dy = by - ay;
    const len = Math.hypot(dx, dy) || 1;
    return (counter ? [dy / len, -dx / len] : [-dy / len, dx / len]) as Plane;
  });

  const facing = normals.map(([nx, ny]) => nx * vx + ny * vy > 1e-9);
  const top = ring.map(([x, y]) => iso([x, y, z + height], p));
  const bottom = ring.map(([x, y]) => iso([x, y, z], p));

  const outline: string[] = [];
  const crease: string[] = [];

  for (const run of runsOf(facing, false)) {
    outline.push(pathOf(run.map((i) => top[i])));
  }
  for (const run of runsOf(facing, true)) {
    crease.push(pathOf(run.map((i) => top[i])));
    if (height > 0) outline.push(pathOf(run.map((i) => bottom[i])));
  }
  if (height > 0) {
    for (let i = 0; i < count; i++) {
      if (facing[(i + count - 1) % count] !== facing[i]) {
        outline.push(pathOf([top[i], bottom[i]]));
      }
    }
  }

  const fill = pathOf(convexHull([...top, ...bottom]), true);

  const buckets: string[][] = Array.from({ length: SHADES }, () => []);
  if (height > 0) {
    const [lx, ly] = [-sinA, cosA];
    for (let i = 0; i < count; i++) {
      if (!facing[i]) continue;
      const [nx, ny] = normals[i];
      const lit = (nx * lx + ny * ly + 1) / 2;
      const shade = Math.min(SHADES - 1, Math.max(0, Math.floor(lit * SHADES)));
      const next = (i + 1) % count;
      buckets[shade].push(
        pathOf(oriented([top[i], top[next], bottom[next], bottom[i]]), true)
      );
    }
  }

  let bevelPath: string | undefined;
  if (bevel > 0) {
    const inset = ring.map(([x, y], i) => {
      const [ax, ay] = normals[(i + count - 1) % count];
      const [bx, by2] = normals[i];
      const mx = ax + bx;
      const my = ay + by2;
      const len = Math.hypot(mx, my) || 1;
      return [x - (mx / len) * bevel, y - (my / len) * bevel] as Plane;
    });
    const insetTop = inset.map(([x, y]) => iso([x, y, z + height], p));
    bevelPath = runsOf(facing, true)
      .map((run) =>
        pathOf([
          top[run[0]],
          ...run.slice(1, -1).map((i) => insetTop[i]),
          top[run[run.length - 1]],
        ])
      )
      .join("");
  }

  return {
    fill,
    outline: outline.join(""),
    crease: crease.join(""),
    top: pathOf(oriented(top), true),
    shades: buckets.map((b) => b.join("")),
    bevel: bevelPath,
  };
}

function slabOf(
  plan: Plan,
  z: number,
  height: number,
  p: Projection,
  steps = 6,
  bevel = 0
): SolidPaths {
  return extrude(roundedPlan(plan, steps), z, height, p, bevel);
}

function circleRing(cx: number, cy: number, radius: number, steps = 28): Plane[] {
  return Array.from({ length: steps }, (_, i) => {
    const ang = (i / steps) * Math.PI * 2;
    return [cx + radius * Math.cos(ang), cy + radius * Math.sin(ang)] as Plane;
  });
}

function cylinderOf(
  cx: number,
  cy: number,
  radius: number,
  z: number,
  height: number,
  p: Projection,
  steps = 28,
  bevel = 0
): SolidPaths {
  return extrude(circleRing(cx, cy, radius, steps), z, height, p, bevel);
}

const insetPlan = ({ x, y, w, d, r }: Plan, by: number): Plan => ({
  x: x + by,
  y: y + by,
  w: w - by * 2,
  d: d - by * 2,
  r: Math.max(0, r - by),
});

function planOutline(plan: Plan, z: number, p: Projection, steps = 6): string {
  return pathOf(
    roundedPlan(plan, steps).map(([x, y]) => iso([x, y, z], p)),
    true
  );
}

function lineOnTop(from: Plane, to: Plane, z: number, p: Projection): string {
  return pathOf([iso([from[0], from[1], z], p), iso([to[0], to[1], z], p)]);
}

function segment3(from: Point3, to: Point3, p: Projection): string {
  return pathOf([iso(from, p), iso(to, p)]);
}

function ringOnTop(
  cx: number,
  cy: number,
  radius: number,
  z: number,
  p: Projection,
  steps = 24
): string {
  return pathOf(
    circleRing(cx, cy, radius, steps).map(([x, y]) => iso([x, y, z], p)),
    true
  );
}

function cornersOf({ x, y, w, d }: Plan, inset = 0): Plane[] {
  return [
    [x + inset, y + inset],
    [x + w - inset, y + inset],
    [x + inset, y + d - inset],
    [x + w - inset, y + d - inset],
  ];
}

function boxCorners({ x, y, w, d }: Plan, z0: number, z1: number): Point3[] {
  const out: Point3[] = [];
  for (const px of [x, x + w]) {
    for (const py of [y, y + d]) {
      for (const z of [z0, z1]) out.push([px, py, z]);
    }
  }
  return out;
}

function knurlOf(
  cx: number,
  cy: number,
  radius: number,
  z0: number,
  z1: number,
  count: number,
  p: Projection,
  inset = 0.4
): string {
  const [vx, vy] = towardViewer(p);
  const lines: string[] = [];
  for (let i = 0; i < count; i++) {
    const ang = (i / count) * Math.PI * 2;
    const nx = Math.cos(ang);
    const ny = Math.sin(ang);
    if (nx * vx + ny * vy < 0.15) continue;
    lines.push(
      segment3(
        [cx + radius * nx, cy + radius * ny, z0 + inset],
        [cx + radius * nx, cy + radius * ny, z1 - inset],
        p
      )
    );
  }
  return lines.join("");
}

function sideArc(
  cx: number,
  cy: number,
  radius: number,
  z: number,
  p: Projection,
  steps = 20
): string {
  const [vx, vy] = towardViewer(p);
  const facing = Math.atan2(vy, vx);
  const pts: Flat[] = [];
  for (let s = 0; s <= steps; s++) {
    const ang = facing - Math.PI / 2 + (s / steps) * Math.PI;
    pts.push(
      iso([cx + radius * Math.cos(ang), cy + radius * Math.sin(ang), z], p)
    );
  }
  return pathOf(pts);
}

function sideSeam(plan: Plan, z: number, p: Projection, steps = 6): string {
  const ring = roundedPlan(plan, steps);
  const count = ring.length;
  const counter = signedArea(ring) > 0;
  const [vx, vy] = towardViewer(p);
  const facing = ring.map(([ax, ay], i) => {
    const [bx, by] = ring[(i + 1) % count];
    const dx = bx - ax;
    const dy = by - ay;
    const [nx, ny] = counter ? [dy, -dx] : [-dy, dx];
    return nx * vx + ny * vy > 1e-9;
  });
  return runsOf(facing, true)
    .map((run) =>
      pathOf(run.map((idx) => iso([ring[idx][0], ring[idx][1], z], p)))
    )
    .join("");
}

function topTicks(
  from: number,
  to: number,
  step: number,
  every: number,
  edge: number,
  z: number,
  lengths: [number, number],
  p: Projection
) {
  const minor: string[] = [];
  const major: string[] = [];
  const first = Math.ceil(from / step) * step;
  for (
    let at = first, idx = Math.round(first / step);
    at <= to + 1e-9;
    at += step, idx++
  ) {
    const big = idx % every === 0;
    const len = big ? lengths[1] : lengths[0];
    (big ? major : minor).push(
      lineOnTop([at, edge], [at, edge + len], z, p)
    );
  }
  return { minor: minor.join(""), major: major.join("") };
}

function topMatrix(at: Plane, z: number, p: Projection): string {
  const o = iso([at[0], at[1], z], p);
  const px = iso([at[0] + 1, at[1], z], p);
  const py = iso([at[0], at[1] + 1, z], p);
  const ux = px[0] - o[0];
  const uy = px[1] - o[1];
  const vx = py[0] - o[0];
  const vy = py[1] - o[1];
  const r = (n: number) => Math.round(n * 1000) / 1000;
  return `matrix(${r(ux)} ${r(uy)} ${r(vx)} ${r(vy)} ${r(o[0])} ${r(o[1])})`;
}

function fitProjection(
  points: Point3[],
  width: number,
  height: number,
  pad = 24,
  headroom = 10
): Projection {
  const unit: Projection = {
    origin: [0, 0],
    scale: 1,
    azimuth: DEFAULT_AZIMUTH,
    elevation: DEFAULT_ELEVATION,
  };
  const flat = points.map((pt) => iso(pt, unit));
  const xs = flat.map(([x]) => x);
  const ys = flat.map(([, y]) => y);
  const left = Math.min(...xs);
  const right = Math.max(...xs);
  const up = Math.min(...ys);
  const down = Math.max(...ys);
  const scale = Math.min(
    (width - pad * 2) / (right - left),
    (height - pad * 2 - headroom) / (down - up)
  );
  return {
    origin: [
      width / 2 - ((left + right) / 2) * scale,
      headroom + (height - headroom) / 2 - ((up + down) / 2) * scale,
    ],
    scale,
    azimuth: DEFAULT_AZIMUTH,
    elevation: DEFAULT_ELEVATION,
  };
}

/* -------------------------------------------------------------------------- */
/*  React SVG Part Primitives                                                 */
/* -------------------------------------------------------------------------- */

function Solid({
  paths,
  tone = "hi",
  crease = "faint",
  halo = false,
  lit = false,
  inner,
}: {
  paths: SolidPaths;
  tone?: Tone | "lit";
  crease?: Tone | "none";
  halo?: boolean;
  lit?: boolean;
  inner?: React.ReactNode;
}) {
  return (
    <g className="iso-solid" data-lit={lit ? "" : undefined}>
      {halo && <path className="iso-halo" d={paths.fill} />}
      <path className="iso-fill" d={paths.fill} />
      {paths.shades.map(
        (d, idx) =>
          d && (
            <path
              key={idx}
              className="iso-shade"
              data-shade={idx}
              d={d}
            />
          )
      )}
      <path className="iso-top" d={paths.top} />
      {crease !== "none" && paths.crease && (
        <path
          className="iso-line iso-crease"
          data-tone={crease}
          d={paths.crease}
        />
      )}
      {crease !== "none" && paths.bevel && (
        <path
          className="iso-line iso-bevel"
          data-tone={crease}
          d={paths.bevel}
        />
      )}
      {inner}
      <path className="iso-line iso-edge" data-tone={tone} d={paths.outline} />
    </g>
  );
}

function Wire({
  pts,
  tone = "mid",
  ends = "both",
  size = 1.15,
}: {
  pts: Flat[];
  tone?: Tone | "lit";
  ends?: "both" | "from" | "to" | "none";
  size?: number;
}) {
  if (pts.length < 2) return null;
  const from = pts[0];
  const to = pts[pts.length - 1];
  return (
    <g className="iso-wire" data-tone={tone}>
      <path className="iso-line" data-tone={tone} d={pathOf(pts)} />
      {(ends === "both" || ends === "from") && (
        <circle
          className="iso-wire-end"
          cx={tenth(from[0])}
          cy={tenth(from[1])}
          r={size}
        />
      )}
      {(ends === "both" || ends === "to") && (
        <circle
          className="iso-wire-end"
          cx={tenth(to[0])}
          cy={tenth(to[1])}
          r={size}
        />
      )}
    </g>
  );
}

/* -------------------------------------------------------------------------- */
/*  4-Tier Engineering Stack Rig Geometry & Domain Model                      */
/* -------------------------------------------------------------------------- */

export type TierId = "infra" | "messaging" | "surfaces" | "ai";

interface TierSpec {
  id: TierId;
  code: string;
  tierIndex: number;
  copyLayerIndex: number;
  baseZ: number;
  plateHeight: number;
  labelEn: string;
  labelId: string;
  detailEn?: string;
  detailId?: string;
  extraExamples?: string[];
  stackTags: string[];
  stamp: string;
  telemetryUnit: string;
}

const TIERS: TierSpec[] = [
  {
    id: "infra",
    code: "LAYER 00",
    tierIndex: 0,
    copyLayerIndex: 2, // Storage & Isolation
    baseZ: 6,
    plateHeight: 11,
    labelEn: "Infrastructure & Auth",
    labelId: "Infrastruktur & Auth",
    extraExamples: ["Tritera Sales Order"],
    stackTags: [
      "Supabase PostgreSQL RLS",
      "Apps Script LockService",
      "Netlify Functions",
    ],
    stamp: "INFRA·RLS",
    telemetryUnit: "3 ISOLATION GATES",
  },
  {
    id: "messaging",
    code: "LAYER 01",
    tierIndex: 1,
    copyLayerIndex: 3, // Payments & Messaging
    baseZ: 34,
    plateHeight: 11,
    labelEn: "Payments & Messaging",
    labelId: "Pembayaran & Pesan",
    stackTags: ["Xendit Triple-Sync", "Midtrans Snap", "WhatsApp / Fonnte"],
    stamp: "PAY·MSG",
    telemetryUnit: "3 RELAY CHANNELS",
  },
  {
    id: "surfaces",
    code: "LAYER 02",
    tierIndex: 2,
    copyLayerIndex: 0, // Client Surface
    baseZ: 62,
    plateHeight: 11,
    labelEn: "Client Surfaces",
    labelId: "Antarmuka Klien",
    extraExamples: ["EmmeDigital Agency"],
    stackTags: ["Jetpack Compose", "React / Three.js", "Vanilla SPA"],
    stamp: "UI·SURFACE",
    telemetryUnit: "3 RUNTIME TARGETS",
  },
  {
    id: "ai",
    code: "LAYER 03",
    tierIndex: 3,
    copyLayerIndex: 1, // Serverless & Edge Logic
    baseZ: 90,
    plateHeight: 10,
    labelEn: "AI & 3D Tooling",
    labelId: "Perkakas AI & 3D",
    detailEn:
      "Stock-grounded EmmeBot CS via Groq Llama 3.3 70B with Gemini failover and two-layer anti-injection guardrails, paired with local Blender MCP scene tooling and edge orchestration.",
    detailId:
      "Asisten EmmeBot berbasis stok nyata via Groq Llama 3.3 70B dengan failover Gemini dan pengaman anti-injection dua lapis, serta eksplorasi alur kerja Blender MCP dan orkestrasi edge.",
    extraExamples: ["EmmeShop", "Blender MCP Lab"],
    stackTags: ["Groq Llama 3.3 / Gemini", "Blender MCP", "Anti-Injection Guard"],
    stamp: "AI·3D",
    telemetryUnit: "2 COPROCESSOR CORES",
  },
];

// Target vertical separation offsets (world z units) per active selection.
// Ensures lower layers stay grounded and upper layers clear the selected tier
// so no tier ever intersects or clips another during motion.
const LIFT_OFFSETS: Record<TierId | "rest", [number, number, number, number]> = {
  rest: [0, 0, 0, 0],
  infra: [4, 18, 18, 18],
  messaging: [0, 10, 22, 22],
  surfaces: [0, 0, 12, 24],
  ai: [0, 0, 0, 14],
};

const SVG_W = 620;
const SVG_H = 420;
const PLATE: Plan = { x: -102, y: -74, w: 204, d: 148, r: 8 };
const TRAY: Plan = { x: -70, y: -46, w: 140, d: 92, r: 5 };
const TOP_TRAY: Plan = { x: -64, y: -42, w: 128, d: 84, r: 5 };

const RIG_GEO = (() => {
  const P = fitProjection(
    [
      ...boxCorners(PLATE, -18, 134),
      [-104, -74, 134],
      [104, 74, -18],
    ],
    SVG_W,
    SVG_H,
    24,
    8
  );

  // Base chassis
  const byDepth = (pts: Plane[]) =>
    [...pts].sort(
      (a, b) => depthOf([a[0], a[1], 0], P) - depthOf([b[0], b[1], 0], P)
    );
  const feetCoords = byDepth(cornersOf(PLATE, 18));
  const feet = feetCoords.map(([x, y]) => ({
    flange: cylinderOf(x, y, 7.5, -18, 1.8, P, 24),
    body: cylinderOf(x, y, 5.6, -16.2, 4.2, P, 24),
  }));

  const baseSlab = slabOf(PLATE, -12, 12, P, 6, 1.6);
  const baseGroove = planOutline(insetPlan(PLATE, 5), 0, P, 6);
  const baseScrews = cornersOf(PLATE, 10).map(([x, y]) => ({
    ring: ringOnTop(x, y, 2.2, 0, P, 16),
    center: iso([x, y, 0], P),
  }));

  // Front ruler strip on base plate
  const rulerPlan: Plan = { x: -68, y: 54, w: 112, d: 8, r: 1.5 };
  const rulerSlab = slabOf(rulerPlan, 0, 0.8, P, 3);
  const rulerTicks = topTicks(-62, 38, 5, 5, 54.6, 0.8, [2.1, 3.8], P);

  // Front-right label plate
  const labelPlan: Plan = { x: 52, y: 51, w: 40, d: 14, r: 2 };
  const labelSlab = slabOf(labelPlan, 0, 0.9, P, 3);
  const labelInset = planOutline(insetPlan(labelPlan, 1.6), 0.9, P, 3);
  const labelLines = [
    lineOnTop([57, 55.2], [84, 55.2], 0.9, P),
    lineOnTop([57, 58.2], [79, 58.2], 0.9, P),
    lineOnTop([57, 61.2], [72, 61.2], 0.9, P),
  ];
  const labelRivets = [
    iso([54.5, 53.5, 0.9], P),
    iso([89.5, 62.5, 0.9], P),
  ];

  // Rear guide gantry (strictly at y = -58..-60, behind TRAY y >= -46)
  const guidePosts = [-44, 44].map((x) => ({
    collar: cylinderOf(x, -58, 5.4, 0, 4.5, P, 24),
    shaft: cylinderOf(x, -58, 3.3, 4.5, 118, P, 22),
    rings: TIERS.map((t) => sideArc(x, -58, 3.3, t.baseZ, P, 16)),
    cap: cylinderOf(x, -58, 4.4, 122.5, 3.5, P, 22, 0.6),
    capKnurl: knurlOf(x, -58, 4.4, 122.5, 126, 18, P),
  }));

  // Rear vertical telemetry bus spine at x = -10..10, y = -61..-53
  const spinePlan: Plan = { x: -11, y: -62, w: 22, d: 9, r: 2 };
  const spineSlab = slabOf(spinePlan, 0, 118, P, 4, 0.6);
  const spineTraces = [-4, 0, 4].map((dx) =>
    segment3([dx, -53, 4], [dx, -53, 114], P)
  );
  const spinePorts = TIERS.map((t) => iso([0, -53, t.baseZ + 5], P));

  // Shared helper for rear bracket sleeves that tie each tray to the guide posts
  const rearLugsFor = (z: number, h: number) =>
    [-44, 44].map((x) =>
      slabOf({ x: x - 6.5, y: -54, w: 13, d: 10, r: 2 }, z + 1, h - 2, P, 3, 0.4)
    );

  // Tier 0: Infra (z = 6..17)
  const t0 = TIERS[0];
  const t0Lugs = rearLugsFor(t0.baseZ, t0.plateHeight);
  const t0Deck = slabOf(TRAY, t0.baseZ, t0.plateHeight, P, 5, 1.1);
  const t0Seam = sideSeam(TRAY, t0.baseZ + 5.5, P, 5);
  const t0Blades = [-36, -6, 24].map((bx) =>
    slabOf(
      { x: bx, y: -26, w: 20, d: 44, r: 2.5 },
      t0.baseZ + t0.plateHeight,
      5.5,
      P,
      4,
      0.6
    )
  );
  const t0BladeLines = [-36, -6, 24].map((bx) =>
    lineOnTop(
      [bx + 4, -18],
      [bx + 16, -18],
      t0.baseZ + t0.plateHeight + 5.5,
      P
    )
  );
  const t0Lock = cylinderOf(-52, 24, 6.2, t0.baseZ + t0.plateHeight, 5, P, 24, 0.5);
  const t0LockKnurl = knurlOf(
    -52,
    24,
    6.2,
    t0.baseZ + t0.plateHeight,
    t0.baseZ + t0.plateHeight + 5,
    22,
    P
  );
  const t0LockPtr = lineOnTop(
    [-55, 24],
    [-48.5, 24],
    t0.baseZ + t0.plateHeight + 5,
    P
  );
  const t0BusTerm = slabOf(
    { x: 48, y: 8, w: 14, d: 24, r: 2 },
    t0.baseZ + t0.plateHeight,
    3.5,
    P,
    3,
    0.4
  );
  const t0Wire = [
    iso([44, -4, t0.baseZ + t0.plateHeight + 2], P),
    iso([55, -4, t0.baseZ + t0.plateHeight + 2], P),
    iso([55, 8, t0.baseZ + t0.plateHeight + 2], P),
  ];
  const t0Stamp = topMatrix([-60, 38], t0.baseZ + t0.plateHeight + 0.1, P);

  // Tier 1: Messaging & Payments (z = 34..45)
  const t1 = TIERS[1];
  const t1Lugs = rearLugsFor(t1.baseZ, t1.plateHeight);
  const t1Deck = slabOf(TRAY, t1.baseZ, t1.plateHeight, P, 5, 1.1);
  const t1Seam = sideSeam(TRAY, t1.baseZ + 5.5, P, 5);
  const t1Canisters = [-34, -2, 30].map((cx) => ({
    body: cylinderOf(cx, -10, 11, t1.baseZ + t1.plateHeight, 8.5, P, 26, 0.6),
    seam: sideArc(cx, -10, 11, t1.baseZ + t1.plateHeight + 4.2, P, 18),
    ring: ringOnTop(cx, -10, 7.2, t1.baseZ + t1.plateHeight + 8.5, P, 20),
    dot: iso([cx, -10, t1.baseZ + t1.plateHeight + 8.5], P),
  }));
  const t1Dial = cylinderOf(
    -42,
    22,
    7.4,
    t1.baseZ + t1.plateHeight,
    5.5,
    P,
    26,
    0.5
  );
  const t1DialKnurl = knurlOf(
    -42,
    22,
    7.4,
    t1.baseZ + t1.plateHeight,
    t1.baseZ + t1.plateHeight + 5.5,
    24,
    P
  );
  const t1DialPtr = lineOnTop(
    [-42, 22],
    [-36.5, 25],
    t1.baseZ + t1.plateHeight + 5.5,
    P
  );
  const t1RelayBlock = slabOf(
    { x: 18, y: 16, w: 38, d: 18, r: 2.5 },
    t1.baseZ + t1.plateHeight,
    4,
    P,
    3,
    0.4
  );
  const t1BusWires = [
    [
      iso([-34, 1, t1.baseZ + t1.plateHeight + 2], P),
      iso([-34, 12, t1.baseZ + t1.plateHeight + 2], P),
      iso([18, 22, t1.baseZ + t1.plateHeight + 2], P),
    ],
    [
      iso([-2, 1, t1.baseZ + t1.plateHeight + 2], P),
      iso([-2, 19, t1.baseZ + t1.plateHeight + 2], P),
      iso([18, 25, t1.baseZ + t1.plateHeight + 2], P),
    ],
    [
      iso([30, 1, t1.baseZ + t1.plateHeight + 2], P),
      iso([30, 16, t1.baseZ + t1.plateHeight + 2], P),
    ],
  ];
  const t1Stamp = topMatrix([-60, 38], t1.baseZ + t1.plateHeight + 0.1, P);

  // Tier 2: Client Surfaces (z = 62..73)
  const t2 = TIERS[2];
  const t2Lugs = rearLugsFor(t2.baseZ, t2.plateHeight);
  const t2Deck = slabOf(TRAY, t2.baseZ, t2.plateHeight, P, 5, 1.1);
  const t2Seam = sideSeam(TRAY, t2.baseZ + 5.5, P, 5);
  const t2DisplayPlan: Plan = { x: -56, y: -30, w: 72, d: 46, r: 3 };
  const t2Display = slabOf(
    t2DisplayPlan,
    t2.baseZ + t2.plateHeight,
    3.6,
    P,
    4,
    0.5
  );
  const t2ScreenInset = planOutline(
    insetPlan(t2DisplayPlan, 4.5),
    t2.baseZ + t2.plateHeight + 3.6,
    P,
    3
  );
  const t2ScreenRules = [
    lineOnTop([-46, -18], [-12, -18], t2.baseZ + t2.plateHeight + 3.6, P),
    lineOnTop([-46, -10], [4, -10], t2.baseZ + t2.plateHeight + 3.6, P),
    lineOnTop([-46, -2], [-6, -2], t2.baseZ + t2.plateHeight + 3.6, P),
  ];
  // 3 runtime module cartridges (Compose, React/Three, Vanilla SPA)
  const t2Modules = [-28, -4, 20].map((my) =>
    slabOf(
      { x: 26, y: my, w: 30, d: 16, r: 2 },
      t2.baseZ + t2.plateHeight,
      5,
      P,
      3,
      0.4
    )
  );
  // Tactile keycap switches along front
  const t2Keys = [-20, -4, 12].map((kx) =>
    slabOf(
      { x: kx, y: 24, w: 11, d: 11, r: 1.8 },
      t2.baseZ + t2.plateHeight,
      3,
      P,
      3,
      0.4
    )
  );
  const t2Stamp = topMatrix([-60, 38], t2.baseZ + t2.plateHeight + 0.1, P);

  // Tier 3: AI & 3D Tooling (z = 90..100)
  const t3 = TIERS[3];
  const t3Lugs = rearLugsFor(t3.baseZ, t3.plateHeight);
  const t3Deck = slabOf(TOP_TRAY, t3.baseZ, t3.plateHeight, P, 5, 1.1);
  const t3Seam = sideSeam(TOP_TRAY, t3.baseZ + 5, P, 5);
  const t3TurretPlan: Plan = { x: -38, y: -24, w: 58, d: 46, r: 4 };
  const t3Turret = slabOf(
    t3TurretPlan,
    t3.baseZ + t3.plateHeight,
    11,
    P,
    4,
    0.8
  );
  const t3TurretSeam = sideSeam(t3TurretPlan, t3.baseZ + t3.plateHeight + 5.5, P, 4);
  const t3LensA = cylinderOf(
    -20,
    -2,
    8.5,
    t3.baseZ + t3.plateHeight + 11,
    5.5,
    P,
    24,
    0.5
  );
  const t3LensARing = ringOnTop(
    -20,
    -2,
    5.4,
    t3.baseZ + t3.plateHeight + 16.5,
    P,
    20
  );
  const t3LensB = cylinderOf(
    4,
    -2,
    8.5,
    t3.baseZ + t3.plateHeight + 11,
    5.5,
    P,
    24,
    0.5
  );
  const t3LensBRing = ringOnTop(
    4,
    -2,
    5.4,
    t3.baseZ + t3.plateHeight + 16.5,
    P,
    20
  );
  const t3Crown = cylinderOf(
    40,
    12,
    7.8,
    t3.baseZ + t3.plateHeight,
    7,
    P,
    26,
    0.6
  );
  const t3CrownKnurl = knurlOf(
    40,
    12,
    7.8,
    t3.baseZ + t3.plateHeight,
    t3.baseZ + t3.plateHeight + 7,
    26,
    P
  );
  const t3CrownPtr = lineOnTop(
    [40, 12],
    [46.5, 12],
    t3.baseZ + t3.plateHeight + 7,
    P
  );
  const t3Beacon = iso([40, -18, t3.baseZ + t3.plateHeight + 0.1], P);
  const t3Stamp = topMatrix([-54, 34], t3.baseZ + t3.plateHeight + 0.1, P);

  const unitZ = axisVector(P, [0, 0, 1]);

  return {
    P,
    unitZ,
    base: {
      halo: slabOf(PLATE, -18, 12, P, 6).fill,
      feet,
      baseSlab,
      baseGroove,
      baseScrews,
      rulerSlab,
      rulerTicks,
      labelSlab,
      labelInset,
      labelLines,
      labelRivets,
      guidePosts,
      spineSlab,
      spineTraces,
      spinePorts,
    },
    tiers: {
      infra: {
        lugs: t0Lugs,
        deck: t0Deck,
        seam: t0Seam,
        blades: t0Blades,
        bladeLines: t0BladeLines,
        lock: t0Lock,
        lockKnurl: t0LockKnurl,
        lockPtr: t0LockPtr,
        busTerm: t0BusTerm,
        wire: t0Wire,
        stamp: t0Stamp,
      },
      messaging: {
        lugs: t1Lugs,
        deck: t1Deck,
        seam: t1Seam,
        canisters: t1Canisters,
        dial: t1Dial,
        dialKnurl: t1DialKnurl,
        dialPtr: t1DialPtr,
        relayBlock: t1RelayBlock,
        wires: t1BusWires,
        stamp: t1Stamp,
      },
      surfaces: {
        lugs: t2Lugs,
        deck: t2Deck,
        seam: t2Seam,
        display: t2Display,
        screenInset: t2ScreenInset,
        screenRules: t2ScreenRules,
        modules: t2Modules,
        keys: t2Keys,
        stamp: t2Stamp,
      },
      ai: {
        lugs: t3Lugs,
        deck: t3Deck,
        seam: t3Seam,
        turret: t3Turret,
        turretSeam: t3TurretSeam,
        lensA: t3LensA,
        lensARing: t3LensARing,
        lensB: t3LensB,
        lensBRing: t3LensBRing,
        crown: t3Crown,
        crownKnurl: t3CrownKnurl,
        crownPtr: t3CrownPtr,
        beacon: t3Beacon,
        stamp: t3Stamp,
      },
    },
  };
})();

/* -------------------------------------------------------------------------- */
/*  AnatomyRig Component                                                      */
/* -------------------------------------------------------------------------- */

export function AnatomyRig() {
  const { language } = useLanguage();
  const copy = COPY[language].anatomy;

  // Active selected tier (`null` means resting overview; user can also select 0..3)
  const [selectedId, setSelectedId] = React.useState<TierId | null>("infra");

  // Animation refs (zero React re-renders per frame)
  const containerRef = React.useRef<HTMLDivElement>(null);
  const tierGroupRefs = React.useRef<Record<TierId, SVGGElement | null>>({
    infra: null,
    messaging: null,
    surfaces: null,
    ai: null,
  });
  const cornerReadoutRef = React.useRef<HTMLSpanElement>(null);

  const animRef = React.useRef({
    current: [0, 0, 0, 0] as [number, number, number, number],
    target: [...LIFT_OFFSETS.infra] as [number, number, number, number],
    selected: "infra" as TierId | null,
    visible: true,
    frame: 0,
    last: 0,
  });

  const formatCornerTelemetry = React.useCallback(
    (offsets: [number, number, number, number], active: TierId | null) => {
      if (!active) {
        return "REST · 0.0u · 4 TIERS";
      }
      const tier = TIERS.find((t) => t.id === active)!;
      const z = offsets[tier.tierIndex];
      return `${tier.code} · +${z.toFixed(1)}u · ${tier.id.toUpperCase()}`;
    },
    []
  );

  // Start / continue exponential follow animation loop
  const kickLoop = React.useCallback(() => {
    const state = animRef.current;
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduced) {
      for (let i = 0; i < 4; i++) {
        state.current[i] = state.target[i];
        const id = TIERS[i].id;
        const g = tierGroupRefs.current[id];
        if (g) {
          const dy = state.current[i] * RIG_GEO.unitZ[1];
          const dx = state.current[i] * RIG_GEO.unitZ[0];
          if (Math.abs(dx) < 0.01 && Math.abs(dy) < 0.01) {
            g.removeAttribute("transform");
          } else {
            g.setAttribute(
              "transform",
              `translate(${dx.toFixed(2)} ${dy.toFixed(2)})`
            );
          }
        }
      }
      if (cornerReadoutRef.current) {
        cornerReadoutRef.current.textContent = formatCornerTelemetry(
          state.current,
          state.selected
        );
      }
      return;
    }

    if (state.frame || !state.visible) return;
    state.last = 0;

    const tick = (now: number) => {
      const dt = state.last ? Math.min((now - state.last) / 1000, 1 / 30) : 1 / 60;
      state.last = now;
      const alpha = 1 - Math.exp(-dt / 0.14);
      let settled = true;

      for (let i = 0; i < 4; i++) {
        const diff = state.target[i] - state.current[i];
        if (Math.abs(diff) < 0.02) {
          state.current[i] = state.target[i];
        } else {
          state.current[i] += diff * alpha;
          settled = false;
        }
        const g = tierGroupRefs.current[TIERS[i].id];
        if (g) {
          const dx = state.current[i] * RIG_GEO.unitZ[0];
          const dy = state.current[i] * RIG_GEO.unitZ[1];
          if (Math.abs(dx) < 0.02 && Math.abs(dy) < 0.02) {
            g.removeAttribute("transform");
          } else {
            g.setAttribute(
              "transform",
              `translate(${dx.toFixed(2)} ${dy.toFixed(2)})`
            );
          }
        }
      }

      if (cornerReadoutRef.current) {
        cornerReadoutRef.current.textContent = formatCornerTelemetry(
          state.current,
          state.selected
        );
      }

      if (!settled && state.visible) {
        state.frame = requestAnimationFrame(tick);
      } else {
        state.frame = 0;
      }
    };

    state.frame = requestAnimationFrame(tick);
  }, [formatCornerTelemetry]);

  // Sync target offsets whenever selection changes
  React.useEffect(() => {
    const state = animRef.current;
    state.selected = selectedId;
    const next = LIFT_OFFSETS[selectedId ?? "rest"];
    state.target = [next[0], next[1], next[2], next[3]];
    kickLoop();
  }, [selectedId, kickLoop]);

  // Pause animation when offscreen via IntersectionObserver (reading newest entry)
  React.useEffect(() => {
    const el = containerRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      (entries) => {
        const newest = entries[entries.length - 1];
        animRef.current.visible = newest.isIntersecting;
        if (newest.isIntersecting) {
          kickLoop();
        } else if (animRef.current.frame) {
          cancelAnimationFrame(animRef.current.frame);
          animRef.current.frame = 0;
        }
      },
      { rootMargin: "120px 0px" }
    );
    observer.observe(el);
    return () => {
      observer.disconnect();
      if (animRef.current.frame) {
        cancelAnimationFrame(animRef.current.frame);
        animRef.current.frame = 0;
      }
    };
  }, [kickLoop]);

  const selectTier = (id: TierId) => {
    setSelectedId((prev) => (prev === id ? null : id));
  };

  const handleTierKeyDown = (
    e: React.KeyboardEvent<Element>,
    id: TierId,
    index: number
  ) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      selectTier(id);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const nextIdx = Math.min(TIERS.length - 1, index + 1);
      setSelectedId(TIERS[nextIdx].id);
    } else if (e.key === "ArrowDown") {
      e.preventDefault();
      const prevIdx = Math.max(0, index - 1);
      setSelectedId(TIERS[prevIdx].id);
    } else if (e.key === "Escape") {
      e.preventDefault();
      setSelectedId(null);
    }
  };

  const activeTier = TIERS.find((t) => t.id === selectedId) ?? TIERS[0];
  const activeCopyLayer = copy.layers[activeTier.copyLayerIndex];

  return (
    <section
      id="anatomy"
      aria-labelledby="anatomy-heading"
      className="border-t border-[#E8E5DF] bg-[#FAF9F6] py-24 sm:py-32"
    >
      <style>{`
        .anatomy-iso {
          --anatomy-card: #FFFFFF;
          --anatomy-paper: #FFFFFF;
          --anatomy-face: #FFFFFF;
          --anatomy-top: #FFFFFF;
          --anatomy-shade-0: #dcdcd9;
          --anatomy-shade-1: #e5e5e2;
          --anatomy-shade-2: #ededea;
          --anatomy-shade-3: #f4f4f1;
          --anatomy-lit-top: #FFFFFF;
          --anatomy-lit-shade: #ebeae6;
          --anatomy-hi: #141413;
          --anatomy-mid: #78756E;
          --anatomy-lo: #B5B2AA;
          --anatomy-faint: #DEDAD2;
          --anatomy-lit: #141413;
          --anatomy-halo: #8a8a80;
          --anatomy-halo-opacity: 0.28;
          --anatomy-dot: #3a3a3e;
          --anatomy-weight: 0.7px;
          --anatomy-ease: cubic-bezier(.32,.72,0,1);
        }
        .anatomy-iso .iso-svg {
          display: block;
          width: 100%;
          height: auto;
          overflow: visible;
        }
        .anatomy-iso .iso-svg path,
        .anatomy-iso .iso-svg circle {
          vector-effect: non-scaling-stroke;
        }
        .anatomy-iso .iso-fill {
          fill: var(--anatomy-paper);
          stroke: none;
        }
        .anatomy-iso .iso-solid[data-lit] > .iso-fill {
          fill: var(--anatomy-face);
        }
        .anatomy-iso .iso-shade,
        .anatomy-iso .iso-top {
          stroke: none;
        }
        .anatomy-iso .iso-shade[data-shade="0"] { fill: var(--anatomy-shade-0); }
        .anatomy-iso .iso-shade[data-shade="1"] { fill: var(--anatomy-shade-1); }
        .anatomy-iso .iso-shade[data-shade="2"] { fill: var(--anatomy-shade-2); }
        .anatomy-iso .iso-shade[data-shade="3"] { fill: var(--anatomy-shade-3); }
        .anatomy-iso .iso-top { fill: var(--anatomy-top); }
        .anatomy-iso .iso-solid[data-lit] > .iso-top { fill: var(--anatomy-lit-top); }
        .anatomy-iso .iso-solid[data-lit] > .iso-shade { fill: var(--anatomy-lit-shade); }
        .anatomy-iso .iso-solid[data-lit] > .iso-edge {
          stroke: var(--anatomy-lit);
          stroke-width: 1.05px;
        }
        .anatomy-iso .iso-halo {
          fill: var(--anatomy-halo);
          stroke: none;
          filter: blur(10px);
          opacity: var(--anatomy-halo-opacity);
          transform: translateY(4px);
        }
        .anatomy-iso .iso-line {
          fill: none;
          stroke: var(--anatomy-lo);
          stroke-width: var(--anatomy-weight);
          stroke-linecap: round;
          stroke-linejoin: round;
        }
        .anatomy-iso .iso-line[data-tone="hi"] { stroke: var(--anatomy-hi); }
        .anatomy-iso .iso-line[data-tone="mid"] { stroke: var(--anatomy-mid); }
        .anatomy-iso .iso-line[data-tone="lo"] { stroke: var(--anatomy-lo); }
        .anatomy-iso .iso-line[data-tone="faint"] { stroke: var(--anatomy-faint); }
        .anatomy-iso .iso-line[data-tone="lit"] { stroke: var(--anatomy-lit); }
        .anatomy-iso .iso-wire-end {
          fill: var(--anatomy-paper);
          stroke: var(--anatomy-mid);
          stroke-width: var(--anatomy-weight);
        }
        .anatomy-iso .iso-wire[data-tone="hi"] .iso-wire-end { stroke: var(--anatomy-hi); }
        .anatomy-iso .iso-wire[data-tone="lit"] .iso-wire-end { stroke: var(--anatomy-lit); }
        .anatomy-iso .iso-dots circle {
          fill: var(--anatomy-dot);
          stroke: none;
          opacity: 0.4;
        }
        .anatomy-iso .iso-dots[data-tone="hi"] circle { opacity: 0.88; }
        .anatomy-iso .iso-dots[data-tone="mid"] circle { opacity: 0.48; }
        .anatomy-iso .iso-face-text {
          fill: var(--anatomy-mid);
          font-family: var(--font-mono);
          letter-spacing: 0.08em;
          pointer-events: none;
          user-select: none;
        }
        .anatomy-iso .iso-face-text[data-tone="hi"] {
          fill: var(--anatomy-hi);
        }
        .anatomy-tier-hit {
          cursor: pointer;
          outline: none;
        }
        .anatomy-tier-hit:focus-visible .iso-solid > .iso-edge {
          stroke: var(--anatomy-hi);
          stroke-width: 1.25px;
        }
      `}</style>

      <div className="mx-auto max-w-6xl px-6 sm:px-8">
        {/* Section Heading */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-[#5E5B55]">
            {copy.eyebrow}
          </p>
          <h2
            id="anatomy-heading"
            className="mt-4 font-serif text-4xl leading-[1.08] tracking-[-0.02em] text-[#141413] sm:text-5xl"
          >
            {copy.headline}
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-[#5E5B55] sm:text-base">
            {copy.description}
          </p>
        </div>

        {/* Framed Technical Plate + Live Telemetry Readout */}
        <div
          ref={containerRef}
          className="mt-12 grid items-start gap-8 lg:grid-cols-12 lg:gap-10"
        >
          {/* Left: Isometric Technical Rig Plate */}
          <div className="anatomy-iso relative border border-[#E8E5DF] bg-[#FFFFFF] p-4 pt-12 pb-12 sm:p-6 sm:pt-14 sm:pb-14 lg:col-span-7">
            {/* Corner Metadata Frame (Top-Left, Top-Right, Bottom-Left, Bottom-Right) */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-4 flex flex-col justify-between font-mono text-[10.5px] leading-none tracking-[0.06em] sm:inset-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[#141413]">FIG 02 // STACK RIG</span>
                <span className="uppercase tracking-[0.12em] text-[#5E5B55]">
                  {selectedId
                    ? activeTier.code
                    : language === "en"
                    ? "ASSEMBLED"
                    : "TERPASANG"}
                </span>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="truncate uppercase tracking-[0.08em] text-[#5E5B55]">
                  {language === "en"
                    ? "Click tier or press Enter / Arrows"
                    : "Klik lapisan atau tekan Enter / Panah"}
                </span>
                <span
                  ref={cornerReadoutRef}
                  className="shrink-0 tabular-nums text-[#141413]"
                >
                  {formatCornerTelemetry(
                    animRef.current.current,
                    selectedId
                  )}
                </span>
              </div>
            </div>

            {/* Isometric SVG Figure (strict back-to-front, bottom-to-top painter's order) */}
            <svg
              viewBox={`0 0 ${SVG_W} ${SVG_H}`}
              className="iso-svg mx-auto max-w-[600px]"
              role="img"
              aria-label={
                language === "en"
                  ? "Four-tier isometric engineering stack rig showing Infrastructure, Payments and Messaging, Client Surfaces, and AI and 3D Tooling mounted on rear guide columns."
                  : "Diagram rig isometrik empat tingkat yang menampilkan lapisan Infrastruktur, Pembayaran dan Pesan, Antarmuka Klien, serta Perkakas AI dan 3D pada kolom pemandu."
              }
            >
              {/* 1. Base Halo & Flanged Feet (sorted far -> near) */}
              <path className="iso-halo" d={RIG_GEO.base.halo} />
              {RIG_GEO.base.feet.map((foot, idx) => (
                <g key={idx}>
                  <Solid paths={foot.flange} tone="lo" crease="faint" />
                  <Solid paths={foot.body} tone="mid" crease="faint" />
                </g>
              ))}

              {/* 2. Base Plate, Groove, Corner Screws, Ruler Strip & Label Plate */}
              <Solid
                paths={RIG_GEO.base.baseSlab}
                tone="mid"
                crease="faint"
                inner={
                  <>
                    <path
                      className="iso-line"
                      data-tone="faint"
                      d={RIG_GEO.base.baseGroove}
                    />
                    {RIG_GEO.base.baseScrews.map((s, idx) => (
                      <g key={idx}>
                        <path
                          className="iso-line"
                          data-tone="lo"
                          d={s.ring}
                        />
                        <g className="iso-dots" data-tone="mid">
                          <circle
                            cx={tenth(s.center[0])}
                            cy={tenth(s.center[1])}
                            r={0.85}
                          />
                        </g>
                      </g>
                    ))}
                  </>
                }
              />

              {/* Front Ruler Strip with Minor/Major Ticks */}
              <Solid
                paths={RIG_GEO.base.rulerSlab}
                tone="lo"
                crease="none"
                inner={
                  <>
                    <path
                      className="iso-line"
                      data-tone="lo"
                      d={RIG_GEO.base.rulerTicks.minor}
                    />
                    <path
                      className="iso-line"
                      data-tone="mid"
                      d={RIG_GEO.base.rulerTicks.major}
                    />
                  </>
                }
              />

              {/* Engraved Label Plate */}
              <Solid
                paths={RIG_GEO.base.labelSlab}
                tone="lo"
                crease="none"
                inner={
                  <>
                    <path
                      className="iso-line"
                      data-tone="faint"
                      d={RIG_GEO.base.labelInset}
                    />
                    {RIG_GEO.base.labelLines.map((d, idx) => (
                      <path
                        key={idx}
                        className="iso-line"
                        data-tone="lo"
                        d={d}
                      />
                    ))}
                    <g className="iso-dots" data-tone="mid">
                      {RIG_GEO.base.labelRivets.map((pt, idx) => (
                        <circle
                          key={idx}
                          cx={tenth(pt[0])}
                          cy={tenth(pt[1])}
                          r={0.65}
                        />
                      ))}
                    </g>
                  </>
                }
              />

              {/* 3. Rear Telemetry Bus Spine & Two Rear Guide Columns (behind all trays) */}
              <Solid
                paths={RIG_GEO.base.spineSlab}
                tone="mid"
                crease="faint"
                inner={
                  <>
                    {RIG_GEO.base.spineTraces.map((d, idx) => (
                      <path
                        key={idx}
                        className="iso-line"
                        data-tone="lo"
                        d={d}
                      />
                    ))}
                    <g className="iso-dots" data-tone="hi">
                      {RIG_GEO.base.spinePorts.map((pt, idx) => (
                        <circle
                          key={idx}
                          cx={tenth(pt[0])}
                          cy={tenth(pt[1])}
                          r={1.1}
                        />
                      ))}
                    </g>
                  </>
                }
              />

              {RIG_GEO.base.guidePosts.map((post, idx) => (
                <g key={idx}>
                  <Solid paths={post.collar} tone="mid" crease="faint" />
                  <Solid
                    paths={post.shaft}
                    tone="mid"
                    crease="none"
                    inner={post.rings.map((d, rIdx) => (
                      <path
                        key={rIdx}
                        className="iso-line"
                        data-tone="faint"
                        d={d}
                      />
                    ))}
                  />
                  <Solid
                    paths={post.cap}
                    tone="hi"
                    crease="lo"
                    inner={
                      <path
                        className="iso-line"
                        data-tone="lo"
                        d={post.capKnurl}
                      />
                    }
                  />
                </g>
              ))}

              {/* 4. Layer 0 (Base): Infra */}
              <g
                ref={(el) => {
                  tierGroupRefs.current.infra = el;
                }}
                role="button"
                tabIndex={0}
                aria-pressed={selectedId === "infra"}
                aria-label={`${TIERS[0].code}: ${language === "en" ? TIERS[0].labelEn : TIERS[0].labelId}`}
                className="anatomy-tier-hit"
                onClick={() => selectTier("infra")}
                onKeyDown={(e) => handleTierKeyDown(e, "infra", 0)}
              >
                {RIG_GEO.tiers.infra.lugs.map((lug, idx) => (
                  <Solid key={idx} paths={lug} tone="mid" crease="faint" />
                ))}
                <Solid
                  paths={RIG_GEO.tiers.infra.deck}
                  tone={selectedId === "infra" ? "lit" : "hi"}
                  crease="lo"
                  lit={selectedId === "infra"}
                  inner={
                    <>
                      <path
                        className="iso-line"
                        data-tone="faint"
                        d={RIG_GEO.tiers.infra.seam}
                      />
                      <text
                        className="iso-face-text"
                        data-tone={selectedId === "infra" ? "hi" : "mid"}
                        transform={RIG_GEO.tiers.infra.stamp}
                        fontSize={5.2}
                      >
                        {TIERS[0].stamp}
                      </text>
                    </>
                  }
                />
                {RIG_GEO.tiers.infra.blades.map((blade, idx) => (
                  <Solid
                    key={idx}
                    paths={blade}
                    tone={selectedId === "infra" ? "lit" : "mid"}
                    lit={selectedId === "infra"}
                    inner={
                      <path
                        className="iso-line"
                        data-tone={selectedId === "infra" ? "hi" : "lo"}
                        d={RIG_GEO.tiers.infra.bladeLines[idx]}
                      />
                    }
                  />
                ))}
                <Solid
                  paths={RIG_GEO.tiers.infra.lock}
                  tone={selectedId === "infra" ? "lit" : "hi"}
                  lit={selectedId === "infra"}
                  inner={
                    <>
                      <path
                        className="iso-line"
                        data-tone="lo"
                        d={RIG_GEO.tiers.infra.lockKnurl}
                      />
                      <path
                        className="iso-line"
                        data-tone="hi"
                        d={RIG_GEO.tiers.infra.lockPtr}
                      />
                    </>
                  }
                />
                <Solid
                  paths={RIG_GEO.tiers.infra.busTerm}
                  tone={selectedId === "infra" ? "lit" : "mid"}
                  lit={selectedId === "infra"}
                />
                <Wire
                  pts={RIG_GEO.tiers.infra.wire}
                  tone={selectedId === "infra" ? "lit" : "mid"}
                />
              </g>

              {/* 5. Layer 1: Payments & Messaging */}
              <g
                ref={(el) => {
                  tierGroupRefs.current.messaging = el;
                }}
                role="button"
                tabIndex={0}
                aria-pressed={selectedId === "messaging"}
                aria-label={`${TIERS[1].code}: ${language === "en" ? TIERS[1].labelEn : TIERS[1].labelId}`}
                className="anatomy-tier-hit"
                onClick={() => selectTier("messaging")}
                onKeyDown={(e) => handleTierKeyDown(e, "messaging", 1)}
              >
                {RIG_GEO.tiers.messaging.lugs.map((lug, idx) => (
                  <Solid key={idx} paths={lug} tone="mid" crease="faint" />
                ))}
                <Solid
                  paths={RIG_GEO.tiers.messaging.deck}
                  tone={selectedId === "messaging" ? "lit" : "hi"}
                  crease="lo"
                  lit={selectedId === "messaging"}
                  inner={
                    <>
                      <path
                        className="iso-line"
                        data-tone="faint"
                        d={RIG_GEO.tiers.messaging.seam}
                      />
                      <text
                        className="iso-face-text"
                        data-tone={selectedId === "messaging" ? "hi" : "mid"}
                        transform={RIG_GEO.tiers.messaging.stamp}
                        fontSize={5.2}
                      >
                        {TIERS[1].stamp}
                      </text>
                    </>
                  }
                />
                {RIG_GEO.tiers.messaging.canisters.map((can, idx) => (
                  <Solid
                    key={idx}
                    paths={can.body}
                    tone={selectedId === "messaging" ? "lit" : "hi"}
                    lit={selectedId === "messaging"}
                    inner={
                      <>
                        <path
                          className="iso-line"
                          data-tone="faint"
                          d={can.seam}
                        />
                        <path
                          className="iso-line"
                          data-tone="lo"
                          d={can.ring}
                        />
                        <g
                          className="iso-dots"
                          data-tone={selectedId === "messaging" ? "hi" : "mid"}
                        >
                          <circle
                            cx={tenth(can.dot[0])}
                            cy={tenth(can.dot[1])}
                            r={1}
                          />
                        </g>
                      </>
                    }
                  />
                ))}
                <Solid
                  paths={RIG_GEO.tiers.messaging.dial}
                  tone={selectedId === "messaging" ? "lit" : "hi"}
                  lit={selectedId === "messaging"}
                  inner={
                    <>
                      <path
                        className="iso-line"
                        data-tone="lo"
                        d={RIG_GEO.tiers.messaging.dialKnurl}
                      />
                      <path
                        className="iso-line"
                        data-tone="hi"
                        d={RIG_GEO.tiers.messaging.dialPtr}
                      />
                    </>
                  }
                />
                <Solid
                  paths={RIG_GEO.tiers.messaging.relayBlock}
                  tone={selectedId === "messaging" ? "lit" : "mid"}
                  lit={selectedId === "messaging"}
                />
                {RIG_GEO.tiers.messaging.wires.map((pts, idx) => (
                  <Wire
                    key={idx}
                    pts={pts}
                    tone={selectedId === "messaging" ? "lit" : "mid"}
                  />
                ))}
              </g>

              {/* 6. Layer 2: Client Surfaces */}
              <g
                ref={(el) => {
                  tierGroupRefs.current.surfaces = el;
                }}
                role="button"
                tabIndex={0}
                aria-pressed={selectedId === "surfaces"}
                aria-label={`${TIERS[2].code}: ${language === "en" ? TIERS[2].labelEn : TIERS[2].labelId}`}
                className="anatomy-tier-hit"
                onClick={() => selectTier("surfaces")}
                onKeyDown={(e) => handleTierKeyDown(e, "surfaces", 2)}
              >
                {RIG_GEO.tiers.surfaces.lugs.map((lug, idx) => (
                  <Solid key={idx} paths={lug} tone="mid" crease="faint" />
                ))}
                <Solid
                  paths={RIG_GEO.tiers.surfaces.deck}
                  tone={selectedId === "surfaces" ? "lit" : "hi"}
                  crease="lo"
                  lit={selectedId === "surfaces"}
                  inner={
                    <>
                      <path
                        className="iso-line"
                        data-tone="faint"
                        d={RIG_GEO.tiers.surfaces.seam}
                      />
                      <text
                        className="iso-face-text"
                        data-tone={selectedId === "surfaces" ? "hi" : "mid"}
                        transform={RIG_GEO.tiers.surfaces.stamp}
                        fontSize={5.2}
                      >
                        {TIERS[2].stamp}
                      </text>
                    </>
                  }
                />
                <Solid
                  paths={RIG_GEO.tiers.surfaces.display}
                  tone={selectedId === "surfaces" ? "lit" : "hi"}
                  lit={selectedId === "surfaces"}
                  inner={
                    <>
                      <path
                        className="iso-line"
                        data-tone="lo"
                        d={RIG_GEO.tiers.surfaces.screenInset}
                      />
                      {RIG_GEO.tiers.surfaces.screenRules.map((d, idx) => (
                        <path
                          key={idx}
                          className="iso-line"
                          data-tone={
                            selectedId === "surfaces" ? "hi" : "mid"
                          }
                          d={d}
                        />
                      ))}
                    </>
                  }
                />
                {RIG_GEO.tiers.surfaces.modules.map((mod, idx) => (
                  <Solid
                    key={idx}
                    paths={mod}
                    tone={selectedId === "surfaces" ? "lit" : "mid"}
                    lit={selectedId === "surfaces"}
                  />
                ))}
                {RIG_GEO.tiers.surfaces.keys.map((keycap, idx) => (
                  <Solid
                    key={idx}
                    paths={keycap}
                    tone={selectedId === "surfaces" ? "lit" : "mid"}
                    lit={selectedId === "surfaces"}
                  />
                ))}
              </g>

              {/* 7. Layer 3 (Top): AI & 3D Tooling */}
              <g
                ref={(el) => {
                  tierGroupRefs.current.ai = el;
                }}
                role="button"
                tabIndex={0}
                aria-pressed={selectedId === "ai"}
                aria-label={`${TIERS[3].code}: ${language === "en" ? TIERS[3].labelEn : TIERS[3].labelId}`}
                className="anatomy-tier-hit"
                onClick={() => selectTier("ai")}
                onKeyDown={(e) => handleTierKeyDown(e, "ai", 3)}
              >
                {RIG_GEO.tiers.ai.lugs.map((lug, idx) => (
                  <Solid key={idx} paths={lug} tone="mid" crease="faint" />
                ))}
                <Solid
                  paths={RIG_GEO.tiers.ai.deck}
                  tone={selectedId === "ai" ? "lit" : "hi"}
                  crease="lo"
                  lit={selectedId === "ai"}
                  inner={
                    <>
                      <path
                        className="iso-line"
                        data-tone="faint"
                        d={RIG_GEO.tiers.ai.seam}
                      />
                      <text
                        className="iso-face-text"
                        data-tone={selectedId === "ai" ? "hi" : "mid"}
                        transform={RIG_GEO.tiers.ai.stamp}
                        fontSize={5.2}
                      >
                        {TIERS[3].stamp}
                      </text>
                      <circle
                        cx={tenth(RIG_GEO.tiers.ai.beacon[0])}
                        cy={tenth(RIG_GEO.tiers.ai.beacon[1])}
                        r={1.6}
                        fill={selectedId === "ai" ? "#141413" : "#B5B2AA"}
                      />
                    </>
                  }
                />
                <Solid
                  paths={RIG_GEO.tiers.ai.turret}
                  tone={selectedId === "ai" ? "lit" : "hi"}
                  lit={selectedId === "ai"}
                  inner={
                    <path
                      className="iso-line"
                      data-tone="faint"
                      d={RIG_GEO.tiers.ai.turretSeam}
                    />
                  }
                />
                <Solid
                  paths={RIG_GEO.tiers.ai.lensA}
                  tone={selectedId === "ai" ? "lit" : "hi"}
                  lit={selectedId === "ai"}
                  inner={
                    <path
                      className="iso-line"
                      data-tone="mid"
                      d={RIG_GEO.tiers.ai.lensARing}
                    />
                  }
                />
                <Solid
                  paths={RIG_GEO.tiers.ai.lensB}
                  tone={selectedId === "ai" ? "lit" : "hi"}
                  lit={selectedId === "ai"}
                  inner={
                    <path
                      className="iso-line"
                      data-tone="mid"
                      d={RIG_GEO.tiers.ai.lensBRing}
                    />
                  }
                />
                <Solid
                  paths={RIG_GEO.tiers.ai.crown}
                  tone={selectedId === "ai" ? "lit" : "hi"}
                  lit={selectedId === "ai"}
                  inner={
                    <>
                      <path
                        className="iso-line"
                        data-tone="lo"
                        d={RIG_GEO.tiers.ai.crownKnurl}
                      />
                      <path
                        className="iso-line"
                        data-tone="hi"
                        d={RIG_GEO.tiers.ai.crownPtr}
                      />
                    </>
                  }
                />
              </g>
            </svg>
          </div>

          {/* Right: Interactive Tier Selector & Live Readout Panel */}
          <div className="flex flex-col gap-6 lg:col-span-5">
            {/* Tier selector buttons (top-to-bottom matches physical stack order Layer 3 -> Layer 0) */}
            <div
              role="group"
              aria-label={
                language === "en"
                  ? "Engineering stack layers"
                  : "Lapisan arsitektur sistem"
              }
              className="border-t border-[#E8E5DF]"
            >
              {[...TIERS].reverse().map((tier) => {
                const isSelected = selectedId === tier.id;
                const title =
                  language === "en" ? tier.labelEn : tier.labelId;
                return (
                  <button
                    key={tier.id}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => selectTier(tier.id)}
                    onKeyDown={(e) =>
                      handleTierKeyDown(e, tier.id, tier.tierIndex)
                    }
                    className={`flex min-h-12 w-full items-center justify-between gap-4 border-b border-[#E8E5DF] px-3 py-3.5 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#141413] ${
                      isSelected
                        ? "bg-[#141413] text-[#FAF9F6]"
                        : "bg-transparent text-[#141413] hover:bg-[#F2EFE9]"
                    }`}
                  >
                    <div className="flex items-baseline gap-3">
                      <span
                        className={`font-mono text-[11px] uppercase tracking-[0.1em] ${
                          isSelected ? "text-[#A3A098]" : "text-[#5E5B55]"
                        }`}
                      >
                        {tier.code}
                      </span>
                      <span className="text-sm font-medium">{title}</span>
                    </div>
                    <span
                      className={`font-mono text-[11px] tabular-nums ${
                        isSelected ? "text-[#FAF9F6]" : "text-[#5E5B55]"
                      }`}
                    >
                      {isSelected
                        ? `+${LIFT_OFFSETS[tier.id][tier.tierIndex].toFixed(0)}u`
                        : "0u"}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Live Readout Panel */}
            <div
              aria-live="polite"
              className="border border-[#E8E5DF] bg-[#FFFFFF] p-6"
            >
              <div className="flex items-center justify-between gap-3 border-b border-[#E8E5DF] pb-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-[#5E5B55]">
                    {selectedId
                      ? `${activeTier.code} // ${activeTier.telemetryUnit}`
                      : language === "en"
                      ? "ASSEMBLED OVERVIEW // 4 TIERS"
                      : "RINGKASAN RIG // 4 LAPISAN"}
                  </p>
                  <h3 className="mt-1 font-serif text-2xl text-[#141413]">
                    {language === "en"
                      ? activeTier.labelEn
                      : activeTier.labelId}
                  </h3>
                </div>
                {selectedId && (
                  <button
                    type="button"
                    onClick={() => setSelectedId(null)}
                    className="min-h-11 shrink-0 border border-[#E8E5DF] px-3.5 py-2 font-mono text-[11px] uppercase tracking-[0.08em] text-[#5E5B55] transition-colors hover:border-[#141413] hover:text-[#141413] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
                  >
                    {language === "en" ? "Reset" : "Atur Ulang"}
                  </button>
                )}
              </div>

              <div className="mt-4 flex flex-col gap-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#5E5B55]">
                    {activeCopyLayer.tag} · {activeCopyLayer.title}
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[#5E5B55]">
                    {activeTier.detailEn
                      ? language === "en"
                        ? activeTier.detailEn
                        : activeTier.detailId
                      : activeCopyLayer.summary}
                  </p>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#5E5B55]">
                    {language === "en"
                      ? "Active Subsystems"
                      : "Subsistem Aktif"}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-1.5">
                    {activeTier.stackTags.map((tag) => (
                      <Badge
                        key={tag}
                        variant="secondary"
                        className="rounded-sm bg-[#F2EFE9] px-2.5 py-1 font-mono text-[11px] font-normal text-[#141413]"
                      >
                        {tag}
                      </Badge>
                    ))}
                  </div>
                </div>

                <div className="border-t border-[#E8E5DF] pt-4">
                  <p className="font-mono text-[11px] uppercase tracking-[0.1em] text-[#5E5B55]">
                    {language === "en"
                      ? "Shipped In Production"
                      : "Terpasang di Produksi"}
                  </p>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {Array.from(
                      new Set([
                        ...activeCopyLayer.examples,
                        ...(activeTier.extraExamples ?? []),
                      ])
                    ).map((ex) => (
                      <button
                        key={ex}
                        type="button"
                        onClick={() => {
                          if (ex.toLowerCase().includes("blender")) {
                            document
                              .getElementById("beyond")
                              ?.scrollIntoView({ behavior: "smooth" });
                            return;
                          }
                          window.dispatchEvent(
                            new CustomEvent("portfolio:open-project", {
                              detail: ex,
                            })
                          );
                          document
                            .getElementById("works")
                            ?.scrollIntoView({ behavior: "smooth" });
                        }}
                        className="inline-flex min-h-11 items-center rounded-sm border border-[#E8E5DF] bg-[#FAF9F6] px-3 py-1.5 text-xs font-medium text-[#141413] transition-all active:scale-[0.97] hover:border-[#141413] hover:bg-[#F2EFE9] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#141413]"
                      >
                        {ex}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default AnatomyRig;
