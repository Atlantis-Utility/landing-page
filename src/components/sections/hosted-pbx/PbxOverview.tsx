import Link from "next/link";
import { pbxFacts } from "@/content/hosted-pbx";
import { PbxDiagram } from "./PbxDiagram";

// The definition as one large statement, for anyone who searched the term, then
// a diagram of how it works and the four facts a buyer asks next.
export function PbxOverview() {
  return (
    <section aria-labelledby="pbx-overview-title" className="py-20 lg:py-28">
      <div className="container-page">
        <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.4fr)] lg:gap-12">
          <h2 id="pbx-overview-title" data-reveal="lines" className="font-display text-title-lg font-bold">
            What is a hosted VoIP PBX?
          </h2>
          <div>
            <p className="font-display text-route-title">
              A hosted VoIP PBX is a complete business phone system that runs in
              the cloud instead of on equipment in your office.
            </p>
            <p className="mt-5 max-w-[46rem] text-body">
              It handles everything a traditional PBX does, including extensions,
              menus, transfers and call routing, and connects your team over the
              internet. You get the features of a larger phone system without a
              phone closet to look after, and you manage your settings online.
            </p>
            <p className="mt-4 max-w-[46rem] text-body">
              A traditional PBX is a box of equipment in your building that you buy, power and pay to maintain. With
              a hosted PBX, that system lives in a secure data center instead, and your phones connect to it over
              your internet connection. Add video, chat and messaging on top and it becomes{" "}
              <Link
                href="/ucaas"
                className="font-medium text-brand-strong underline underline-offset-4 hover:no-underline focus-visible:no-underline"
              >
                UCaaS (unified communications)
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="mt-10 lg:mt-14">
          <PbxDiagram />
        </div>

        <dl className="mt-6 grid gap-x-8 rounded-[0.625rem] border border-line bg-card px-6 py-2 sm:grid-cols-2 lg:grid-cols-4 lg:py-3">
          {pbxFacts.map((fact) => (
            <div key={fact.label} className="py-4">
              <dt className="text-small">{fact.label}</dt>
              <dd className="mt-1 font-display text-title-sm font-bold">{fact.value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
