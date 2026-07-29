import { PARTS } from '../highlight.js';

const { kFactor, sum, total, ratio, oneMinus, whole } = PARTS;

/**
 * The formula split into the regions each step resolves. Membership is a list
 * because the regions nest: Σσᵢ² sits inside the ratio, which sits inside the
 * bracket, which sits inside the whole expression.
 */
const TOKENS = [
  { text: '(k / (k-1))', parts: [kFactor, whole] },
  { text: ' × ', parts: [whole] },
  { text: '(1 - ', parts: [oneMinus, whole] },
  { sub: ['Σσ', 'i', '²'], parts: [sum, ratio, oneMinus, whole] },
  { text: ' / ', parts: [ratio, oneMinus, whole] },
  { sub: ['σ', 't', '²'], parts: [total, ratio, oneMinus, whole] },
  { text: ')', parts: [oneMinus, whole] },
];

export function AlphaFormula({ active }) {
  const hits = TOKENS.map(
    (token) => Boolean(active) && token.parts.includes(active)
  );
  const first = hits.indexOf(true);
  const last = hits.lastIndexOf(true);

  return (
    <p
      className={`font-mono text-sm transition-colors md:text-base ${
        active ? 'text-subtle' : 'text-ink'
      }`}
    >
      <span>α = </span>
      {TOKENS.map((token, i) => {
        // The regions are contiguous, so one rounded band spans first..last
        // rather than a box per token.
        const lit = first !== -1 && i >= first && i <= last;

        return (
          <span
            key={i}
            className={
              lit
                ? `bg-accent-soft text-accent py-1 font-medium ${
                    i === first ? 'rounded-l-md pl-1' : ''
                  } ${i === last ? 'rounded-r-md pr-1' : ''}`
                : ''
            }
          >
            {token.text ?? (
              <>
                {token.sub[0]}
                <sub>{token.sub[1]}</sub>
                {token.sub[2]}
              </>
            )}
          </span>
        );
      })}
    </p>
  );
}
