export const BANDS = [
  { min: 0.9, label: 'Excellent', token: 'excellent' },
  { min: 0.8, label: 'Good', token: 'good' },
  { min: 0.7, label: 'Acceptable', token: 'acceptable' },
  { min: 0.6, label: 'Questionable', token: 'questionable' },
  { min: 0.5, label: 'Poor', token: 'poor' },
  { min: -Infinity, label: 'Unacceptable', token: 'unacceptable' },
];

export const interpret = (alpha) => {
  if (typeof alpha !== 'number' || Number.isNaN(alpha)) return null;

  const band = BANDS.find(({ min }) => alpha >= min);
  return { ...band, description: `${band.label} internal consistency` };
};
