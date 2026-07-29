import { FiMinus, FiPlus } from 'react-icons/fi';

// Both branches of a cell's background must set it: a `bg-*` in the shared part
// of the class list would beat the conditional one, because CSS source order,
// not class order, decides between equal utilities.
const isInvalid = (invalidCells, r, c) =>
  invalidCells.some(([row, item]) => row === r && item === c);

const MIN = 2;

export const ResponseGrid = ({
  responseMatrix,
  setResponseMatrix,
  invalidCells = [],
}) => {
  if (!responseMatrix || responseMatrix.length === 0) return null;

  const respondents = responseMatrix.length;
  const items = responseMatrix[0].length;

  const setResponse = (r, c, value) =>
    setResponseMatrix(
      responseMatrix.map((respondent, i) =>
        i === r
          ? respondent.map((response, j) => (j === c ? value : response))
          : respondent
      )
    );

  const removeRespondent = (index) =>
    respondents > MIN &&
    setResponseMatrix(responseMatrix.filter((_, i) => i !== index));

  const removeItem = (index) =>
    items > MIN &&
    setResponseMatrix(
      responseMatrix.map((respondent) =>
        respondent.filter((_, i) => i !== index)
      )
    );

  const addRespondent = () =>
    setResponseMatrix([...responseMatrix, Array(items).fill('')]);

  const addItem = () =>
    setResponseMatrix(responseMatrix.map((respondent) => [...respondent, '']));

  return (
    <div className="w-full">
      <div className="rounded-card border-line bg-raised overflow-x-auto border">
        <table className="w-full border-collapse text-sm">
          <thead>
            <tr>
              <th className="border-line bg-sunken text-subtle sticky left-0 z-10 w-14 border-r border-b px-2 py-2 text-xs font-medium">
                #
              </th>
              {responseMatrix[0].map((_, c) => (
                <th
                  key={c}
                  className="group border-line bg-sunken text-muted border-b border-l px-2 py-2 font-medium"
                >
                  <span className="flex items-center justify-center gap-1">
                    <span className="font-mono text-xs whitespace-nowrap">
                      Item {c + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeItem(c)}
                      disabled={items <= MIN}
                      title={`Delete item ${c + 1}`}
                      aria-label={`Delete item ${c + 1}`}
                      className="text-subtle hover:bg-danger-soft hover:text-danger rounded p-0.5 opacity-0 transition group-hover:opacity-100 focus-visible:opacity-100 disabled:pointer-events-none"
                    >
                      <FiMinus className="h-3.5 w-3.5" />
                    </button>
                  </span>
                </th>
              ))}
              <th className="border-line bg-sunken w-12 border-b px-1">
                <button
                  type="button"
                  onClick={addItem}
                  title="Add item"
                  aria-label="Add item"
                  className="text-subtle hover:bg-accent-soft hover:text-accent mx-auto flex h-7 w-7 items-center justify-center rounded-md transition-colors"
                >
                  <FiPlus className="h-4 w-4" />
                </button>
              </th>
            </tr>
          </thead>
          <tbody>
            {responseMatrix.map((respondent, r) => (
              <tr key={r} className="group">
                <td className="border-line bg-sunken sticky left-0 z-10 border-r border-b px-2 py-1 text-center">
                  <span className="flex items-center justify-center gap-1">
                    <span className="text-subtle font-mono text-xs">
                      {r + 1}
                    </span>
                    <button
                      type="button"
                      onClick={() => removeRespondent(r)}
                      disabled={respondents <= MIN}
                      title={`Delete respondent ${r + 1}`}
                      aria-label={`Delete respondent ${r + 1}`}
                      className="text-subtle hover:bg-danger-soft hover:text-danger rounded p-0.5 opacity-0 transition group-hover:opacity-100 focus-visible:opacity-100 disabled:pointer-events-none"
                    >
                      <FiMinus className="h-3.5 w-3.5" />
                    </button>
                  </span>
                </td>
                {respondent.map((response, c) => (
                  <td
                    key={c}
                    className="border-line border-b border-l p-0 first:border-l-0"
                  >
                    <input
                      type="text"
                      inputMode="numeric"
                      value={response}
                      onChange={(e) => setResponse(r, c, e.target.value)}
                      aria-label={`Respondent ${r + 1}, item ${c + 1}`}
                      aria-invalid={isInvalid(invalidCells, r, c)}
                      className={`text-ink focus-inset focus:bg-accent-soft h-10 w-full min-w-[4.5rem] text-center font-mono text-sm transition-colors outline-none ${
                        isInvalid(invalidCells, r, c)
                          ? 'bg-danger-soft text-danger shadow-[inset_0_0_0_2px_var(--danger)]'
                          : 'hover:bg-sunken bg-transparent'
                      }`}
                    />
                  </td>
                ))}
                <td className="border-line border-b" />
              </tr>
            ))}
            <tr>
              <td className="border-line bg-sunken sticky left-0 z-10 border-r px-1 py-1">
                <button
                  type="button"
                  onClick={addRespondent}
                  title="Add respondent"
                  aria-label="Add respondent"
                  className="text-subtle hover:bg-accent-soft hover:text-accent mx-auto flex h-7 w-7 items-center justify-center rounded-md transition-colors"
                >
                  <FiPlus className="h-4 w-4" />
                </button>
              </td>
              <td colSpan={items + 1} />
            </tr>
          </tbody>
        </table>
      </div>

      <p className="text-subtle mt-2 font-mono text-xs">
        {respondents} respondents × {items} items
      </p>
    </div>
  );
};
