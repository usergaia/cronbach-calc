import { BANDS } from '../interpretation.js';

// Tailwind needs literal class names, so band tokens map to fixed classes.
const TEXT = {
  excellent: 'text-excellent',
  good: 'text-good',
  acceptable: 'text-acceptable',
  questionable: 'text-questionable',
  poor: 'text-poor',
  unacceptable: 'text-unacceptable',
};

const BG = {
  excellent: 'bg-excellent',
  good: 'bg-good',
  acceptable: 'bg-acceptable',
  questionable: 'bg-questionable',
  poor: 'bg-poor',
  unacceptable: 'bg-unacceptable',
};

// Ascending, with the span each band occupies on a 0–1 track.
const SCALE = [...BANDS].reverse().map((band, i, all) => ({
  ...band,
  from: i === 0 ? 0 : band.min,
  to: i === all.length - 1 ? 1 : all[i + 1].min,
}));

const BandScale = ({ alpha, token }) => {
  const position = Math.min(Math.max(alpha, 0), 1) * 100;

  // Labels are centred on their values, so the inset leaves room for the outer
  // halves of 0.0 and 1.0. Aligning those two to the track's ends instead would
  // run 1.0 into 0.9 on narrow screens.
  return (
    <div className="w-full px-2.5">
      <div className="relative">
        <div className="flex h-2 overflow-hidden rounded-full">
          {SCALE.map((band) => (
            <div
              key={band.label}
              style={{ width: `${(band.to - band.from) * 100}%` }}
              className={`${BG[band.token]} ${
                band.token === token ? 'opacity-100' : 'opacity-25'
              } transition-opacity duration-500`}
              title={`${band.label}: ${band.from.toFixed(2)}–${band.to.toFixed(2)}`}
            />
          ))}
        </div>

        <div
          className="bg-ink ring-raised absolute top-1/2 h-5 w-1 -translate-x-1/2 -translate-y-1/2 rounded-full ring-2 transition-[left] duration-700 ease-out"
          style={{ left: `${position}%` }}
          aria-hidden="true"
        />
      </div>

      <div className="text-subtle relative mt-2 h-4 font-mono text-[0.65rem]">
        {[0, 0.5, 0.7, 0.9, 1].map((value) => (
          <span
            key={value}
            className="absolute -translate-x-1/2"
            style={{ left: `${value * 100}%` }}
          >
            {value.toFixed(1)}
          </span>
        ))}
      </div>
    </div>
  );
};

export const AlphaVerdict = ({ alpha, interpretation, breakdown }) => {
  const defined = Number.isFinite(alpha);

  return (
    <div className="animate-rise flex flex-col items-center gap-6 px-4 py-8 text-center md:py-10">
      <div>
        {/* Not uppercased: text-transform turns α into Α, which reads as a
            Latin A. */}
        <p className="text-subtle font-mono text-xs tracking-[0.2em]">
          Cronbach's α
        </p>
        <p
          className={`tabular mt-2 font-mono text-6xl font-semibold tracking-tight md:text-7xl ${
            interpretation ? TEXT[interpretation.token] : 'text-subtle'
          }`}
        >
          {defined ? alpha.toFixed(4) : 'n/a'}
        </p>
        <p className="text-muted mt-2 text-base md:text-lg">
          {interpretation
            ? interpretation.description
            : 'Not defined for this data'}
        </p>
      </div>

      {defined && interpretation && (
        <div className="w-full max-w-md">
          <BandScale alpha={alpha} token={interpretation.token} />
        </div>
      )}

      {breakdown && (
        <dl className="rounded-card border-line bg-line grid w-full max-w-md grid-cols-3 gap-px overflow-hidden border">
          {[
            ['Items', breakdown.itemCount],
            ['Respondents', breakdown.respondentCount],
            ['Total variance', breakdown.totalVariance.toFixed(2)],
          ].map(([label, value]) => (
            <div key={label} className="bg-raised px-2 py-3">
              <dt className="text-subtle font-mono text-[0.65rem] tracking-wide uppercase">
                {label}
              </dt>
              <dd className="tabular text-ink mt-0.5 font-mono text-lg font-medium">
                {value}
              </dd>
            </div>
          ))}
        </dl>
      )}
    </div>
  );
};
