/**
 * The mark is the letter itself, set in the brand face rather than traced as a
 * path — it stays a true alpha at any size and can never drift from the type.
 */
export const AlphaMark = ({ className }) => (
  <span
    className={`bg-accent text-on-accent inline-flex items-center justify-center rounded-lg select-none ${className ?? ''}`}
    aria-hidden="true"
  >
    <span className="font-mono leading-none font-semibold">α</span>
  </span>
);
