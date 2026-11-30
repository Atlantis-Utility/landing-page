import { Receipt } from "@phosphor-icons/react/ssr";
import { checklist } from "@/content/number-porting";

// The five details to find on a current phone bill, as a plain list.
export function ReadyChecklist() {
  return (
    <div className="rounded-[1.25rem] border border-line bg-card p-5 sm:p-8">
      <ul className="grid divide-y divide-line">
        {checklist.map((item) => (
          <li key={item.title} className="flex gap-4 py-4 first:pt-1 last:pb-1">
            <span className="flex size-10 shrink-0 items-center justify-center rounded-full bg-brand/10 text-brand-strong">
              <Receipt size={20} aria-hidden="true" />
            </span>
            <span>
              <span className="block font-display text-card-title font-bold">{item.title}</span>
              <span className="mt-0.5 block text-body-sm text-ink/80">{item.body}</span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
