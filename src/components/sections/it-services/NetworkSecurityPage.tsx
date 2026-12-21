import { Check, UserMinus, UserPlus } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import type { ReactNode } from "react";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { networkSecurity as page } from "@/content/it-services";
import { ItServiceShell, Split, TeamCard } from "./shared";

// Network security works in layers, so the page shows them nested: the edge
// of the network on the outside, the people who use it at the centre.
export function NetworkSecurityPage() {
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
        secondary={{ label: "See How We Protect It", href: "#security-layers" }}
      />
      <Layers />
      <Gaps />
      <Staff />
      <section aria-labelledby="security-team-title">
        <div className="container-page">
          <TeamCard id="security-team-title" team={page.team} />
        </div>
      </section>
    </ItServiceShell>
  );
}

const layerTones = ["bg-sand", "bg-canvas", "bg-sand", "bg-card"];

function Layers() {
  const { layers } = page;
  // Built from the innermost layer out, so each one wraps the next.
  const nested = layers.items.reduceRight<ReactNode>(
    (inner, layer, i) => (
      <div
        className={`rounded-[1.25rem] border border-line p-4 sm:p-6 lg:p-8 ${layerTones[i]}`}
      >
        <div className="grid gap-5 lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)] lg:gap-12">
          <div>
            <p className="font-display text-small font-bold text-brand-strong">
              Layer {i + 1}: {layer.label}
            </p>
            <h3 className="mt-2 font-display text-title-lg font-bold">{layer.title}</h3>
            <p className="mt-2 max-w-[30rem] text-body-snug text-ink/80">{layer.body}</p>
          </div>
          <ul className="grid content-start gap-2.5">
            {layer.points.map((p) => (
              <li key={p} className="flex gap-3 text-body-snug">
                <Check size={20} weight="bold" aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
                {p}
              </li>
            ))}
          </ul>
        </div>
        {inner && <div className="mt-6 lg:mt-8">{inner}</div>}
      </div>
    ),
    null,
  );

  return (
    <section id="security-layers" aria-labelledby="security-layers-title" className="scroll-mt-24 py-20 lg:py-28">
      <div className="container-page">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
          <SectionHeading id="security-layers-title" eyebrow={layers.eyebrow}>
            <Split h={layers} />
          </SectionHeading>
          <p data-reveal="fade" className="max-w-[34rem] text-body">
            {layers.body}
          </p>
        </div>
        <div className="mt-10 lg:mt-14">{nested}</div>
      </div>
    </section>
  );
}

function Gaps() {
  const { gaps } = page;
  return (
    <section id="security-gaps" aria-labelledby="security-gaps-title" className="scroll-mt-24 bg-sand py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading id="security-gaps-title" eyebrow={gaps.eyebrow}>
          <Split h={gaps} />
        </SectionHeading>
        <ul className="mt-10 grid gap-6 md:grid-cols-2 lg:mt-14 lg:gap-8">
          {gaps.items.map((g) => (
            <li key={g.topic} className="flex flex-col rounded-[1.25rem] bg-card p-7 lg:p-9">
              <h3 className="font-display text-route-title font-bold">{g.topic}</h3>
              <dl className="mt-5 grid gap-4 border-t border-line pt-5">
                <div>
                  <dt className="font-display text-small font-bold text-ink/70">What we often find</dt>
                  <dd className="mt-1 text-body-snug text-ink/80">{g.before}</dd>
                </div>
                <div>
                  <dt className="font-display text-small font-bold text-brand-strong">What we do</dt>
                  <dd className="mt-1 text-body-snug font-medium">{g.after}</dd>
                </div>
              </dl>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Staff() {
  const { staff } = page;
  const list = (title: string, items: string[], Icon: typeof UserPlus) => (
    <div className="border-t border-line pt-6">
      <div className="flex items-center gap-3">
        <Icon size={26} aria-hidden="true" className="text-brand" />
        <h3 className="font-display text-title font-bold">{title}</h3>
      </div>
      <ul className="mt-4 grid gap-2.5">
        {items.map((it) => (
          <li key={it} className="flex gap-3 text-body-snug">
            <Check size={20} weight="bold" aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
            {it}
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <section aria-labelledby="security-staff-title" className="py-20 lg:py-28">
      <div className="container-page grid gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="relative aspect-[3/2] overflow-hidden rounded-[0.625rem] lg:order-last lg:aspect-auto">
          <Image src={page.photo.src} alt={page.photo.alt} fill unoptimized sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
        </div>
        <div>
          <SectionHeading id="security-staff-title" eyebrow={staff.eyebrow}>
            <Split h={staff} />
          </SectionHeading>
          <p data-reveal="fade" className="mt-4 max-w-[34rem] text-body">
            {staff.body}
          </p>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            {list(staff.joins.title, staff.joins.items, UserPlus)}
            {list(staff.leaves.title, staff.leaves.items, UserMinus)}
          </div>
        </div>
      </div>
    </section>
  );
}
