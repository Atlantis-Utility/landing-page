import {
  Check,
  CheckCircle,
  ClockCounterClockwise,
  Globe,
  Network,
  Notebook,
  Phone,
  PhoneCall,
  PlugsConnected,
  ShieldCheck,
  TrendUp,
  WifiHigh,
  Wrench,
} from "@phosphor-icons/react/ssr";
import Image from "next/image";
import { PageHero } from "@/components/sections/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { managedIt as page } from "@/content/it-services";
import { ItServiceShell, Split, TeamCard } from "./shared";

const scopeIcons = {
  internet: Globe,
  firewall: ShieldCheck,
  switches: Network,
  wifi: WifiHigh,
  phones: Phone,
  cabling: PlugsConnected,
};

// Managed IT is about one contact for everything on the network, so the page
// is built around a hub: six things we look after, one call in the middle.
export function ManagedItPage() {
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
        secondary={{ label: "See What We Look After", href: "#managed-scope" }}
        media={
          <div className="relative aspect-[3/2] overflow-hidden rounded-[0.625rem]">
            <Image
              src={page.photo.src}
              alt={page.photo.alt}
              fill
              priority
              unoptimized
              sizes="(min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        }
      />
      <Scope />
      <DayToDay />
      <Fixes />
      <Fit />
      <Steps />
      <section aria-labelledby="managed-team-title">
        <div className="container-page">
          <TeamCard id="managed-team-title" team={page.team} />
        </div>
      </section>
    </ItServiceShell>
  );
}

// Three items either side of the one call that reaches all of them. On small
// screens the call comes first and the items stack below it.
function Scope() {
  const { scope } = page;
  const left = scope.items.slice(0, 3);
  const right = scope.items.slice(3);
  const item = (it: (typeof scope.items)[number], side: "left" | "right") => {
    const Icon = scopeIcons[it.icon];
    return (
      <li key={it.title} className={`relative ${side === "left" ? "lg:pr-14 lg:text-right" : "lg:pl-14"}`}>
        <span
          aria-hidden="true"
          className={`absolute top-5 hidden h-px w-10 bg-line lg:block ${side === "left" ? "right-0" : "left-0"}`}
        />
        <div className={`flex items-center gap-3 ${side === "left" ? "lg:flex-row-reverse" : ""}`}>
          <Icon size={28} aria-hidden="true" className="shrink-0 text-brand" />
          <h3 className="font-display text-title font-bold">{it.title}</h3>
        </div>
        <p className={`mt-2 max-w-[26rem] text-body-snug text-ink/80 ${side === "left" ? "lg:ml-auto" : ""}`}>{it.body}</p>
      </li>
    );
  };

  return (
    <section id="managed-scope" aria-labelledby="managed-scope-title" className="scroll-mt-24 py-20 lg:py-28">
      <div className="container-page">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
          <SectionHeading id="managed-scope-title" eyebrow={scope.eyebrow}>
            <Split h={scope} />
          </SectionHeading>
          <p data-reveal="fade" className="max-w-[34rem] text-body">
            {scope.body}
          </p>
        </div>
        <div className="mt-12 grid gap-10 lg:mt-20 lg:grid-cols-[minmax(0,1fr)_13rem_minmax(0,1fr)] lg:items-center lg:gap-0">
          <ul className="grid gap-10 lg:gap-14">{left.map((it) => item(it, "left"))}</ul>
          <div className="order-first flex justify-center lg:order-none">
            <div className="flex size-44 flex-col items-center justify-center rounded-full border-2 border-brand bg-night p-6 text-center text-on-dark lg:size-52">
              <PhoneCall size={32} weight="fill" aria-hidden="true" className="text-amber" />
              <p className="mt-3 font-display text-title font-bold">{scope.center}</p>
            </div>
          </div>
          <ul className="grid gap-10 lg:gap-14">{right.map((it) => item(it, "right"))}</ul>
        </div>
      </div>
    </section>
  );
}

const dayIcons = [Wrench, TrendUp, ClockCounterClockwise];

function DayToDay() {
  const { dayToDay } = page;
  return (
    <section aria-labelledby="managed-day-title" className="bg-sand py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading id="managed-day-title" eyebrow={dayToDay.eyebrow}>
          <Split h={dayToDay} />
        </SectionHeading>
        <ul className="mt-10 grid gap-10 lg:mt-14 lg:grid-cols-3 lg:gap-12">
          {dayToDay.items.map((d, i) => {
            const Icon = dayIcons[i];
            return (
              <li key={d.title}>
                <span className="flex size-14 items-center justify-center rounded-full bg-card">
                  <Icon size={28} aria-hidden="true" className="text-brand" />
                </span>
                <h3 className="mt-6 font-display text-route-title font-bold">{d.title}</h3>
                <p className="mt-3 text-body text-ink/80">{d.body}</p>
              </li>
            );
          })}
        </ul>
        <div className="mt-12 flex flex-col gap-4 rounded-[1.25rem] bg-card p-7 sm:flex-row sm:items-center sm:gap-6 lg:mt-16 lg:px-10">
          <Notebook size={36} aria-hidden="true" className="shrink-0 text-brand" />
          <p className="text-body">
            <span className="font-display font-bold">{dayToDay.record.title}</span> {dayToDay.record.body}
          </p>
        </div>
      </div>
    </section>
  );
}

// Each problem, what it causes, and what we do about it.
function Fixes() {
  const { fixes } = page;
  return (
    <section aria-labelledby="managed-fixes-title" className="py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading id="managed-fixes-title" eyebrow={fixes.eyebrow}>
          <Split h={fixes} />
        </SectionHeading>
        <ul className="mt-10 lg:mt-14">
          {fixes.items.map((f) => (
            <li
              key={f.topic}
              className="grid gap-x-10 gap-y-3 border-t border-line py-7 last:border-b lg:grid-cols-[minmax(0,4fr)_minmax(0,5fr)_minmax(0,5fr)]"
            >
              <h3 className="font-display text-route-title">{f.topic}</h3>
              <p className="text-body-snug text-ink/80">{f.before}</p>
              <p className="flex gap-3 text-body-snug font-medium">
                <CheckCircle size={24} weight="fill" aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
                {f.after}
              </p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Fit() {
  const { fit } = page;
  return (
    <section aria-labelledby="managed-fit-title" className="bg-sand py-20 lg:py-28">
      <div className="container-page grid gap-10 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-16">
        <div>
          <SectionHeading id="managed-fit-title" eyebrow={fit.eyebrow}>
            <Split h={fit} />
          </SectionHeading>
          <p data-reveal="fade" className="mt-4 max-w-[30rem] text-body">
            {fit.body}
          </p>
        </div>
        <ul className="grid gap-x-10 sm:grid-cols-2">
          {fit.items.map((f) => (
            <li key={f} className="flex gap-3 border-t border-line py-4 text-body-snug">
              <Check size={20} weight="bold" aria-hidden="true" className="mt-0.5 shrink-0 text-brand" />
              {f}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// A real sequence, so it's numbered.
function Steps() {
  const { steps } = page;
  return (
    <section aria-labelledby="managed-steps-title" className="py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading id="managed-steps-title" eyebrow={steps.eyebrow}>
          <Split h={steps} />
        </SectionHeading>
        <p data-reveal="fade" className="mt-4 max-w-[34rem] text-body">
          {steps.body}
        </p>
        <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4 lg:gap-0 lg:divide-x lg:divide-line">
          {steps.items.map((step, i) => (
            <li key={step.title} className="border-t-2 border-brand pt-6 lg:px-8 lg:first:pl-0 lg:last:pr-0">
              <p aria-hidden="true" className="font-display text-number text-brand">
                {i + 1}
              </p>
              <h3 className="mt-4 font-display text-route-title font-bold">{step.title}</h3>
              <p className="mt-2 text-body-snug text-ink/80">{step.body}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
