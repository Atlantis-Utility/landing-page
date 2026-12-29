import { CaretDown } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { type County, getCity, locationPath, placeName } from "@/content/locations";

type Props = {
  county: County;
  /** Two columns on wide screens, for full-width sections. */
  wide?: boolean;
  /** City page: leaves this city out and opens its own area. */
  currentCity?: string;
  /** Adds the line about each area, and opens the first area in each column. */
  detailed?: boolean;
};

// A county's areas as a compact list, used on every service-area page. Each row
// opens to its cities in columns. Native <details>, so it works without
// JavaScript and every city link stays in the HTML for search engines. Rows in
// a column share a name, so opening one closes the other.
export function AreaDirectory({ county, wide = false, currentCity, detailed = false }: Props) {
  const areas = county.regions
    .map((r) => ({
      ...r,
      own: !!currentCity && r.places.includes(currentCity),
      places: r.places.filter((p) => p !== currentCity).sort((a, b) => placeName(a).localeCompare(placeName(b))),
    }))
    .filter((r) => r.places.length > 0);
  const half = Math.ceil(areas.length / 2);
  const columns = wide ? [areas.slice(0, half), areas.slice(half)] : [areas];

  return (
    <div className={wide ? "grid lg:grid-cols-2 lg:items-start lg:gap-x-16" : ""}>
      {columns.map((column, c) => (
        <div key={column[0]?.name ?? c} className={`border-line ${c === 0 ? "border-t" : "lg:border-t"}`}>
          {column.map((r, i) => (
            <details key={r.name} name={`areas-${county.slug}-${c}`} open={r.own || (detailed && i === 0)} className="group border-b border-line">
              <summary className="flex cursor-pointer list-none items-center gap-4 py-3.5 transition-colors hover:text-brand-strong [&::-webkit-details-marker]:hidden">
                <span className="font-display text-body-sm font-bold">{r.name}</span>
                <span className="ml-auto shrink-0 text-small tabular-nums text-ink/65">
                  {r.places.length}
                  <span className="sr-only"> communities</span>
                </span>
                <CaretDown
                  size={16}
                  weight="bold"
                  aria-hidden
                  className="shrink-0 text-brand transition-transform duration-200 group-open:rotate-180"
                />
              </summary>
              {detailed && <p className="pb-3 text-caption text-ink/70">{r.blurb}</p>}
              <ul className="grid grid-cols-2 gap-x-6 pb-5 sm:grid-cols-3">
                {r.places.map((slug) => (
                  <li key={slug} className="text-caption text-ink/80">
                    {getCity(slug) ? (
                      <Link
                        href={locationPath(slug)}
                        className="block py-1.5 underline-offset-4 transition-colors hover:text-brand-strong hover:underline"
                      >
                        {placeName(slug)}
                      </Link>
                    ) : (
                      <span className="block py-1.5">{placeName(slug)}</span>
                    )}
                  </li>
                ))}
              </ul>
            </details>
          ))}
        </div>
      ))}
    </div>
  );
}
