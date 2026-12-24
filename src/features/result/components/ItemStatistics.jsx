import { useMemo } from 'react';

import { alphaForItems, itemStatistics } from '../analysis.js';
import { interpret } from '../interpretation.js';
import { KEYS, marked } from '../highlight.js';

const BAND_TEXT = {
  excellent: 'text-excellent',
  good: 'text-good',
  acceptable: 'text-acceptable',
  questionable: 'text-questionable',
  poor: 'text-poor',
  unacceptable: 'text-unacceptable',
};

export function ItemStatistics({
  responseMatrix,
  selected,
  onToggle,
  onToggleAll,
  highlight,
}) {
  const itemCount = responseMatrix[0].length;

  const stats = useMemo(
    () =>
      Array.from({ length: itemCount }, (_, i) =>
        itemStatistics(responseMatrix, i)
      ),
    [responseMatrix, itemCount]
  );

  const selectedList = useMemo(
    () => [...selected].sort((a, b) => a - b),
    [selected]
  );
  const alpha = useMemo(
    () => alphaForItems(responseMatrix, selectedList),
    [responseMatrix, selectedList]
  );

  const sumVariances = selectedList.reduce(
    (total, i) => total + stats[i].variance,
    0
  );
  const allSelected = selected.size === itemCount;
  const band = interpret(alpha);

  return (
    <div className="rounded-card border-line overflow-hidden border">
      <div className="border-line bg-sunken flex flex-wrap items-center justify-between gap-3 border-b px-3 py-2.5">
        <label className="flex cursor-pointer items-center gap-2">
          <input
            type="checkbox"
            checked={allSelected}
            ref={(el) => {
              if (el) el.indeterminate = !allSelected && selected.size > 0;
            }}
            onChange={onToggleAll}
            className="accent-accent h-4 w-4"
          />
          <span className="text-muted text-xs">
            Select all ({selected.size} of {itemCount})
          </span>
        </label>
        <div className="flex items-baseline gap-2">
          <span className="text-subtle font-mono text-xs">α</span>
          <span
            className={`tabular font-mono text-lg font-semibold ${
              band ? BAND_TEXT[band.token] : 'text-subtle'
            }`}
          >
            {alpha === null ? 'n/a' : alpha.toFixed(4)}
          </span>
        </div>
      </div>

      <table className="w-full border-collapse text-sm">
        <thead>
          <tr className="bg-sunken">
            <th className="border-line text-subtle border-b px-3 py-2 text-left font-mono text-xs font-medium tracking-wide uppercase">
              Item
            </th>
            <th className="border-line text-muted border-b px-3 py-2 text-right font-mono text-xs font-medium tracking-wide uppercase">
              Mean <span className="normal-case">x̄</span>
            </th>
            <th className="border-line text-muted border-b px-3 py-2 text-right font-mono text-xs font-medium tracking-wide uppercase">
              Variance{' '}
              <span className="normal-case">
                σ<sub>i</sub>²
              </span>
            </th>
          </tr>
        </thead>
        <tbody>
          {stats.map(({ mean, variance }, i) => {
            const included = selected.has(i);

            return (
              <tr
                key={i}
                className={included ? 'hover:bg-sunken' : 'bg-sunken/40'}
              >
                <td className="border-line border-b px-3 py-1.5">
                  <label className="flex cursor-pointer items-center gap-2">
                    <input
                      type="checkbox"
                      checked={included}
                      onChange={() => onToggle(i)}
                      className="accent-accent h-4 w-4"
                    />
                    <span
                      className={`font-mono text-xs ${
                        included ? 'text-ink' : 'text-subtle line-through'
                      }`}
                    >
                      Item {i + 1}
                    </span>
                  </label>
                </td>
                <td
                  className={`border-line tabular border-b px-3 py-1.5 text-right font-mono ${
                    included ? 'text-ink' : 'text-subtle/50'
                  }`}
                >
                  {mean.toFixed(4)}
                </td>
                <td
                  data-cell={KEYS.itemVariance(i)}
                  className={`border-line tabular border-b px-3 py-1.5 text-right font-mono ${
                    included ? 'text-ink' : 'text-subtle/50'
                  } ${included ? marked(highlight, KEYS.itemVariance(i)) : ''}`}
                >
                  {variance.toFixed(6)}
                </td>
              </tr>
            );
          })}

          <tr className="bg-sunken">
            <td
              data-cell={KEYS.itemCount}
              className={`text-muted rounded-bl-[calc(var(--radius-card)-1px)] px-3 py-2 font-mono text-xs font-medium ${marked(
                highlight,
                KEYS.itemCount
              )}`}
            >
              k = {selected.size} selected
            </td>
            <td className="text-subtle px-3 py-2 text-right font-mono text-xs">
              Σσ<sub>i</sub>²
            </td>
            <td
              data-cell={KEYS.sumItemVariances}
              className={`tabular text-accent rounded-br-[calc(var(--radius-card)-1px)] px-3 py-2 text-right font-mono font-semibold ${marked(
                highlight,
                KEYS.sumItemVariances
              )}`}
            >
              {sumVariances.toFixed(6)}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
