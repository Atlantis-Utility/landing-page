import Image from "next/image";

export const ceo = {
  name: "Baljinder Singh",
  role: "CEO",
  photo: "/images/atlantis-baljinder-singh-ceo.jpg",
};

// The CEO on the soft sand glow used by the contact page: a portrait and his
// bio, in the client's words.
export function AboutLeader() {
  return (
    <section id="leadership" aria-labelledby="leader-title" className="relative isolate overflow-hidden bg-soft-glow py-20 text-ink lg:py-32">
      <div className="container-page grid items-center gap-12 lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] lg:gap-20">
        <div
          data-reveal="wipe"
          className="relative mx-auto aspect-[4/5] w-full max-w-[26rem] overflow-hidden rounded-[0.625rem] lg:mx-0 lg:max-w-none"
        >
          <Image
            src={ceo.photo}
            alt="Baljinder Singh, CEO of Atlantis, smiling outside the office"
            fill
            unoptimized
            sizes="(min-width: 1024px) 40vw, 90vw"
            className="object-cover"
          />
        </div>

        <div>
          <p className="font-display text-eyebrow text-subhead">Leadership</p>
          <h2 id="leader-title" className="mt-3 text-h2">
            <span className="font-bold">{ceo.name}</span>, {ceo.role}
          </h2>
          <div className="mt-8 max-w-[38rem] space-y-5 border-l-2 border-brand pl-6 text-body text-ink/80">
            <p>
              Baljinder brings nearly thirty years of technology experience, with a background in developing large
              systems and solving complex business challenges. His approach puts people first, with an emphasis on
              clear communication and support when customers need guidance.
            </p>
            <p>
              He believes technology should be practical, easy to use and aligned with how a business operates. That
              starts with understanding your priorities, explaining the available options and helping you choose
              solutions that make sense for your business.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
