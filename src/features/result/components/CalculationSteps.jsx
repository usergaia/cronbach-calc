import { Fragment } from 'react';
import { AlphaFormula } from './AlphaFormula.jsx';
import { KEYS, PARTS } from '../highlight.js';

const Step = ({ index, title, children }) => (
  <li className="border-line relative border-l pb-5 pl-6 last:pb-0">
    <span className="border-line bg-raised text-muted absolute -left-[0.6875rem] flex h-[1.375rem] w-[1.375rem] items-center justify-center rounded-full border font-mono text-[0.65rem]">
      {index}
    </span>
    <p className="text-muted text-xs font-medium">{title}</p>
    <div className="tabular text-ink mt-1.5 font-mono text-sm break-words">
      {children}
    </div>
  </li>
);

// Highlighting is driven by hover and by an explicit click, never by focus:
// focus lingers after a click and leaves the page marked with no obvious way
// back. preventDefault on mousedown keeps a pointer click from focusing at all,
// so no ring is left behind; keyboard users still tab here and press Enter.
const noPointerFocus = (event) => event.preventDefault();

/** An operand: points down at the single cell it was read from. */
const Traced = ({ source, onHover, onReveal, title, children }) => (
  <button
    type="button"
    title={`${title} (click to pin it)`}
    onMouseDown={noPointerFocus}
    onMouseEnter={() => onHover(source)}
    onMouseLeave={() => onHover(null)}
    onClick={() => onReveal(source)}
    className="decoration-accent/60 hover:bg-accent-soft hover:text-accent cursor-pointer rounded px-0.5 underline decoration-dotted underline-offset-4 transition-colors"
  >
    {children}
  </button>
);

/** A result: points up at the region of the formula it fills in. */
const Derived = ({ part, onPart, onPinPart, children }) => (
  <button
    type="button"
    title="Show this in the formula (click to pin it)"
    onMouseDown={noPointerFocus}
    onMouseEnter={() => onPart(part)}
    onMouseLeave={() => onPart(null)}
    onClick={() => onPinPart(part)}
    className="text-accent decoration-accent/40 hover:bg-accent-soft cursor-pointer rounded px-0.5 font-semibold underline decoration-dashed underline-offset-4 transition-colors"
  >
    {children}
  </button>
);

export function CalculationSteps({
  selectedItems,
  itemVariances,
  totalVariance,
  onHover,
  onReveal,
  activePart,
  onPart,
  onPinPart,
}) {
  const k = selectedItems.length;
  const sumVariances = itemVariances.reduce((a, b) => a + b, 0);
  const undefinedRatio = totalVariance === 0;

  const kFactor = k / (k - 1);
  const ratio = undefinedRatio ? 0 : sumVariances / totalVariance;
  const oneMinusRatio = undefinedRatio ? 0 : 1 - ratio;
  const alpha = undefinedRatio ? 0 : kFactor * oneMinusRatio;

  const trace = (source, title) => ({ source, onHover, onReveal, title });

  const sumCell = (
    <Traced
      {...trace(KEYS.sumItemVariances, 'The Σσᵢ² cell in the item table')}
    >
      {sumVariances.toFixed(6)}
    </Traced>
  );

  const totalCell = (
    <Traced
      {...trace(KEYS.totalVariance, 'The σₜ² cell under the Total column')}
    >
      {totalVariance.toFixed(6)}
    </Traced>
  );

  return (
    <div className="space-y-4">
      <div className="rounded-card border-line bg-sunken border px-4 py-4 text-center">
        <AlphaFormula active={activePart} />
        <p className="text-subtle mt-2 text-xs">
          Dotted numbers point to their cell. Hover a result to light up its
          part of the formula.
        </p>
      </div>

      <ol>
        <Step index="1" title="Count the selected items">
          k = <Traced {...trace(KEYS.itemCount, 'The item count')}>{k}</Traced>,
          so {k}/{k - 1} ={' '}
          <Derived part={PARTS.kFactor} onPart={onPart} onPinPart={onPinPart}>
            {kFactor.toFixed(6)}
          </Derived>
        </Step>

        <Step index="2" title="Add up the item variances">
          {itemVariances.map((variance, position) => (
            <Fragment key={selectedItems[position]}>
              {position > 0 && ' + '}
              <Traced
                {...trace(
                  KEYS.itemVariance(selectedItems[position]),
                  `Variance of item ${selectedItems[position] + 1}`
                )}
              >
                {variance.toFixed(6)}
              </Traced>
            </Fragment>
          ))}
          {' = '}
          <Derived part={PARTS.sum} onPart={onPart} onPinPart={onPinPart}>
            {sumVariances.toFixed(6)}
          </Derived>
        </Step>

        <Step index="3" title="Take the variance of the Total column">
          <Derived part={PARTS.total} onPart={onPart} onPinPart={onPinPart}>
            {totalVariance.toFixed(6)}
          </Derived>
        </Step>

        <Step index="4" title="Divide one by the other">
          {sumCell} / {totalCell} ={' '}
          {undefinedRatio ? (
            <strong className="text-danger font-semibold">undefined</strong>
          ) : (
            <Derived part={PARTS.ratio} onPart={onPart} onPinPart={onPinPart}>
              {ratio.toFixed(6)}
            </Derived>
          )}
        </Step>

        <Step index="5" title="Subtract from 1">
          1 - {ratio.toFixed(6)} ={' '}
          <Derived part={PARTS.oneMinus} onPart={onPart} onPinPart={onPinPart}>
            {oneMinusRatio.toFixed(6)}
          </Derived>
        </Step>

        <Step index="6" title="Multiply by the scale factor">
          {kFactor.toFixed(6)} × {oneMinusRatio.toFixed(6)} ={' '}
          <Derived part={PARTS.whole} onPart={onPart} onPinPart={onPinPart}>
            {alpha.toFixed(6)}
          </Derived>
        </Step>
      </ol>

      <div className="rounded-card border-accent/30 bg-accent-soft border px-4 py-4 text-center">
        <p className="text-muted font-mono text-xs tracking-wide uppercase">
          Result
        </p>
        <p className="tabular text-accent mt-1 font-mono text-3xl font-semibold">
          α = {alpha.toFixed(6)}
        </p>
        {undefinedRatio && (
          <p className="text-muted mt-2 text-xs">
            Treated as 0 because the ratio is undefined.
          </p>
        )}
      </div>
    </div>
  );
}
