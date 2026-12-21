import { SectionHeading } from "@/components/ui/SectionHeading";
import type { IndustryPage } from "@/content/industry-pages";
import { IndustryIconSsr } from "./icons";

export function IndustryAudiences({ audiences }: Pick<IndustryPage, "audiences">) {
  return (
    <section aria-labelledby="industry-audiences-title" className="bg-sand py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading id="industry-audiences-title" eyebrow="Who We Work With">
          {audiences.lead} <span className="font-bold">{audiences.bold}</span>
        </SectionHeading>
        <ul className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {audiences.items.map(({ title, body, icon }) => (
            <li key={title} className="border-t-2 border-brand pt-5">
              <IndustryIconSsr name={icon} size={32} className="text-brand" />
              <h3 className="mt-4 font-display text-title-sm font-bold">{title}</h3>
              <p className="mt-2 text-body-snug">{body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
