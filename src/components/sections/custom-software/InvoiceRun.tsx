import { Check, UserCircle } from "@phosphor-icons/react/ssr";
import type { ReactNode } from "react";

// Hero picture: a supplier's paper invoice with the details an automation reads
// marked on it, and the log of what happened to it. The supplier and amounts
// are made up. The caption says it in words.

function Read({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <span className={`bg-amber/30 px-1 py-0.5 shadow-[inset_0_-2px_0_var(--color-amber)] ${className}`}>{children}</span>;
}

const lines = [
  { item: "Copper fittings, box", qty: "12", amount: "$462.00" },
  { item: "Pipe insulation, roll", qty: "4", amount: "$245.00" },
];

const log = [
  { time: "6:02", text: "Invoice arrives by email" },
  { time: "6:02", text: "Supplier, total and due date read" },
  { time: "6:03", text: "Matches purchase order 1182" },
  { time: "6:03", text: "Entered in your accounting" },
];

export function InvoiceRun() {
  return (
    <figure data-intro className="mt-6 lg:mt-0">
      <div aria-hidden="true" className="select-none pb-6 sm:grid sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] sm:items-end lg:block">
        {/* The paper: square corners and ruled lines, like the real thing. */}
        <div className="mr-6 bg-card p-5 text-[0.8125rem] leading-[1.4] text-ink shadow-[0_40px_80px_-40px_rgb(0_0_0/0.9)] sm:mr-0 sm:p-6 lg:mr-20">
          <div className="flex items-start justify-between gap-4">
            <div>
              <p className="font-display text-body-sm font-bold">
                <Read>Ridgeline Supply</Read>
              </p>
              <p className="mt-1.5 px-1 text-ink/60">Invoice 20418</p>
            </div>
            <p className="text-right text-ink/60">
              Due
              <span className="mt-0.5 block font-bold text-ink">
                <Read>Jan 15</Read>
              </span>
            </p>
          </div>
          <table className="mt-5 w-full border-t border-ink">
            <tbody>
              {lines.map((l) => (
                <tr key={l.item} className="border-b border-line-light">
                  <td className="py-2">{l.item}</td>
                  <td className="py-2 text-right tabular-nums text-ink/60">{l.qty}</td>
                  <td className="py-2 text-right tabular-nums">{l.amount}</td>
                </tr>
              ))}
              <tr>
                <td className="pt-2 text-ink/60" colSpan={2}>
                  Tax
                </td>
                <td className="pt-2 text-right tabular-nums">$51.26</td>
              </tr>
              <tr className="font-bold">
                <td className="pt-2 pb-8 lg:pb-14" colSpan={2}>
                  Total
                </td>
                <td className="pt-2 pb-8 text-right align-top tabular-nums lg:pb-14">
                  <Read>$758.26</Read>
                </td>
              </tr>
            </tbody>
          </table>
        </div>

        {/* What happened to it, in order. */}
        <div className="relative -mt-6 ml-6 border-l-4 border-brand bg-[#1d2125] p-5 text-small text-on-dark sm:mt-0 sm:-mb-6 sm:-ml-3 lg:-mt-9 lg:ml-24">
          <ol className="grid gap-2.5">
            {log.map((l, i) => (
              <li
                key={l.text}
                className="grid grid-cols-[2.25rem_minmax(0,1fr)_1rem] items-start gap-2 motion-safe:animate-[sms-in_0.6s_cubic-bezier(0.22,1,0.36,1)_both]"
                style={{ animationDelay: `${1 + i * 0.45}s` }}
              >
                <span className="tabular-nums text-on-dark/65">{l.time}</span>
                <span>{l.text}</span>
                <Check size={16} weight="bold" className="mt-0.5 text-amber" />
              </li>
            ))}
          </ol>
          <p
            className="mt-4 flex items-center gap-2 border-t border-on-dark/15 pt-3.5 font-bold motion-safe:animate-[sms-in_0.6s_cubic-bezier(0.22,1,0.36,1)_both]"
            style={{ animationDelay: "2.9s" }}
          >
            <UserCircle size={20} weight="fill" className="shrink-0 text-amber" /> You approve the payment
          </p>
        </div>
      </div>
      <figcaption className="mt-5 text-small text-on-dark/75">
        Example: a supplier invoice is read, checked and entered before anyone sits down. You only approve it.
      </figcaption>
    </figure>
  );
}
