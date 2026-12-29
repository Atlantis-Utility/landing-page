import { CaretDown } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { type County, getCity, locationPath, placeName } from "@/content/locations";

// Service Areas page: a county's areas as a compact list. Each row opens to its
// cities in columns. Native <details>, so it works without JavaScript and every
// city link stays in the HTML for search engines. Rows in one county share a
// name, so opening one closes the other.
export function AreaDirectory({ county }: { county: County }) {
  return (
    <div className="mt-8 border-t border-line">
      {county.regions.map((r) => (
        <details key={r.name} name={`areas-${county.slug}`} className="group border-b border-line">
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
          <ul className="grid grid-cols-2 gap-x-6 pb-5 sm:grid-cols-3">
            {[...r.places]
              .sort((a, b) => placeName(a).localeCompare(placeName(b)))
              .map((slug) => (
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
  );
}
