import { useState } from 'react';
import { FiCheck, FiChevronDown, FiHelpCircle, FiX } from 'react-icons/fi';

const STEPS = [
  {
    title: 'Add your data',
    body: 'Upload a CSV, XLSX or XLS file, or enter responses directly in the grid.',
  },
  {
    title: 'Review your data',
    body: 'Use one row per respondent and one column per item. Every cell must contain a number.',
  },
  {
    title: 'Calculate',
    body: 'You receive the coefficient, its interpretation, and the full calculation.',
  },
];

const RULES = [
  { ok: true, text: 'Raw numeric responses for a single subscale' },
  { ok: true, text: 'The same number of items for every respondent' },
  { ok: false, text: 'Header rows or label columns' },
  { ok: false, text: 'Empty or non-numeric cells' },
  { ok: false, text: 'Fewer than 2 respondents or 2 items' },
];

export const Guide = () => {
  const [open, setOpen] = useState(false);

  return (
    <div className="rounded-card border-line bg-raised overflow-hidden border">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        aria-expanded={open}
        className="hover:bg-sunken flex w-full items-center gap-2 px-4 py-3 text-left transition-colors"
      >
        <FiHelpCircle className="text-accent h-4 w-4 shrink-0" />
        <span className="text-ink flex-1 text-sm font-medium">
          How does it work?
        </span>
        <FiChevronDown
          className={`text-subtle h-4 w-4 shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
        />
      </button>

      {open && (
        <div className="animate-rise border-line grid gap-6 border-t px-4 py-5 md:grid-cols-2">
          <ol className="space-y-4">
            {STEPS.map((step, i) => (
              <li key={step.title} className="flex gap-3">
                <span className="bg-accent-soft text-accent flex h-6 w-6 shrink-0 items-center justify-center rounded-full font-mono text-xs font-medium">
                  {i + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-ink text-sm font-medium">{step.title}</p>
                  <p className="text-muted mt-0.5 text-sm">{step.body}</p>
                </div>
              </li>
            ))}
          </ol>

          <ul className="md:border-line space-y-2 md:border-l md:pl-6">
            {RULES.map((rule) => (
              <li key={rule.text} className="flex items-start gap-2 text-sm">
                {rule.ok ? (
                  <FiCheck className="text-positive mt-0.5 h-4 w-4 shrink-0" />
                ) : (
                  <FiX className="text-danger mt-0.5 h-4 w-4 shrink-0" />
                )}
                <span className="text-muted">{rule.text}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
