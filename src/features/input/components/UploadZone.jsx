import { useRef, useState } from 'react';
import { FiFile, FiUploadCloud, FiX } from 'react-icons/fi';

const EXTENSIONS = '.csv,.xlsx,.xls';

export const UploadZone = ({ file, error, onFile, onClear }) => {
  const input = useRef(null);
  const [dragging, setDragging] = useState(false);

  const handleDrop = (event) => {
    event.preventDefault();
    setDragging(false);
    const dropped = event.dataTransfer.files?.[0];
    if (dropped) onFile(dropped);
  };

  return (
    <div>
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={handleDrop}
        className={`rounded-card relative border-2 border-dashed px-4 py-6 text-center transition-colors ${
          dragging
            ? 'border-accent bg-accent-soft'
            : error
              ? 'border-danger bg-danger-soft'
              : 'border-line-strong bg-sunken hover:border-accent'
        }`}
      >
        <input
          ref={input}
          type="file"
          accept={EXTENSIONS}
          className="sr-only"
          onChange={(e) => {
            const selected = e.target.files?.[0];
            if (selected) onFile(selected);
            e.target.value = '';
          }}
        />

        {file ? (
          <div className="flex items-center justify-center gap-2">
            <FiFile className="text-accent h-4 w-4 shrink-0" />
            <span className="text-ink truncate font-mono text-sm">
              {file.name}
            </span>
            <button
              type="button"
              onClick={onClear}
              title="Remove file"
              aria-label="Remove file"
              className="text-subtle hover:bg-raised hover:text-danger rounded-md p-1 transition-colors"
            >
              <FiX className="h-4 w-4" />
            </button>
          </div>
        ) : (
          <>
            <FiUploadCloud className="text-subtle mx-auto mb-2 h-7 w-7" />
            <p className="text-ink text-sm">
              <button
                type="button"
                onClick={() => input.current?.click()}
                className="text-accent font-medium underline-offset-2 hover:underline"
              >
                Select a file
              </button>{' '}
              <span className="text-muted">or drag one here</span>
            </p>
            <p className="text-subtle mt-1 font-mono text-xs">
              CSV, XLSX or XLS. 5 MB maximum.
            </p>
          </>
        )}
      </div>

      {error && (
        <p className="text-danger mt-2 flex items-start gap-1.5 text-xs">
          <span className="font-semibold">Unable to read this file.</span>
          <span>{error}</span>
        </p>
      )}
    </div>
  );
};
