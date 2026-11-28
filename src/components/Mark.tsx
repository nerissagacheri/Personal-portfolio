/** Monogram: an N drawn as four connected nodes, with the signal arriving at the last. */
export default function Mark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path d="M7 25V7l18 18V7" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
      <circle cx="7" cy="25" r="3.2" fill="currentColor" />
      <circle cx="7" cy="7" r="3.2" fill="currentColor" />
      <circle cx="25" cy="25" r="3.2" fill="currentColor" />
      <circle cx="25" cy="7" r="4" fill="#ccff4d" />
    </svg>
  );
}
