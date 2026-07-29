import { useState } from 'react';
import { FiAlertTriangle, FiBarChart2, FiChevronDown } from 'react-icons/fi';

import { Button, Card } from '@/ui';
import { AlphaVerdict } from './AlphaVerdict.jsx';
import { Breakdown } from './Breakdown.jsx';
import { interpret } from '../interpretation.js';

const ErrorNotice = ({ error }) => {
  if (!error) return null;

  return (
    <div className="rounded-card border-danger/40 bg-danger-soft mx-4 mb-6 border p-4 md:mx-5">
      <div className="flex gap-3">
        <FiAlertTriangle className="text-danger mt-0.5 h-4 w-4 shrink-0" />
        <div className="min-w-0 space-y-1">
          <p className="text-danger text-sm font-medium">{error.message}</p>
          {error.details && (
            <p className="text-muted text-sm">{error.details}</p>
          )}
          {error.affectedItems?.length > 0 && (
            <ul className="flex flex-wrap gap-1.5 pt-1">
              {error.affectedItems.map((item) => (
                <li
                  key={item.item}
                  className="border-danger/30 bg-raised text-danger rounded border px-2 py-0.5 text-xs"
                >
                  Every respondent answered{' '}
                  <span className="font-mono font-medium">{item.value}</span> to{' '}
                  <span className="font-mono font-medium">
                    item {item.item}
                  </span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
};

const EmptyState = () => (
  <div className="flex flex-col items-center gap-2 px-4 py-16 text-center">
    <FiBarChart2 className="text-subtle h-8 w-8" />
    <p className="text-ink text-sm font-medium">No results yet</p>
    <p className="text-muted max-w-xs text-sm">
      Enter your response data above and select Calculate. Your coefficient and
      its full calculation will appear here.
    </p>
  </div>
);

export function ResultPanel({ responseMatrix, analysis }) {
  const [showBreakdown, setShowBreakdown] = useState(false);

  const hasResult =
    analysis &&
    Array.isArray(responseMatrix) &&
    responseMatrix.length > 0 &&
    Array.isArray(responseMatrix[0]);

  if (!hasResult) {
    return (
      <Card>
        <EmptyState />
      </Card>
    );
  }

  const { alpha, breakdown, error } = analysis;

  return (
    <Card className="overflow-hidden">
      <AlphaVerdict
        alpha={alpha}
        interpretation={interpret(alpha)}
        breakdown={breakdown}
      />

      <ErrorNotice error={error} />

      {breakdown && (
        <>
          <div className="border-line flex justify-center border-t px-4 py-3">
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setShowBreakdown(!showBreakdown)}
              aria-expanded={showBreakdown}
            >
              {showBreakdown ? 'Hide' : 'Show'} calculation
              <FiChevronDown
                className={`h-4 w-4 transition-transform duration-200 ${
                  showBreakdown ? 'rotate-180' : ''
                }`}
              />
            </Button>
          </div>

          {showBreakdown && (
            <div className="animate-rise">
              <Breakdown responseMatrix={responseMatrix} />
            </div>
          )}
        </>
      )}
    </Card>
  );
}
