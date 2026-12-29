import { CheckCircle, UserCircle } from "@phosphor-icons/react/ssr";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { jobIcons } from "./icons";
import { results } from "./ScenarioResults";
import { type Scenario, scenarios } from "./scenarios";
import { ScenarioTabs } from "./ScenarioTabs";

// The heart of the page: routine jobs a business does by hand, what an
// automation does instead, and where a person still decides.
export function EverydayJobs() {
  return (
    <section id="everyday-jobs" aria-labelledby="everyday-jobs-title" className="scroll-mt-24 py-20 lg:py-28">
      <div className="container-page">
        <div className="grid gap-4 lg:grid-cols-2 lg:items-end lg:gap-16">
          <SectionHeading id="everyday-jobs-title" eyebrow="Everyday Jobs, Automated">
            The routine work gets done. <span className="font-bold">Your team decides the rest.</span>
          </SectionHeading>
          <p data-reveal="fade" className="max-w-[34rem] text-body">
            Pick a job your team does by hand today and see how an automation could handle it. These are examples. Yours
            would follow your own steps and rules.
          </p>
        </div>
        <div className="mt-10 lg:mt-14">
          <ScenarioTabs
            items={scenarios.map((s) => {
              const Icon = jobIcons[s.key];
              return { key: s.key, title: s.title, fits: s.fits, icon: <Icon size={20} aria-hidden="true" />, panel: <Panel scenario={s} /> };
            })}
          />
        </div>
      </div>
    </section>
  );
}

function Panel({ scenario: s }: { scenario: Scenario }) {
  const Result = results[s.key];
  return (
    <div className="grid h-full overflow-hidden rounded-[1.5rem] border border-line-light bg-card lg:min-h-[48rem] lg:grid-cols-2">
      <div className="p-6 lg:p-9">
        <h3 className="font-display text-route-title font-bold">{s.title}</h3>
        <p className="mt-5 font-display text-small font-bold text-ink/65">By hand today</p>
        <p className="mt-1 text-body-snug text-ink/80">{s.byHand}</p>

        <p className="mt-7 font-display text-small font-bold text-brand-strong">With automation</p>
        <ol className="mt-3">
          {s.steps.map((step, i) => (
            <li
              key={step.text}
              className="relative grid grid-cols-[1.25rem_minmax(0,1fr)] gap-3.5 pb-5 last:pb-0 motion-safe:animate-[sms-in_0.5s_cubic-bezier(0.22,1,0.36,1)_both]"
              style={{ animationDelay: `${i * 0.12}s` }}
            >
              {i < s.steps.length - 1 && <span aria-hidden="true" className="absolute top-3 bottom-[-0.5rem] left-[0.5625rem] w-0.5 bg-brand/30" />}
              {step.person ? (
                <UserCircle size={24} weight="fill" aria-hidden="true" className="relative -ml-0.5 rounded-full bg-card text-brand" />
              ) : (
                <span aria-hidden="true" className="relative mt-1.5 ml-1 size-3 rounded-full bg-brand" />
              )}
              <div>
                <p className="text-small tabular-nums text-ink/65">
                  {step.when}
                  {step.person && <span className="font-bold text-ink"> · Your team</span>}
                </p>
                <p className={`text-body-snug ${step.person ? "font-bold" : ""}`}>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      {/* The finished work, as a card in the app. */}
      <div className="flex flex-col justify-center bg-soft-glow p-5 lg:p-7">
        <div className="rounded-[1.25rem] border border-line-light bg-card p-5 text-small shadow-[0_30px_60px_-40px_rgb(0_0_0/0.45)] lg:p-6">
          <p className="mb-5 inline-flex items-center gap-1.5 rounded-full bg-status-free/12 px-3 py-1 text-xs font-bold text-status-free">
            <CheckCircle size={14} weight="fill" aria-hidden="true" /> {s.result}
          </p>
          <Result />
        </div>
      </div>
    </div>
  );
}
