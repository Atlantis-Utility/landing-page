import { compareGroups, plans, type Cell } from "./plans";

// Plan availability lines for pages outside the pricing table, worked out
// from the comparison table in ./plans.ts so they can't drift from it.
//
//   planNote("Call recording")                  -> "Included on Pro and up"
//   planNote("Mobile app", "Desktop app")       -> "Mobile app on every plan, desktop app on Pro and up"
//   planNote(["Ring groups and hunt groups", "Ring groups"], "Call queues")
//                                               -> "Ring groups on Pro and up, call queues on Premium and up"
//
// Each feature is a row name from compareGroups, or [row name, label to show].
// An unknown row name fails the build.

type FeatureRef = string | [row: string, label: string];

const rows = new Map(compareGroups.flatMap((g) => g.rows).map((r) => [r.name, r.values] as const));

function values(row: string): readonly Cell[] {
  const found = rows.get(row);
  if (!found) throw new Error(`planNote: "${row}" is not a row in the plan comparison (src/content/plans.ts)`);
  return found;
}

/** Where a feature is available: "every plan", "Pro and up", "Enterprise", "add-on" or "none". */
export function availability(row: string): string {
  const v = values(row);
  if (v.every((c) => c === "addon")) return "add-on";
  const first = v.findIndex((c) => c !== "none" && c !== "addon");
  if (first === -1) return "none";
  if (first === 0) return "every plan";
  if (first === plans.length - 1) return plans[first].name;
  return `${plans[first].name} and up`;
}

/** True when the feature is included (not an add-on) on every plan. */
export const onEveryPlan = (row: string) => availability(row) === "every plan";

/** The plan a feature starts on, phrased for a sentence: "on every plan", "on Pro and up", "as an add-on". */
export function planPhrase(row: string): string {
  const a = availability(row);
  if (a === "add-on") return "as an add-on";
  if (a === "none") throw new Error(`planNote: "${row}" is not on any plan`);
  return `on ${a}`;
}

const lowerFirst = (s: string) => (/^[A-Z][a-z]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);

export function planNote(...features: FeatureRef[]): string {
  if (features.length === 1) {
    const row = typeof features[0] === "string" ? features[0] : features[0][0];
    const phrase = planPhrase(row);
    return phrase === "as an add-on" ? "Available as an add-on" : `Included ${phrase}`;
  }
  // Features on the same plan share one phrase: "ring groups and call parking on Pro and up".
  const groups = new Map<string, string[]>();
  features.forEach((f, i) => {
    const [row, label] = typeof f === "string" ? [f, f] : f;
    const phrase = planPhrase(row);
    groups.set(phrase, [...(groups.get(phrase) ?? []), i === 0 ? label : lowerFirst(label)]);
  });
  return [...groups]
    .map(([phrase, labels]) => `${labels.length > 1 ? `${labels.slice(0, -1).join(", ")} and ${labels.at(-1)}` : labels[0]} ${phrase}`)
    .join(", ");
}

/** The lowest plan's monthly price per user, e.g. "$19.99". */
export const startingPrice = plans[0].price;
