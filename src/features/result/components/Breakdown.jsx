import { useEffect, useMemo, useState } from 'react';

import { itemStatistics, variance } from '../analysis.js';
import { CalculationSteps } from './CalculationSteps.jsx';
import { FormulaReference } from './FormulaReference.jsx';
import { ItemStatistics } from './ItemStatistics.jsx';
import { SourceData } from './SourceData.jsx';
import { revealCell } from '../highlight.js';

const Section = ({ title, note, children }) => (
  <section className="space-y-3">
    <div>
      <h3 className="text-subtle font-mono text-xs tracking-[0.15em] uppercase">
        {title}
      </h3>
      {note && <p className="text-muted mt-1 text-xs">{note}</p>}
    </div>
    {children}
  </section>
);

export function Breakdown({ responseMatrix }) {
  const itemCount = responseMatrix[0].length;

  const [selected, setSelected] = useState(
    () => new Set(responseMatrix[0].map((_, i) => i))
  );
  const [hovered, setHovered] = useState(null);
  const [pinned, setPinned] = useState(null);
  const [hoveredPart, setHoveredPart] = useState(null);
  const [pinnedPart, setPinnedPart] = useState(null);

  // A clicked value stays marked after the page scrolls to it; hovering
  // something else previews without losing the pin.
  const highlight = hovered ?? pinned;
  const activePart = hoveredPart ?? pinnedPart;

  const selectedItems = useMemo(
    () => [...selected].sort((a, b) => a - b),
    [selected]
  );

  const totalScores = useMemo(
    () =>
      responseMatrix.map((respondent) =>
        selectedItems.reduce((total, i) => total + respondent[i], 0)
      ),
    [responseMatrix, selectedItems]
  );

  const itemVariances = useMemo(
    () => selectedItems.map((i) => itemStatistics(responseMatrix, i).variance),
    [responseMatrix, selectedItems]
  );

  const enough = selectedItems.length >= 2;
  const totalVariance = enough ? variance(totalScores) : null;

  // Escape releases anything pinned; re-clicking the same value is not
  // something a reader would guess at.
  useEffect(() => {
    if (!pinned && !pinnedPart) return;
    const release = (event) => {
      if (event.key !== 'Escape') return;
      setPinned(null);
      setPinnedPart(null);
    };
    window.addEventListener('keydown', release);
    return () => window.removeEventListener('keydown', release);
  }, [pinned, pinnedPart]);

  const reveal = (key) => {
    setPinned((current) => (current === key ? null : key));
    revealCell(key);
  };

  const toggle = (index) =>
    setSelected((current) => {
      const next = new Set(current);
      if (next.has(index)) next.delete(index);
      else next.add(index);
      return next;
    });

  const toggleAll = () =>
    setSelected((current) =>
      current.size === itemCount
        ? new Set()
        : new Set(responseMatrix[0].map((_, i) => i))
    );

  return (
    <div className="border-line space-y-8 border-t px-4 py-6 md:px-5">
      <Section
        title="Source data"
        note="Every number in the calculation is read from this table."
      >
        <SourceData
          responseMatrix={responseMatrix}
          selected={selected}
          totalScores={totalScores}
          totalVariance={totalVariance}
          highlight={highlight}
        />
      </Section>

      <div className="grid gap-8 lg:grid-cols-[minmax(0,1fr)_28rem] lg:items-start lg:gap-10">
        <div className="space-y-8">
          <Section
            title="Item statistics"
            note="Tick the items that make up the scale. Only these are used below."
          >
            <ItemStatistics
              responseMatrix={responseMatrix}
              selected={selected}
              onToggle={toggle}
              onToggleAll={toggleAll}
              highlight={highlight}
            />
          </Section>

          <FormulaReference />
        </div>

        <div className="lg:sticky lg:top-20">
          <Section title="Calculation steps">
            {enough ? (
              <CalculationSteps
                selectedItems={selectedItems}
                itemVariances={itemVariances}
                totalVariance={totalVariance}
                onHover={setHovered}
                onReveal={reveal}
                activePart={activePart}
                onPart={setHoveredPart}
                onPinPart={(part) =>
                  setPinnedPart((current) => (current === part ? null : part))
                }
              />
            ) : (
              <p className="rounded-card border-line bg-sunken text-muted border px-4 py-6 text-center text-sm">
                Select at least two items to calculate alpha.
              </p>
            )}
          </Section>
        </div>
      </div>
    </div>
  );
}
