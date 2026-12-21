import { ButtonLink } from "@/components/ui/ButtonLink";
import type { IndustryPage } from "@/content/industry-pages";

// The question this industry always asks, answered plainly and without a
// compliance claim. See the note in the industry's content file before
// changing the wording.
export function IndustryNote({ note }: { note: NonNullable<IndustryPage["note"]> }) {
  return (
    <section aria-labelledby="industry-note-title">
      <div className="container-page">
        <div className="grid gap-8 rounded-[1.25rem] border border-line bg-card p-7 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)] lg:gap-16 lg:p-12">
          <div>
            <h2 id="industry-note-title" data-reveal="lines" className="text-h2">
              {note.lead} <span className="font-bold">{note.bold}</span>
            </h2>
            <p data-reveal="fade" className="mt-3 text-body">
              {note.body}
            </p>
            <ButtonLink href="/contact-us" variant="outline-brand" className="mt-6 w-full sm:w-auto sm:px-9">
              {note.cta}
            </ButtonLink>
          </div>
          <div>
            <h3 className="font-display text-title-sm font-bold">{note.topicsTitle}</h3>
            <ul className="mt-3 border-b border-line">
              {note.topics.map((topic) => (
                <li key={topic} className="border-t border-line py-3 text-body-snug">
                  {topic}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
