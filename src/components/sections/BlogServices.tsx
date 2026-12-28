import { ArrowRight } from "@phosphor-icons/react/ssr";
import Link from "next/link";
import { getPage, isLive } from "@/lib/pages";

// "Related Atlantis services" band at the end of a blog post: links each guide
// to the service pages it talks about. Used by PostPage and the long-form
// guides under src/app/blog/*. Only live pages are linked.

const blurbs: Record<string, string> = {
  "/business-phone-systems": "Desk phones, apps and call routing set up for your team.",
  "/business-voip": "Cloud calling on your business number, at the desk or on a cell.",
  "/hosted-voip-pbx": "Menus, ring groups and extensions, run in the cloud.",
  "/number-porting": "Check whether your current numbers can move to Atlantis.",
  "/business-sms": "Text customers from your business number.",
  "/shared-sms": "One team inbox for your business texts.",
  "/pricing": "Plans from $19.99 per user per month.",
  "/products": "Grandstream and Yealink phones, set up before they ship.",
  "/pots-line-replacement": "Move alarms, elevators and fax off retiring copper lines.",
  "/sip-trunking": "Connect the phone system you have to modern lines.",
  "/features": "Call routing, voicemail to email, recording and more.",
  "/ai-voice-agents/ai-receptionist": "An AI receptionist that answers when your team can't.",
};

export const blogServices: Record<string, string[]> = {
  "real-cost-of-missed-business-calls": ["/business-phone-systems", "/ai-voice-agents/ai-receptionist", "/features", "/pricing"],
  "copper-line-retirement": ["/pots-line-replacement", "/number-porting", "/hosted-voip-pbx", "/products"],
  "signs-your-phone-system-is-costing-you-customers": ["/business-phone-systems", "/hosted-voip-pbx", "/features", "/pricing"],
  "what-to-expect-when-switching-phone-systems": ["/number-porting", "/hosted-voip-pbx", "/products", "/pricing"],
  "voip-phone": ["/products", "/business-voip", "/hosted-voip-pbx", "/pricing"],
  "report-voip-calls": ["/business-voip", "/features", "/number-porting", "/pricing"],
  "voip-services": ["/business-voip", "/features", "/number-porting", "/pricing"],
  "voip-number": ["/number-porting", "/business-sms", "/shared-sms", "/pricing"],
  "multi-line-phone-systems-small-business": ["/business-phone-systems", "/hosted-voip-pbx", "/products", "/pricing"],
  "sip-phone": ["/products", "/number-porting", "/hosted-voip-pbx", "/sip-trunking"],
  "voip-landline": ["/pots-line-replacement", "/number-porting", "/sip-trunking", "/hosted-voip-pbx"],
  "voip-caller": ["/business-voip", "/business-sms", "/ai-voice-agents/ai-receptionist", "/pricing"],
  "pbx-phone-system": ["/hosted-voip-pbx", "/sip-trunking", "/pots-line-replacement", "/products"],
  "multi-line-phone-system": ["/business-phone-systems", "/hosted-voip-pbx", "/products", "/ai-voice-agents/ai-receptionist"],
};

export function BlogServices({ slug }: { slug: string }) {
  const links = (blogServices[slug] ?? []).filter((href) => isLive(href) && getPage(href));
  if (!links.length) return null;
  const id = `${slug}-services`;

  return (
    <section aria-labelledby={id} className="border-t border-line-light bg-white py-16 lg:py-20">
      <div className="container-page">
        <p className="font-display text-eyebrow text-subhead">Put this guide to work</p>
        <h2 id={id} data-reveal="lines" className="mt-2 font-display text-h2 font-bold text-ink">
          Related Atlantis services
        </h2>
        <ul data-reveal="fade" className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {links.map((href) => (
            <li key={href}>
              <Link
                href={href}
                className="group flex h-full flex-col rounded-2xl border border-line-light bg-white p-6 !text-ink !no-underline shadow-sm transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-lg"
              >
                <span className="font-display text-title-sm font-bold">{getPage(href)!.label ?? getPage(href)!.title}</span>
                <span className="mt-2 flex-1 text-body-sm text-ink/70">{blurbs[href]}</span>
                <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-brand-strong">
                  Learn more
                  <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
