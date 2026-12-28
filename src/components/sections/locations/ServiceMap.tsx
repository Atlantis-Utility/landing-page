import Link from "next/link";
import { getCity, locationPath, officeCoords, placeCoords, placeName } from "@/content/locations";

// A simplified map of the service area, drawn from real coordinates: a
// coastline from Point Sal to Orange County, a dot for every place we list,
// labels for the places that have a page, and the Ventura office.
//
// It isn't a street map and doesn't try to be: positions are approximate,
// enough to show where each place sits along the coast.

type LatLng = [number, number];

// Rough Central and Southern California coastline, north to south-east.
const coast: LatLng[] = [
  [35.4, -120.9], [35.05, -120.64], [34.97, -120.65], [34.9, -120.67], [34.75, -120.63], [34.58, -120.65],
  [34.45, -120.47], [34.47, -120.22], [34.46, -120.05], [34.41, -119.87], [34.4, -119.69], [34.42, -119.6],
  [34.38, -119.52], [34.37, -119.47], [34.33, -119.4], [34.27, -119.29], [34.18, -119.24], [34.14, -119.2],
  [34.09, -119.06], [34.04, -118.9], [34.0, -118.81], [34.03, -118.68], [34.04, -118.57], [34.01, -118.5],
  [33.98, -118.47], [33.91, -118.42], [33.84, -118.39], [33.77, -118.42], [33.71, -118.29], [33.75, -118.2],
  [33.74, -118.1], [33.65, -117.95], [33.4, -117.6], [33.2, -117.3],
];

type Props = {
  /** Every place to plot. */
  places: string[];
  /** Places to emphasize; the rest show as small dots. Defaults to places with a page. */
  highlight?: string[];
  /** Show a label beside each highlighted place. */
  labels?: boolean;
  tone?: "dark" | "light";
  /** Extra margin around the plotted places, in degrees. */
  pad?: number;
  className?: string;
  title: string;
};

const W = 1000;

export function ServiceMap({ places, highlight, labels = true, tone = "dark", pad = 0.12, className = "", title }: Props) {
  const pts = places.filter((p) => placeCoords[p]);
  const hi = new Set(highlight ?? pts.filter((p) => getCity(p)));
  const showOffice = places.includes("ventura") || places.includes("oxnard");
  const all: LatLng[] = [...pts.map((p) => placeCoords[p]), ...(showOffice ? [officeCoords] : [])];

  const lats = all.map((c) => c[0]);
  const lngs = all.map((c) => c[1]);
  const minLat = Math.min(...lats) - pad;
  const maxLat = Math.max(...lats) + pad;
  const minLng = Math.min(...lngs) - pad * 1.6;
  const maxLng = Math.max(...lngs) + pad * 1.6;
  const k = Math.cos((((minLat + maxLat) / 2) * Math.PI) / 180);
  const scale = W / ((maxLng - minLng) * k);
  const H = Math.round((maxLat - minLat) * scale);
  const xy = ([lat, lng]: LatLng) => [(lng - minLng) * k * scale, (maxLat - lat) * scale] as const;

  // Land is everything north-east of the coastline: close the shape off-canvas.
  const land =
    coast.map((c, i) => `${i ? "L" : "M"}${xy(c)[0].toFixed(1)},${xy(c)[1].toFixed(1)}`).join(" ") +
    ` L${W * 3},${H * 3} L${W * 3},${-H * 2} L${-W},${-H * 2} Z`;

  const dark = tone === "dark";
  const [ox, oy] = xy(officeCoords);
  const hiPts = pts.filter((p) => hi.has(p)).map((p) => ({ slug: p, at: xy(placeCoords[p]) }));

  // Place each label beside its dot: try right, left, above and below, and
  // take the first spot that doesn't cover another label, dot or the office.
  type Box = { x: number; y: number; w: number; h: number };
  const hit = (a: Box, b: Box) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h;
  const blocked: Box[] = [
    ...hiPts.map(({ at: [x, y] }) => ({ x: x - 8, y: y - 8, w: 16, h: 16 })),
    ...(showOffice ? [{ x: ox - 11, y: oy - 11, w: 22, h: 22 }] : []),
  ];
  const placed = new Map<string, { x: number; y: number; anchor: "start" | "end" | "middle" }>();
  for (const { slug, at: [x, y] } of [...hiPts].sort((p, q) => p.at[0] - q.at[0])) {
    const w = placeName(slug).length * 10.4 + 6;
    const options = [
      { box: { x: x + 12, y: y - 12, w, h: 24 }, x: x + 13, y: y + 6, anchor: "start" as const },
      { box: { x: x - 12 - w, y: y - 12, w, h: 24 }, x: x - 13, y: y + 6, anchor: "end" as const },
      { box: { x: x - w / 2, y: y - 38, w, h: 24 }, x, y: y - 19, anchor: "middle" as const },
      { box: { x: x - w / 2, y: y + 12, w, h: 24 }, x, y: y + 31, anchor: "middle" as const },
    ];
    const own = (b: Box) => Math.abs(b.x + 8 - x) < 0.01 && Math.abs(b.y + 8 - y) < 0.01;
    const ok = options.find(
      (o) => o.box.x >= 0 && o.box.x + o.box.w <= W && o.box.y >= 0 && !blocked.some((b) => !own(b) && hit(o.box, b)),
    ) ?? options[0];
    blocked.push(ok.box);
    placed.set(slug, { x: ok.x, y: ok.y, anchor: ok.anchor });
  }

  return (
    <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={title} className={`block h-auto w-full ${className}`}>
      <title>{title}</title>
      <defs>
        <pattern id={`dots-${tone}`} width="18" height="18" patternUnits="userSpaceOnUse">
          <circle cx="2" cy="2" r="1.1" fill={dark ? "rgb(255 255 255 / 0.07)" : "rgb(16 19 22 / 0.07)"} />
        </pattern>
        <clipPath id={`frame-${tone}`}>
          <rect width={W} height={H} rx="0" />
        </clipPath>
      </defs>
      <g clipPath={`url(#frame-${tone})`}>
        <path d={land} fill={`url(#dots-${tone})`} />
        <path d={land} fill={dark ? "rgb(255 255 255 / 0.03)" : "rgb(16 19 22 / 0.025)"} stroke={dark ? "rgb(255 255 255 / 0.22)" : "rgb(16 19 22 / 0.18)"} strokeWidth="1.5" />

        {pts
          .filter((p) => !hi.has(p))
          .map((p) => {
            const [x, y] = xy(placeCoords[p]);
            return (
              <circle key={p} cx={x} cy={y} r="4" fill={dark ? "rgb(255 255 255 / 0.45)" : "rgb(16 19 22 / 0.35)"}>
                <title>{placeName(p)}</title>
              </circle>
            );
          })}

        {showOffice && (
          <g>
            <circle cx={ox} cy={oy} r="22" fill="none" stroke="#f3a600" strokeOpacity="0.5" strokeWidth="1.5" className="origin-center animate-[ping_2.4s_cubic-bezier(0,0,0.2,1)_infinite] motion-reduce:hidden" style={{ transformOrigin: `${ox}px ${oy}px`, transformBox: "view-box" }} />
            <circle cx={ox} cy={oy} r="9" fill="#f3a600" stroke={dark ? "#101316" : "#fff"} strokeWidth="3" />
          </g>
        )}

        {hiPts.map(({ slug, at: [x, y] }) => {
          const lp = placed.get(slug)!;
          const label = (
            <g>
              <circle cx={x} cy={y} r="7" fill="#df3700" stroke={dark ? "#101316" : "#fff"} strokeWidth="2.5" />
              {labels && (
                <text
                  x={lp.x}
                  y={lp.y}
                  textAnchor={lp.anchor}
                  className="font-display"
                  fontSize="19"
                  fontWeight="700"
                  fill={dark ? "#fff" : "#101316"}
                  paintOrder="stroke"
                  stroke={dark ? "#101316" : "#fff"}
                  strokeWidth="5"
                  strokeLinejoin="round"
                >
                  {placeName(slug)}
                </text>
              )}
            </g>
          );
          return getCity(slug) ? (
            <Link key={slug} href={locationPath(slug)} aria-label={`Business phone systems in ${placeName(slug)}`} className="[&:hover_circle]:fill-[#f3a600]">
              {label}
            </Link>
          ) : (
            <g key={slug}>{label}</g>
          );
        })}
      </g>
    </svg>
  );
}

/** Small legend for the map. */
export function MapLegend({ tone = "dark", office = true }: { tone?: "dark" | "light"; office?: boolean }) {
  const text = tone === "dark" ? "text-on-dark/70" : "text-ink/65";
  return (
    <ul className={`flex flex-wrap gap-x-6 gap-y-2 text-small ${text}`}>
      {office && (
        <li className="flex items-center gap-2">
          <span className="size-3 rounded-full bg-amber" /> Our Ventura office
        </li>
      )}
      <li className="flex items-center gap-2">
        <span className="size-3 rounded-full bg-brand" /> Service area pages
      </li>
      <li className="flex items-center gap-2">
        <span className={`size-2 rounded-full ${tone === "dark" ? "bg-on-dark/50" : "bg-ink/35"}`} /> Also served on-site
      </li>
    </ul>
  );
}
