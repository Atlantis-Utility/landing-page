import { ArrowsClockwise, Buildings, Headset, HouseLine, Plugs, UserPlus } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { pbxAudiences } from "@/content/hosted-pbx";

const icons = [ArrowsClockwise, Buildings, HouseLine, Plugs, UserPlus, Headset];

// Who a hosted PBX suits, on a dark band: each kind of business set as a
// short statement it can recognise itself in.
export function PbxAudience() {
  return (
    <section aria-labelledby="pbx-audience-title" className="bg-night py-20 text-on-dark lg:py-28">
      <div className="container-page">
        <p data-reveal="fade" className="font-display text-eyebrow text-amber">
          Who It’s For
        </p>
        <h2 id="pbx-audience-title" data-reveal="lines" className="max-w-[46rem] text-h2">
          Made for businesses that need <span className="font-bold">a phone system that keeps up.</span>
        </h2>

        <ul className="mt-12 grid gap-x-10 border-t border-on-dark/20 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {pbxAudiences.map((a, i) => {
            const AIcon = icons[i];
            return (
              <li key={a.title} className="border-b border-on-dark/20 py-8">
                <AIcon size={32} aria-hidden="true" className="text-amber" />
                <h3 className="mt-4 font-display text-title font-bold">{a.title}</h3>
                <p className="mt-2 text-body-snug text-on-dark/85">{a.body}</p>
                {a.link && (
                  <Link
                    href={a.link.href}
                    className="mt-3 inline-block text-small font-bold text-amber underline underline-offset-4 hover:no-underline"
                  >
                    {a.link.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
