const FORMULAS = [
  { label: 'Item mean', body: 'x̄ = Σx / n' },
  { label: 'Item variance', body: 'σᵢ² = Σ(x - x̄)² / (n - 1)' },
  {
    label: 'Total score',
    body: 'T = sum of the selected items, per respondent',
  },
  { label: 'Total mean', body: 'T̄ = ΣT / n' },
  { label: 'Total variance', body: 'σₜ² = Σ(T - T̄)² / (n - 1)' },
  { label: "Cronbach's alpha", body: 'α = (k / (k-1)) × (1 - Σσᵢ² / σₜ²)' },
];

export function FormulaReference() {
  return (
    <div className="rounded-card border-line overflow-hidden border">
      <p className="border-line bg-sunken text-subtle border-b px-3 py-2 font-mono text-xs tracking-[0.15em] uppercase">
        Formula reference
      </p>
      <dl className="divide-line divide-y">
        {FORMULAS.map(({ label, body }) => (
          <div key={label} className="px-3 py-2">
            <dt className="text-muted text-xs">{label}</dt>
            <dd className="text-ink mt-0.5 font-mono text-xs break-words">
              {body}
            </dd>
          </div>
        ))}
      </dl>
      <p className="border-line bg-sunken text-subtle border-t px-3 py-2 text-xs">
        n = respondents, k = selected items, x = one response.
      </p>
    </div>
  );
}
