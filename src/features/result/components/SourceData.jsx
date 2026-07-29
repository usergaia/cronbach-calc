import { useState } from 'react';
import { Button } from '@/ui';
import { KEYS, marked } from '../highlight.js';

const PREVIEW_ROWS = 15;

export function SourceData({
  responseMatrix,
  selected,
  totalScores,
  totalVariance,
  highlight,
}) {
  const [showAll, setShowAll] = useState(false);

  const respondents = responseMatrix.length;
  const truncated = !showAll && respondents > PREVIEW_ROWS;
  const visible = truncated ? PREVIEW_ROWS : respondents;

  return (
    <div className="space-y-3">
      <div className="rounded-card border-line overflow-x-auto border">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr className="bg-sunken">
              <th className="border-line text-subtle border-b px-3 py-2 text-left font-mono text-xs font-medium tracking-wide uppercase">
                #
              </th>
              {responseMatrix[0].map((_, item) => (
                <th
                  key={item}
                  className={`border-line border-b px-3 py-2 font-mono text-xs font-medium tracking-wide uppercase ${
                    selected.has(item)
                      ? 'text-muted'
                      : 'text-subtle line-through'
                  }`}
                >
                  Item {item + 1}
                </th>
              ))}
              <th className="border-line bg-accent-soft text-accent border-b border-l px-3 py-2 font-mono text-xs font-medium tracking-wide uppercase">
                Total
              </th>
            </tr>
          </thead>
          <tbody>
            {responseMatrix.slice(0, visible).map((respondent, r) => (
              <tr key={r} className="hover:bg-sunken transition-colors">
                <td className="border-line text-subtle border-b px-3 py-1.5 font-mono text-xs">
                  {r + 1}
                </td>
                {respondent.map((response, c) => (
                  <td
                    key={c}
                    className={`border-line tabular border-b px-3 py-1.5 text-center font-mono ${
                      selected.has(c) ? 'text-ink' : 'text-subtle/40'
                    }`}
                  >
                    {response}
                  </td>
                ))}
                <td className="border-line bg-accent-soft/40 tabular text-accent border-b border-l px-3 py-1.5 text-center font-mono font-medium">
                  {totalScores[r]}
                </td>
              </tr>
            ))}

            {truncated && (
              <tr>
                <td
                  colSpan={responseMatrix[0].length + 2}
                  className="border-line text-subtle border-b px-3 py-1.5 text-center font-mono text-xs"
                >
                  {respondents - PREVIEW_ROWS} more respondents
                </td>
              </tr>
            )}

            <tr className="bg-sunken">
              <td
                colSpan={responseMatrix[0].length + 1}
                className="text-subtle px-3 py-2 text-right font-mono text-xs"
              >
                Variance of the Total column, σ<sub>t</sub>²
              </td>
              <td
                data-cell={KEYS.totalVariance}
                className={`border-line tabular text-accent rounded-br-[calc(var(--radius-card)-1px)] border-l px-3 py-2 text-center font-mono font-semibold ${marked(
                  highlight,
                  KEYS.totalVariance
                )}`}
              >
                {totalVariance === null ? 'n/a' : totalVariance.toFixed(6)}
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        {respondents > PREVIEW_ROWS && (
          <Button
            variant="secondary"
            size="sm"
            onClick={() => setShowAll(!showAll)}
          >
            {showAll
              ? `Show first ${PREVIEW_ROWS} respondents`
              : `Show all ${respondents} respondents`}
          </Button>
        )}
        <p className="text-subtle text-xs">
          The Total column adds only the ticked items.
        </p>
      </div>
    </div>
  );
}
