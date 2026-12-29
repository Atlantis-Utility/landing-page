import Image from "next/image";
import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";

type Props = {
  eyebrow?: string;
  title?: ReactNode;
  /** Line under the heading; pass null for none. */
  subline?: string | null;
  /** Background photo (decorative). `null` or a placeholder shows a plain black band. */
  image?: string | null;
  /** Describes the photo; leave empty only if it adds nothing. */
  imageAlt?: string;
  /** Tailwind object-position class, for photos whose subject isn't centered. */
  imagePosition?: string;
  /** Optional photo credit, shown small in the corner. */
  credit?: ReactNode;
};

export function ClosingCta({
  eyebrow,
  title = (
    <>
      Talk to <span className="font-bold">Atlantis</span>
    </>
  ),
  subline = "Tell us how your business takes calls and we’ll put together a quote.",
  image = null,
  imageAlt = "",
  imagePosition = "object-center",
  credit,
}: Props) {
  // A placeholder photo is treated as no photo: the band shows plain.
  const src = image && !image.includes("placeholder") ? image : null;
  return (
    <section aria-labelledby="cta-title" className="relative isolate overflow-hidden bg-night">
      {src && (
        <>
          <div className="absolute inset-0 -z-10">
            <Image src={src} alt={imageAlt} fill unoptimized className={`object-cover ${imagePosition}`} />
          </div>
          {/* Even scrim keeps white text legible on bright photos; fade grounds the button */}
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-night/45" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-b from-night/0 to-night" />
        </>
      )}

      <div
        className={`container-page flex flex-col items-center text-center text-on-dark ${
          src ? "min-h-[30rem] justify-end pt-32 pb-[5.875rem] lg:h-[35.4375rem]" : "justify-center py-20 lg:py-28"
        }`}
      >
        {eyebrow && (
          <p data-reveal="fade" className="mb-2.5 font-display text-eyebrow leading-5 tracking-[-0.02em]">
            {eyebrow}
          </p>
        )}
        <h2 id="cta-title" data-reveal="lines" className="max-w-[42.75rem] text-cta">
          {title}
        </h2>
        {subline && (
          <p data-reveal="fade" className="mt-4 max-w-[36rem] text-body">
            {subline}
          </p>
        )}
        <ButtonLink href="/contact-us" data-reveal="fade" className="mt-8 w-full sm:w-[18.875rem]">
          Get in Touch with Sales
        </ButtonLink>
      </div>
      {src && credit && <div className="absolute right-4 bottom-3 text-on-dark/55">{credit}</div>}
    </section>
  );
}
