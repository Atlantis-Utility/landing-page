import Image from "next/image";
import { site } from "@/lib/site";

// The first section under the banner: a photo beside the short history.
export function AboutIntro() {
  return (
    <section aria-labelledby="intro-title" className="bg-canvas py-20 lg:py-32">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-20">
        <div data-reveal="wipe" className="relative aspect-[3/2] overflow-hidden rounded-[0.625rem]">
          <Image
            src="/images/about-team-smiling-in-office-meeting.jpg"
            alt="Business team smiling together during a meeting in a bright office"
            fill
            unoptimized
            sizes="(min-width: 1024px) 55vw, 100vw"
            className="object-cover object-center"
          />
        </div>

        <div>
          <h2 id="intro-title" data-reveal="lines" className="text-h2">
            From desk phones <span className="font-bold">to the cloud.</span>
          </h2>
          <div className="mt-6 space-y-5 text-body text-ink/80">
            <p>
              Our roots go back to {site.foundingYear}, when Affordable Telephone Systems started out in business phone
              systems. Atlantis Utility later took the business on, bringing that experience to a modern way of
              handling business communications.
            </p>
            <p>
              Calls have since moved from copper lines and phone closets to VoIP and the cloud. We’ve changed with
              them, and we keep adapting to what businesses need next.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
