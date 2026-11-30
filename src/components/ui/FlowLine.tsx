// A connector for diagrams: dashes travel along it in the direction the call
// moves (see .flow-line in globals.css). Runs down on small screens and
// across from `lg` up, matching chains that stack on mobile.
export function FlowLine({ className = "", still = false }: { className?: string; still?: boolean }) {
  const line = still ? "" : "flow-line";
  return (
    <span aria-hidden="true" className={`flex items-center justify-center ${className}`}>
      <svg viewBox="0 0 12 40" className="h-8 w-3 lg:hidden">
        <line x1="6" y1="2" x2="6" y2="38" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={line} />
      </svg>
      <svg viewBox="0 0 40 12" preserveAspectRatio="none" className="hidden h-3 w-full lg:block">
        <line x1="2" y1="6" x2="38" y2="6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" vectorEffect="non-scaling-stroke" className={line} />
      </svg>
    </span>
  );
}
