import { useState } from 'react';
import { FiGrid, FiMaximize2, FiRotateCcw, FiX } from 'react-icons/fi';

import { Button, Card, CardHeader } from '@/ui';
import { useBodyScrollLock } from '@/hooks';
import { analyse } from '@/features/result';
import { parseResponseMatrix } from '../parsing.js';
import { ResponseGrid } from './ResponseGrid.jsx';
import { UploadZone } from './UploadZone.jsx';

const emptyMatrix = (respondents, items) =>
  Array.from({ length: respondents }, () => Array(items).fill(''));

const nonNumericCells = (responseMatrix) =>
  responseMatrix.flatMap((respondent, r) =>
    respondent
      .map((response, c) =>
        response === '' || Number.isNaN(Number(response)) ? [r, c] : null
      )
      .filter(Boolean)
  );

export const InputPanel = ({
  setResponseMatrix,
  setAnalysis,
  onCalculated,
}) => {
  const [draft, setDraft] = useState(() => emptyMatrix(5, 4));
  const [file, setFile] = useState(null);
  const [expanded, setExpanded] = useState(false);
  const [validated, setValidated] = useState(false);
  const [fileError, setFileError] = useState(null);

  useBodyScrollLock(expanded);

  // Derived, never stored: cell coordinates go stale the moment a row or item
  // is added or removed, and a stale copy marks whichever cells later occupy
  // those positions.
  const invalidCells = validated ? nonNumericCells(draft) : [];
  const cellCount = draft.length * (draft[0]?.length ?? 0);
  const cellError =
    invalidCells.length === 0
      ? null
      : invalidCells.length === cellCount
        ? 'Enter a number in every cell before calculating.'
        : `${invalidCells.length} cell${invalidCells.length > 1 ? 's' : ''} in the grid above ${invalidCells.length > 1 ? 'are' : 'is'} empty or not a number, marked in red.`;

  const clearErrors = () => {
    setValidated(false);
    setFileError(null);
  };

  const loadFile = async (selected) => {
    setFile(selected);
    clearErrors();

    try {
      setDraft(await parseResponseMatrix(selected));
    } catch (error) {
      setFileError(error.message);
    }
  };

  const reset = () => {
    setDraft(emptyMatrix(5, 4));
    setFile(null);
    clearErrors();
    setAnalysis(null);
    setResponseMatrix([]);
  };

  const calculate = () => {
    setValidated(true);
    if (nonNumericCells(draft).length > 0) return;

    const responseMatrix = draft.map((respondent) => respondent.map(Number));
    setResponseMatrix(responseMatrix);
    setAnalysis(analyse(responseMatrix));
    onCalculated?.();
  };

  const grid = (
    <ResponseGrid
      responseMatrix={draft}
      setResponseMatrix={setDraft}
      invalidCells={invalidCells}
    />
  );

  return (
    <Card className="w-full">
      <CardHeader
        title="Your data"
        icon={<FiGrid className="text-accent h-4 w-4" />}
        description="Rows are respondents. Columns are items."
        action={
          <div className="flex shrink-0 items-center gap-1">
            <Button
              variant="ghost"
              size="sm"
              onClick={reset}
              title="Clear all data"
            >
              <FiRotateCcw className="h-4 w-4" />
              <span className="hidden sm:inline">Reset</span>
            </Button>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setExpanded(true)}
              title="Expand"
              aria-label="Expand"
            >
              <FiMaximize2 className="h-4 w-4" />
            </Button>
          </div>
        }
      />

      <div className="space-y-5 p-4 md:p-5">
        <UploadZone
          file={file}
          error={fileError}
          onFile={loadFile}
          onClear={reset}
        />

        <div className="flex items-center gap-3">
          <span className="bg-line h-px flex-1" />
          <span className="text-subtle font-mono text-xs tracking-wide">
            OR ENTER IT MANUALLY
          </span>
          <span className="bg-line h-px flex-1" />
        </div>

        {grid}

        {cellError && (
          <p className="border-danger/40 bg-danger-soft text-danger rounded-lg border px-3 py-2 text-sm">
            {cellError}
          </p>
        )}

        <Button
          variant="primary"
          size="lg"
          onClick={calculate}
          className="w-full justify-center"
        >
          Calculate
        </Button>
      </div>

      {expanded && (
        <div className="bg-overlay fixed inset-0 z-50 flex flex-col p-3 backdrop-blur-sm md:p-6">
          <div className="rounded-card border-line bg-raised shadow-lift mx-auto flex h-full w-full max-w-6xl flex-col overflow-hidden border">
            <CardHeader
              title="Your data"
              icon={<FiGrid className="text-accent h-4 w-4" />}
              action={
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setExpanded(false)}
                  aria-label="Close"
                >
                  <FiX className="h-4 w-4" />
                </Button>
              }
            />
            <div className="flex-1 overflow-auto p-4 md:p-5">{grid}</div>
          </div>
        </div>
      )}
    </Card>
  );
};
