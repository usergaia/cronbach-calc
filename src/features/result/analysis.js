const mean = (values) => values.reduce((a, b) => a + b, 0) / values.length;

const sum = (values) => values.reduce((a, b) => a + b, 0);

// Sample variance (n-1), matching the convention used by the reference
// calculators this tool is validated against.
export const variance = (values) => {
  const m = mean(values);
  return sum(values.map((v) => (v - m) ** 2)) / (values.length - 1);
};

const correlation = (xs, ys) => {
  const mx = mean(xs);
  const my = mean(ys);
  const cov = sum(xs.map((x, i) => (x - mx) * (ys[i] - my)));
  const spread = Math.sqrt(
    sum(xs.map((x) => (x - mx) ** 2)) * sum(ys.map((y) => (y - my) ** 2))
  );
  return spread === 0 ? null : cov / spread;
};

/**
 * The bare formula, for what-if scenarios. Unlike `analyse` it does not treat a
 * constant item as degenerate: such an item contributes zero variance and the
 * formula stays well defined, which is what reliability tools report for
 * alpha-if-deleted. Only an undefined result (no spread in totals) returns null.
 */
const coefficient = (responseMatrix) => {
  const itemCount = responseMatrix[0].length;
  if (itemCount < 2) return null;

  const itemVariances = Array.from({ length: itemCount }, (_, i) =>
    variance(responseMatrix.map((respondent) => respondent[i]))
  );
  const totalVariance = variance(responseMatrix.map(sum));
  if (totalVariance === 0) return null;

  return (
    (itemCount / (itemCount - 1)) * (1 - sum(itemVariances) / totalVariance)
  );
};

const withoutItem = (responseMatrix, index) =>
  responseMatrix.map((respondent) => respondent.filter((_, i) => i !== index));

/** Mean and sample variance of a single item, independent of any selection. */
export const itemStatistics = (responseMatrix, index) => {
  const column = responseMatrix.map((respondent) => respondent[index]);
  return { mean: mean(column), variance: variance(column) };
};

export const selectItems = (responseMatrix, indices) =>
  responseMatrix.map((respondent) => indices.map((i) => respondent[i]));

/** Alpha for an arbitrary subset of items, for building a scale interactively. */
export const alphaForItems = (responseMatrix, indices) =>
  indices.length < 2 ? null : coefficient(selectItems(responseMatrix, indices));

/**
 * Corrected item-total correlation and alpha-if-dropped, the two standard
 * per-item diagnostics. Both compare an item against the rest of the scale,
 * so they need at least three items to mean anything.
 */
const buildDiagnostics = (responseMatrix, itemCount) => {
  if (itemCount < 3) return null;

  return Array.from({ length: itemCount }, (_, i) => {
    const restTotals = withoutItem(responseMatrix, i).map(sum);
    return {
      itemTotalCorrelation: correlation(
        responseMatrix.map((respondent) => respondent[i]),
        restTotals
      ),
      alphaIfDropped: coefficient(withoutItem(responseMatrix, i)),
    };
  });
};

const buildBreakdown = (responseMatrix) => {
  const itemCount = responseMatrix[0].length;
  const items = Array.from({ length: itemCount }, (_, i) =>
    responseMatrix.map((respondent) => respondent[i])
  );
  const itemVariances = items.map(variance);
  const totalScores = responseMatrix.map(sum);

  return {
    itemCount,
    respondentCount: responseMatrix.length,
    itemMeans: items.map(mean),
    itemVariances,
    totalScores,
    totalMean: mean(totalScores),
    totalVariance: variance(totalScores),
    sumItemVariances: sum(itemVariances),
    sumTotalScores: sum(totalScores),
    diagnostics: buildDiagnostics(responseMatrix, itemCount),
  };
};

const constantItems = (responseMatrix, itemVariances) =>
  itemVariances
    .map((v, index) => ({ v, index }))
    .filter(({ v }) => v === 0)
    .map(({ index }) => ({
      item: index + 1,
      value: responseMatrix[0][index],
      description: `Item ${index + 1}: every response is ${responseMatrix[0][index]}`,
    }));

const degeneracyOf = (breakdown, responseMatrix) => {
  const { itemVariances, itemCount, totalVariance, totalScores } = breakdown;
  const constant = constantItems(responseMatrix, itemVariances);

  if (itemVariances.every((v) => v === 0)) {
    return {
      code: 'ZERO_ITEM_VARIANCE',
      message: 'Every item has zero variance.',
      details: `All ${itemCount} items show no variation across respondents. Every respondent gave the same answer to every item, so reliability cannot be measured.`,
      affectedItems: constant,
    };
  }

  if (constant.length > 0) {
    return {
      code: 'PARTIAL_ZERO_VARIANCE',
      message: `${constant.length} item${constant.length > 1 ? 's have' : ' has'} zero variance.`,
      details:
        'Items with zero variance show no variation across respondents, so they cannot contribute to reliability.',
      affectedItems: constant,
    };
  }

  if (totalVariance === 0) {
    return {
      code: 'ZERO_TOTAL_VARIANCE',
      message: 'Total variance is zero.',
      details: `Every respondent has the same total score of ${totalScores[0]}. The alpha formula divides by total variance, so the result is undefined.`,
      totalScore: totalScores[0],
    };
  }

  return null;
};

/**
 * Cronbach (1951):
 *   α = (k / (k - 1)) · [1 - (Σσᵢ² / σₜ²)]
 * k is the item count, σᵢ² each item's variance, σₜ² the variance of
 * respondents' total scores.
 */
export const analyse = (responseMatrix) => {
  const breakdown = buildBreakdown(responseMatrix);
  const error = degeneracyOf(breakdown, responseMatrix);

  if (error) return { alpha: NaN, breakdown, error };

  const { itemCount, sumItemVariances, totalVariance } = breakdown;

  return {
    alpha:
      (itemCount / (itemCount - 1)) * (1 - sumItemVariances / totalVariance),
    breakdown,
  };
};
