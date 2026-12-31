/** A plus whose upright bar turns until it lies flat, leaving a minus. */
export function ToggleIcon({ isOpen }: { isOpen: boolean }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      className="size-6 shrink-0"
    >
      <path d="M5 11h14v2H5z" />
      <path
        d="M11 5h2v14h-2z"
        className={`origin-center transition-transform duration-450 ease-glide ${isOpen ? "rotate-90" : ""}`}
      />
    </svg>
  );
}
