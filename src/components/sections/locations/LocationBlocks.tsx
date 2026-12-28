import { ArrowRight, ArrowUpRight, MapPin, Storefront } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getIndustryPage, industryPath } from "@/content/industry-pages";
import { industryPhoto } from "@/content/location-photos";
import { type County, getCity, locationPath, placeName } from "@/content/locations";
import { isLive } from "@/lib/pages";

// Industry pages that fit the area, as photo cards. Only live pages show.
// Each photo appears once across the location pages, so later cards may have none.
export function IndustryCards({ page, slugs, place, tone = "light" }: { page: string; slugs: string[]; place: string; tone?: "light" | "sand" }) {
  const pages = slugs
    .map(getIndustryPage)
    .filter((p): p is NonNullable<typeof p> => !!p && isLive(industryPath(p)));
  if (pages.length === 0) return null;
  return (
    <section aria-labelledby="industries-title" className={`py-20 lg:py-28 ${tone === "sand" ? "bg-sand" : ""}`}>
      <div className="container-page">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <SectionHeading id="industries-title" eyebrow={`Industries in ${place}`}>
            Phone systems set up <span className="font-bold">for your industry.</span>
          </SectionHeading>
          <Link
            href="/industries"
            data-reveal="fade"
            className="inline-flex items-center gap-1.5 text-small font-medium text-brand-strong underline underline-offset-4 hover:no-underline"
          >
            All industries <ArrowRight size={13} weight="bold" aria-hidden />
          </Link>
        </div>
        <ul data-reveal="fade" className="mt-12 grid gap-5 sm:grid-cols-2 lg:mt-16 lg:grid-cols-4">
          {pages.slice(0, 4).map((p) => {
            const photo = industryPhoto(page, p.slug);
            return (
            <li key={p.slug}>
              <Link
                href={industryPath(p)}
                className="group flex h-full flex-col overflow-hidden rounded-[1.25rem] border border-line-light bg-card transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_24px_40px_-28px_rgb(0_0_0/0.35)] motion-reduce:hover:translate-y-0"
              >
                {photo ? (
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    unoptimized
                    sizes="(min-width: 1024px) 22vw, (min-width: 640px) 45vw, 100vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-[1.04] motion-reduce:group-hover:scale-100"
                  />
                </div>
                ) : (
                  <span className="mx-6 mt-6 flex size-12 items-center justify-center rounded-full bg-brand/10 text-brand-strong">
                    <Storefront size={24} weight="bold" aria-hidden />
                  </span>
                )}
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="flex items-start justify-between gap-3 font-display text-title-sm font-bold">
                    {p.name}
                    <ArrowUpRight size={18} weight="bold" aria-hidden className="mt-0.5 shrink-0 text-brand-strong transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </h3>
                  <p className="mt-2 text-body-snug text-ink/75">{p.summary}</p>
                </div>
              </Link>
            </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

// A place name that links when the place has its own page.
export function PlaceLink({ slug, className = "" }: { slug: string; className?: string }) {
  return getCity(slug) ? (
    <Link href={locationPath(slug)} className={`font-medium text-brand-strong underline underline-offset-4 hover:no-underline ${className}`}>
      {placeName(slug)}
    </Link>
  ) : (
    <span className={className}>{placeName(slug)}</span>
  );
}

// County page: every area of the county with the communities in it.
export function RegionGrid({ county }: { county: County }) {
  return (
    <section id="areas" aria-labelledby="regions-title" className="scroll-mt-24 bg-sand py-20 lg:py-28">
      <div className="container-page">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:items-end lg:gap-16">
          <SectionHeading id="regions-title" eyebrow={`Across ${county.name}`}>
            Every community, <span className="font-bold">served on-site.</span>
          </SectionHeading>
          <p data-reveal="fade" className="text-body text-ink/75">
            Our technicians install and support business phone systems, cabling and cameras in each of these areas. Places
            with their own page are linked.
          </p>
        </div>
        <ol data-reveal="fade" className="mt-12 grid gap-px overflow-hidden rounded-[1.5rem] border border-line-light bg-line-light sm:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {county.regions.map((r, i) => (
            <li key={r.name} className="flex flex-col bg-card p-7 lg:p-8">
              <span className="font-display text-small font-bold tabular-nums text-ink/35">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="mt-3 font-display text-title-sm font-bold">{r.name}</h3>
              <p className="mt-1.5 text-body-snug text-ink/70">{r.blurb}</p>
              <ul className="mt-5 flex flex-wrap gap-x-4 gap-y-2 text-body-snug">
                {r.places.map((p) => (
                  <li key={p} className="flex items-center gap-1.5">
                    <MapPin size={14} weight={getCity(p) ? "fill" : "bold"} aria-hidden className={getCity(p) ? "text-brand" : "text-ink/30"} />
                    <PlaceLink slug={p} />
                  </li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

// City page: the business districts, as a numbered list.
export function DistrictList({ districts, place }: { districts: string[]; place: string }) {
  return (
    <div>
      <p className="font-display text-small font-bold uppercase tracking-[0.08em] text-brand-strong">Where we work in {place}</p>
      <ul className="mt-4 divide-y divide-line-light border-y border-line-light">
        {districts.map((d) => (
          <li key={d} className="flex items-center gap-3 py-3.5 text-body-snug">
            <Storefront size={18} weight="bold" aria-hidden className="shrink-0 text-brand" />
            {d}
          </li>
        ))}
      </ul>
    </div>
  );
}
