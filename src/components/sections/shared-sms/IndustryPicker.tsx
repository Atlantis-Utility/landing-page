import Image from "next/image";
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

const slug = (title: string) => title.toLowerCase().replace(/[^a-z]+/g, "-");

function Card({ use }: { use: Use }) {
  const Glyph = icons[use.title] ?? Briefcase;
  return (
    <li className="flex w-[19rem] shrink-0 flex-col overflow-hidden rounded-[1.25rem] border border-line-light bg-card transition-[translate,box-shadow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1 hover:shadow-[0_24px_40px_-28px_rgb(0_0_0/0.35)] motion-reduce:hover:translate-y-0 sm:w-[21rem]">
      <div className="group/photo relative aspect-[16/9] overflow-hidden bg-sand">
        <Image
          src={`/images/shared-sms/industry-${slug(use.title)}.webp`}
          alt=""
          width={640}
          height={360}
          unoptimized
          loading="lazy"
          className="size-full object-cover transition-transform duration-700 ease-out group-hover/photo:scale-105"
        />
        <span className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-night/55 to-transparent" />
        <span className="absolute bottom-3 left-4 flex items-center gap-2 rounded-full bg-card/95 py-1 pr-3 pl-1 shadow-[0_4px_12px_-4px_rgb(0_0_0/0.3)]">
          <span className="flex size-7 items-center justify-center rounded-full bg-brand text-on-dark">
            <Glyph size={15} aria-hidden="true" />
          </span>
          <h3 className="font-display text-small font-bold">{use.title}</h3>
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <p className="text-body-snug text-ink/80">{use.body}</p>
        <div aria-hidden="true" className="mt-auto pt-4">
          <p className="ml-auto max-w-[92%] rounded-[1rem] rounded-br-sm bg-brand px-3.5 py-2 text-small text-on-dark">{use.sample}</p>
        </div>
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
