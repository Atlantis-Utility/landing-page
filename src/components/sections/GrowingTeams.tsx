import { Desktop, Keyboard, SignIn } from "@phosphor-icons/react/ssr";
import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/SectionHeading";

// Client copy. Plan availability matches the comparison table in src/content/plans.ts.
const features = [
  {
    icon: SignIn,
    title: "Hot desking",
    body: "Hot desking lets anyone log in to any desk phone.",
    plan: "Premium",
  },
  {
    icon: Desktop,
    title: "Web attendant console",
    body: "A web attendant console lets the front desk answer, hold and transfer from a screen.",
    plan: "Premium",
  },
  {
    icon: Keyboard,
    title: "Key system emulation",
    body: "Key system emulation gives line buttons to teams used to an older system.",
    plan: "Enterprise",
  },
];

const photo = {
  src: "/images/growing-teams-hand-entering-code-on-desk-phone.jpg",
  alt: "Employee entering a code on the keypad of a shared IP desk phone",
};

// Used on the Business Phone Systems and Hosted PBX pages; `id` keeps each
// page's heading id unique.
export function GrowingTeams({ id = "growing-teams-title" }: { id?: string }) {
  return (
    <section aria-labelledby={id} className="pt-20 lg:pt-28">
      <div className="container-page grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div
          data-reveal="wipe"
          className="relative aspect-[596/466] overflow-hidden rounded-[0.625rem] md:aspect-video lg:aspect-[596/466]"
        >
          <Image src={photo.src} alt={photo.alt} fill unoptimized className="object-cover" />
        </div>

        <div>
          <SectionHeading id={id} eyebrow="Built for Growing Teams">
            Features that grow{" "}
            <br className="max-sm:hidden" />
            <span className="font-bold">with your team.</span>
          </SectionHeading>
          <ul className="mt-8 grid gap-4">
            {features.map(({ icon: FIcon, title, body, plan }) => (
              <li key={title} className="flex gap-4 rounded-[0.75rem] border border-line bg-card p-5">
                <span className="flex size-11 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand-strong">
                  <FIcon size={22} aria-hidden="true" />
                </span>
                <span>
                  <span className="flex flex-wrap items-center gap-2">
                    <span className="font-display text-body-sm font-bold">{title}</span>
                    <span className="rounded-full border border-brand-strong px-2.5 py-0.5 text-xs font-bold text-brand-strong">
                      {plan}
                    </span>
                  </span>
                  <span className="mt-1 block text-body-snug text-ink/80">{body}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-5 text-small">
            <Link href="/pricing#compare" className="font-bold text-brand-strong underline underline-offset-4 hover:no-underline">
              Compare plans
            </Link>
          </p>
        </div>
      </div>
    </section>
  );
}
