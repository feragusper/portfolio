import type { CSSProperties } from "react";
import type { Weight } from "@/content/work";

type Circle = { x: number; y: number; r: number };

const RADIUS: Record<Weight, number> = { 1: 35, 2: 41, 3: 51, 4: 64 };
/** On a phone the sizes are closer together, so that the cloud stays short. */
const RADIUS_NARROW: Record<Weight, number> = { 1: 33, 2: 37, 3: 45, 4: 54 };
const FONT: Record<Weight, number> = { 1: 13, 2: 13, 3: 16, 4: 19 };
const GAP = 6;

/** The size for the weight, or a smaller one if the longest word does not fit in the circle. */
const font = (tag: string, w: Weight, r: number) => Math.min(FONT[w], (r * 1.8) / (Math.max(...tag.split(" ").map((word) => word.length)) * 0.57)).toFixed(1);

/** Places each circle, biggest first, as close to the center as it fits inside a box; null if one does not fit. */
function fill(radii: number[], width: number, height: number) {
  const placed: Circle[] = [];
  const free = (c: Circle) =>
    Math.abs(c.x) + c.r <= width / 2 + 0.01 && Math.abs(c.y) + c.r <= height / 2 + 0.01 && placed.every((p) => Math.hypot(p.x - c.x, p.y - c.y) >= p.r + c.r + GAP - 0.01);
  // Follow the box when it is wide; in a tall one that would pile the big circles in a single column.
  const stretch = Math.max(1, width / height);
  const cost = (c: Circle) => Math.hypot(c.x / stretch, c.y);
  for (const r of radii) {
    const spots: Circle[] = placed.length ? [] : [{ x: 0, y: 0, r }];
    const right = width / 2 - r, bottom = height / 2 - r;
    for (const a of placed) {
      const reach = a.r + r + GAP;
      // Touching a circle and a side of the box.
      for (const y of [-bottom, bottom]) { const dx = Math.sqrt(reach ** 2 - (y - a.y) ** 2); if (dx >= 0) spots.push({ x: a.x - dx, y, r }, { x: a.x + dx, y, r }); }
      for (const x of [-right, right]) { const dy = Math.sqrt(reach ** 2 - (x - a.x) ** 2); if (dy >= 0) spots.push({ x, y: a.y - dy, r }, { x, y: a.y + dy, r }); }
      for (let i = 0; i < 24; i++) spots.push({ x: a.x + reach * Math.cos((i * Math.PI) / 12), y: a.y + reach * Math.sin((i * Math.PI) / 12), r });
      // Touching two circles.
      for (const b of placed) {
        const d = Math.hypot(b.x - a.x, b.y - a.y), other = b.r + r + GAP;
        if (a === b || d > reach + other) continue;
        const along = (reach ** 2 - other ** 2 + d ** 2) / (2 * d), up = Math.sqrt(Math.max(0, reach ** 2 - along ** 2));
        const ux = (b.x - a.x) / d, uy = (b.y - a.y) / d;
        spots.push({ x: a.x + along * ux - up * uy, y: a.y + along * uy + up * ux, r });
      }
    }
    const fits = spots.filter(free);
    if (!fits.length) return null;
    placed.push(fits.reduce((best, c) => (cost(c) < cost(best) ? c : best)));
  }
  return placed;
}

/** Packs the circles into boxes of slightly different widths and keeps the one that best fills the corner next to the title. */
function pack(radii: number[], maxWidth: number, shape: number) {
  const area = radii.reduce((sum, r) => sum + Math.PI * (r + GAP / 2) ** 2, 0);
  const ideal = Math.min(maxWidth, Math.sqrt(area / 0.74 / shape));
  const options = [0.88, 0.91, 0.94, 0.97, 1, 1.03, 1.06].filter((k) => ideal * k <= maxWidth).flatMap((k) => {
    const box = ideal * k;
    let placed: Circle[] | null = null;
    for (let height = area / 0.9 / box; !placed; height += 3) placed = fill(radii, box, height);
    const left = Math.min(...placed.map((c) => c.x - c.r)), width = Math.max(...placed.map((c) => c.x + c.r)) - left;
    const top = Math.min(...placed.map((c) => c.y - c.r)), height = Math.max(...placed.map((c) => c.y + c.r)) - top;
    // The same cloud, mirrored each way.
    return [[false, false], [true, false], [false, true], [true, true]].map(([h, v]) => {
      const circles = placed.map((c) => ({ x: h ? width - c.x + left : c.x - left, y: v ? height - c.y + top : c.y - top, r: c.r }));
      const corner = Math.min(...circles.map((c) => Math.hypot(c.x, c.y) - c.r));
      return { width, height, circles, score: corner + height * 0.5 };
    });
  });
  const { width, height, circles } = options.reduce((best, o) => (o.score < best.score ? o : best));
  const pct = (n: number, of: number) => `${((n / of) * 100).toFixed(2)}%`;
  return { width: width.toFixed(1), ratio: `${width.toFixed(1)} / ${height.toFixed(1)}`, spots: circles.map((c) => [pct(c.x, width), pct(c.y, height)]) };
}

/** What a project used, as circles: the bigger, the more weight in the project. Laid out twice, for wide and narrow screens. */
export default function Cloud({ tags }: { tags: Record<string, Weight> }) {
  const list = Object.entries(tags).sort((a, b) => b[1] - a[1]);
  const wide = pack(list.map(([, w]) => RADIUS[w]), 600, 0.55), narrow = pack(list.map(([, w]) => RADIUS_NARROW[w]), 336, 1.1);
  return (
    <div className="cloud">
      <ul style={{ "--wide": wide.ratio, "--w": wide.width, "--narrow": narrow.ratio, "--nw": narrow.width } as CSSProperties}>
        {list.map(([tag, w], i) => (
          <li
            key={tag}
            data-weight={w}
            style={{
              "--x": wide.spots[i][0], "--y": wide.spots[i][1], "--r": RADIUS[w], "--font": font(tag, w, RADIUS[w]),
              "--nx": narrow.spots[i][0], "--ny": narrow.spots[i][1], "--nr": RADIUS_NARROW[w], "--nfont": font(tag, w, RADIUS_NARROW[w]),
            } as CSSProperties}
          >
            {tag}
          </li>
        ))}
      </ul>
    </div>
  );
}
