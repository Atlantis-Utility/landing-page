import type { ReactNode } from "react";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { HeroGlow } from "@/components/ui/HeroGlow";

type Action = { label: string; href: string };

type Props = {
  title: ReactNode;
  body?: ReactNode;
  primary?: Action;
  secondary?: Action;
  /** Shown beside the text on desktop and below it on small screens. */
  media?: ReactNode;
  /** No media: let the heading and body use the full width of the page. */
  wide?: boolean;
  /** In-page links shown along the bottom ("On this page"). */
  contents?: Action[];
  /** Full-width content under the text, such as a product preview. */
  below?: ReactNode;
};

// Inner-page hero: content-height rather than full screen, optionally with
// actions and an index of the page's sections so visitors can jump to what
// they came for. Same night ground and intro sequence as the homepage hero,
// with a smaller title.
export function PageHero({ title, body, primary, secondary, media, contents, below, wide }: Props) {
  return (
    <section aria-labelledby="hero-title" className="relative isolate overflow-hidden bg-night text-on-dark">
      <HeroGlow />
      <div className={`container-page pt-36 lg:pt-44 ${contents ? "" : "pb-16 lg:pb-24"}`}>
        <div className={media ? "grid items-center gap-8 lg:grid-cols-[minmax(0,6fr)_minmax(0,5fr)] lg:gap-14" : ""}>
        <div className={wide ? "max-w-[78rem]" : "max-w-[48rem]"}>
          <h1 id="hero-title" data-intro="lines" className="text-h2">
            {title}
          </h1>

          {body && (
            <p data-intro className={`mt-5 text-body text-on-dark/85 ${wide ? "max-w-[56rem]" : "max-w-[37.5rem]"}`}>
              {body}
            </p>
          )}

          {(primary || secondary) && (
            <div className="mt-8 flex flex-wrap gap-4 sm:gap-5">
              {primary && (
                <ButtonLink href={primary.href} data-intro className="w-full sm:w-auto sm:px-9">
                  {primary.label}
                </ButtonLink>
              )}
              {secondary && (
                <ButtonLink
                  href={secondary.href}
                  data-intro
                  variant="outline-light"
                  className="w-full sm:w-auto sm:px-9"
                >
                  {secondary.label}
                </ButtonLink>
              )}
            </div>
          )}
        </div>
        {media}
        </div>

        {below && <div className="mt-14 lg:mt-20">{below}</div>}

        {contents && (
          <nav
            data-intro
            aria-label="On this page"
            className="mt-14 flex flex-col gap-3 border-t border-on-dark/15 py-5 lg:mt-20 lg:flex-row lg:items-center lg:gap-10"
          >
            <p className="shrink-0 text-small text-on-dark/75">On this page</p>
            <ul className="flex flex-wrap gap-x-6 gap-y-2 font-display text-label font-bold">
              {contents.map((c) => (
                <li key={c.href}>
                  <a
                    href={c.href}
                    className="inline-flex min-h-6 items-center underline-offset-4 transition-colors hover:text-amber hover:underline focus-visible:text-amber"
                  >
                    {c.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        )}
      </div>
    </section>
  );
}
