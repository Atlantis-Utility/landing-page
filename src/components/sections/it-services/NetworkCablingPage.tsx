import { Check, Desktop, HardDrives, SecurityCamera, WifiHigh, WarningCircle } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { networkCabling as page } from "@/content/it-services";
import { ItServiceShell, Split, TeamCard } from "./shared";

const placeIcons = { desk: Desktop, wifi: WifiHigh, camera: SecurityCamera, closet: HardDrives };

// Cabling is physical, so the page follows the cable: the route of one run
// from the desk to the closet, where runs go in an office, then the signs
// it needs work and how to plan it around a move.
export function NetworkCablingPage() {
  return (
    <ItServiceShell page={page}>
      <PageHero
        title={
          <>
            {page.hero.lead} <br className="max-sm:hidden" />
            <span className="font-bold text-balance sm:block">{page.hero.bold}</span>
          </>
        }
        body={page.hero.body}
        primary={{ label: "Talk to Atlantis", href: "/contact-us" }}
        secondary={{ label: "Follow a Cable", href: "#cabling-route" }}
      />
      <Route />
      <Places />
      <Signs />
      <Move />
      <section aria-labelledby="cabling-team-title" className="pt-20 lg:pt-28">
        <div className="container-page">
          <TeamCard
            id="cabling-team-title"
            team={page.team}
            footer={
              <div className="mt-10 border-t border-on-dark/20 pt-8 lg:mt-14">
                <h3 className="font-display text-title font-bold">{page.team.leaves.title}</h3>
                <ul className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-4 lg:gap-8">
                  {page.team.leaves.items.map((it) => (
                    <li key={it} className="flex gap-3 text-body-snug text-on-dark/85">
                      <Check size={20} weight="bold" aria-hidden="true" className="mt-0.5 shrink-0 text-amber" />
                      {it}
                    </li>
                  ))}
                </ul>
              </div>
            }
          />
        </div>
      </section>
    </ItServiceShell>
  );
}

// One cable's route, drawn as a line with a stop at each part. A physical
// sequence, so it's numbered.
function Route() {
  const { route } = page;
  return (
    <section id="cabling-route" aria-labelledby="cabling-route-title" className="scroll-mt-24 py-20 lg:py-28">
      <div className="container-page">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
          <SectionHeading id="cabling-route-title" eyebrow={route.eyebrow}>
            <Split h={route} />
          </SectionHeading>
          <p data-reveal="fade" className="max-w-[34rem] text-body">
            {route.body}
          </p>
        </div>
        {/* A plain list with the step number as text, so the number isn't read or shown twice. */}
        <ul className="relative mt-12 grid gap-10 lg:mt-16 lg:grid-cols-4 lg:gap-8">
          <span aria-hidden="true" className="absolute top-6 right-[12.5%] left-[12.5%] hidden h-1 rounded-full bg-brand-gradient lg:block" />
          {route.items.map((s, i) => (
            <li key={s.title} className="relative grid grid-cols-[3rem_minmax(0,1fr)] gap-5 lg:block lg:text-center">
              <span className="relative flex size-12 items-center justify-center rounded-full border-2 border-brand bg-canvas font-display text-title font-bold text-brand-strong lg:mx-auto"
              >
                {i + 1}
              </span>
              <div className="lg:mt-6">
                <h3 className="font-display text-title font-bold">{s.title}</h3>
                <p className="mt-2 text-body-snug text-ink/80 lg:mx-auto lg:max-w-[16rem]">{s.body}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Places() {
  const { places } = page;
  return (
    <section aria-labelledby="cabling-places-title" className="bg-sand py-20 lg:py-28">
      <div className="container-page">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
          <SectionHeading id="cabling-places-title" eyebrow={places.eyebrow}>
            <Split h={places} />
          </SectionHeading>
          <p data-reveal="fade" className="max-w-[34rem] text-body">
            {places.body}
          </p>
        </div>
        <ul className="mt-10 grid gap-6 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {places.items.map(({ icon, place, body }) => {
            const Icon = placeIcons[icon];
            return (
              <li key={place} className="rounded-[1.25rem] bg-card p-7">
                <Icon size={32} aria-hidden="true" className="text-brand" />
                <h3 className="mt-6 font-display text-title font-bold">{place}</h3>
                <p className="mt-2 text-body-snug text-ink/80">{body}</p>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

function Signs() {
  const { signs } = page;
  return (
    <section aria-labelledby="cabling-signs-title" className="py-20 lg:py-28">
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[3/2] overflow-hidden rounded-[0.625rem] lg:aspect-auto">
          <Image src={page.photo.src} alt={page.photo.alt} fill unoptimized sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div>
          <SectionHeading id="cabling-signs-title" eyebrow={signs.eyebrow}>
            <Split h={signs} />
          </SectionHeading>
          <p data-reveal="fade" className="mt-4 max-w-[34rem] text-body">
            {signs.body}
          </p>
          <ul className="mt-8 border-b border-line">
            {signs.items.map((s) => (
              <li key={s} className="flex gap-3 border-t border-line py-3.5 text-body-snug">
                <WarningCircle size={22} aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
                {s}
              </li>
            ))}
          </ul>
          <p className="mt-6 max-w-[34rem] text-body font-medium">{signs.close}</p>
        </div>
      </div>
    </section>
  );
}

function Move() {
  const { move } = page;
  return (
    <section aria-labelledby="cabling-move-title" className="bg-sand py-20 lg:py-28">
      <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <SectionHeading id="cabling-move-title" eyebrow={move.eyebrow}>
            <Split h={move} />
          </SectionHeading>
          <p data-reveal="fade" className="mt-4 max-w-[30rem] text-body">
            {move.body}
          </p>
        </div>
        <ol className="border-l-2 border-brand">
          {move.items.map((m) => (
            <li key={m.when} className="relative pb-10 pl-8 last:pb-0">
              <span aria-hidden="true" className="absolute top-1.5 -left-[0.4375rem] size-3 rounded-full bg-brand" />
              <h3 className="font-display text-route-title font-bold">{m.when}</h3>
              <p className="mt-2 max-w-[34rem] text-body-snug text-ink/80">{m.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
