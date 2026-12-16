import type { Icon } from "@phosphor-icons/react";
import {
  Briefcase,
  Buildings,
  CalendarCheck,
  ChartLineUp,
  FirstAidKit,
  GraduationCap,
  Headset,
  MapPinLine,
  Megaphone,
  RocketLaunch,
  Scales,
  Storefront,
  Truck,
  Wrench,
} from "@phosphor-icons/react/ssr";
import { useCases } from "@/content/shared-sms";

// Who it's for: industry cards in two rows that drift in opposite directions
// and pause on hover. Each row is rendered twice for a seamless loop; the copy
// is hidden from screen readers. With reduced motion the rows stay still and
// scroll sideways instead.

const icons: Record<string, Icon> = {
  "Staffing companies": Briefcase,
  "Marketing teams": Megaphone,
  "Appointment setters": CalendarCheck,
  "Home services": Wrench,
  "Property management": Buildings,
  "Law firms": Scales,
  "Small businesses": Storefront,
  Healthcare: FirstAidKit,
  Startups: RocketLaunch,
  Education: GraduationCap,
  Support: Headset,
  Operations: Truck,
  "Sales teams": ChartLineUp,
  Franchises: MapPinLine,
};

type Use = (typeof useCases)[number];

function Card({ use }: { use: Use }) {
  const Glyph = icons[use.title] ?? Briefcase;
  return (
    <li className="flex w-[19rem] shrink-0 flex-col rounded-[1.25rem] border border-line-light bg-card p-5 transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_24px_40px_-28px_rgb(0_0_0/0.35)] motion-reduce:hover:translate-y-0 sm:w-[21rem]">
      <div className="flex items-center gap-3">
        <span className="flex size-10 shrink-0 items-center justify-center rounded-[0.75rem] bg-brand/10 text-brand">
          <Glyph size={22} aria-hidden="true" />
        </span>
        <h3 className="font-display text-card-title font-bold">{use.title}</h3>
      </div>
      <p className="mt-3 text-body-snug text-ink/80">{use.body}</p>
      <div aria-hidden="true" className="mt-auto pt-4">
        <p className="ml-auto max-w-[92%] rounded-[1rem] rounded-br-sm bg-brand px-3.5 py-2 text-small text-on-dark">{use.sample}</p>
      </div>
    </li>
  );
}

function Row({ items, reverse = false }: { items: Use[]; reverse?: boolean }) {
  return (
    <div className="group/row overflow-x-auto [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)] motion-safe:overflow-hidden">
      <div
        className={`flex w-max py-2 motion-safe:animate-[marquee_60s_linear_infinite] motion-safe:group-hover/row:[animation-play-state:paused] ${
          reverse ? "motion-safe:[animation-direction:reverse]" : ""
        }`}
      >
        <ul className="flex gap-4 pr-4">
          {items.map((u) => (
            <Card key={u.title} use={u} />
          ))}
        </ul>
        <ul aria-hidden="true" className="flex gap-4 pr-4 motion-reduce:hidden">
          {items.map((u) => (
            <Card key={u.title} use={u} />
          ))}
        </ul>
      </div>
    </div>
  );
}

export function IndustryPicker() {
  const half = Math.ceil(useCases.length / 2);
  return (
    <div className="grid gap-2">
      <Row items={useCases.slice(0, half)} />
      <Row items={useCases.slice(half)} reverse />
    </div>
  );
}
