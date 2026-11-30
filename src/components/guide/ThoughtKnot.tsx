/** Small static "loop → line → point" mark used beside guide CTAs. */
export const ThoughtMark = ({ className = "" }: { className?: string }) => (
  <svg viewBox="0 0 64 24" className={className} fill="none" aria-hidden="true" focusable="false">
    <path
      d="M4 12c0-5 6-8 9-4s-1 9-4 7 1-9 6-9 6 6 6 6h34"
      stroke="currentColor"
      strokeOpacity="0.45"
      strokeWidth="1.5"
      strokeLinecap="round"
    />
    <circle cx="57" cy="12" r="3.2" fill="hsl(var(--gold))" />
  </svg>
);
