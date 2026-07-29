import * as XLSX from 'xlsx';

const MAX_BYTES = 5 * 1024 * 1024;

const toCell = (raw) => {
  const trimmed = String(raw).trim();
  const asNumber = Number(trimmed);
  return trimmed === '' || Number.isNaN(asNumber) ? trimmed : asNumber;
};

const parseCsv = (text) =>
  text
    .split(/\r?\n/)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map((line) => line.split(',').map(toCell));

const parseSheet = (buffer) => {
  const workbook = XLSX.read(buffer, { type: 'array' });
  const firstSheet = workbook.Sheets[workbook.SheetNames[0]];
  return XLSX.utils.sheet_to_json(firstSheet, { header: 1 });
};

/**
 * Structural check only. It deliberately does not verify that cells are
 * numeric, so a stray header row survives to surface as NaN downstream rather
 * than being silently dropped.
 */
export const isRectangular = (responseMatrix) => {
  if (!Array.isArray(responseMatrix) || responseMatrix.length < 2) return false;

  const itemCount = responseMatrix[0]?.length ?? 0;
  if (itemCount < 2) return false;

  return responseMatrix.every((row) => row.length === itemCount);
};

export const parseResponseMatrix = async (file) => {
  if (!file) throw new Error('No file was selected.');
  if (file.size > MAX_BYTES)
    throw new Error('This file is larger than the 5 MB limit.');

  const name = file.name.toLowerCase();
  let responseMatrix;

  if (name.endsWith('.csv')) {
    responseMatrix = parseCsv(await file.text());
  } else if (name.endsWith('.xlsx') || name.endsWith('.xls')) {
    responseMatrix = parseSheet(await file.arrayBuffer());
  } else {
    throw new Error('Only CSV, XLSX and XLS files are supported.');
  }

  if (!isRectangular(responseMatrix)) {
    throw new Error(
      'Every respondent must answer the same number of items, with at least 2 of each.'
    );
  }

  return responseMatrix;
};
