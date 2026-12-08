import { SectionHeading } from "@/components/ui/SectionHeading";
import type { IndustryPage } from "@/content/industry-pages";
import { ProblemPanels } from "./ProblemPanels";

// Starts from what the visitor already recognises, then shows the fix.
export function PhoneProblems({ problems }: Pick<IndustryPage, "problems">) {
  return (
    <section aria-labelledby="phone-problems-title" className="py-20 lg:py-28">
      <div className="container-page">
        <SectionHeading id="phone-problems-title" eyebrow="Common Problems">
          {problems.lead} <br className="max-sm:hidden" />
          <span className="font-bold">{problems.bold}</span>
        </SectionHeading>
        <div className="mt-10 lg:mt-14">
          <ProblemPanels items={problems.items} />
        </div>
      </div>
    </section>
  );
}
