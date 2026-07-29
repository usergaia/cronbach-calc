/**
 * Every value in the calculation points at exactly one cell, so hovering an
 * operand shows precisely where that number came from rather than a whole
 * column the reader still has to search.
 */
export const KEYS = {
  itemCount: 'k',
  itemVariance: (index) => `var:${index}`,
  sumItemVariances: 'sum-var',
  totalVariance: 'total-var',
};

/** Regions of the alpha formula a step's result corresponds to. */
export const PARTS = {
  kFactor: 'kFactor',
  sum: 'sum',
  total: 'total',
  ratio: 'ratio',
  oneMinus: 'oneMinus',
  whole: 'whole',
};

// An inset shadow rather than a ring: rings paint outside the element and get
// clipped by the tables' scroll containers.
//
// A cell sitting in a container corner must also carry that corner's radius
// (`--radius-card` less the 1px border), otherwise the rounded clip slices
// through the mark. See the footer cells in SourceData and ItemStatistics.
const MARK =
  'bg-accent-soft text-accent shadow-[inset_0_0_0_2px_var(--accent)]';

export const marked = (active, key) => (active === key ? MARK : '');

/** Brings a cell into view when its value is clicked in the steps. */
export const revealCell = (key) => {
  const cell = document.querySelector(`[data-cell="${key}"]`);
  cell?.scrollIntoView({ behavior: 'smooth', block: 'center' });
};
