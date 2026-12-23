export const compareProfiles = (baseline, current) => {
  // Synthetic comparisons must include both complete, finite, nonnegative profiles.
  const valid = (profile) => profile && ["avgDwell", "avgFlight", "avgVelocity"].every(key => Number.isFinite(profile[key]) && profile[key] >= 0);
  if (!valid(baseline) || !valid(current)) throw new TypeError("Invalid synthetic profile");

  // Weights for different metrics
  const weights = {
    avgDwell: 0.35,
    avgFlight: 0.35,
    avgVelocity: 0.30,
  };

  const deviations = {};
  let totalScore = 100;

  for (const [key, weight] of Object.entries(weights)) {
    const baseVal = baseline[key];
    const currVal = current[key];

    // Calculate percentage deviation
    // if base is 0, handle division by zero
    let deviation;
    if (baseVal === 0 && currVal === 0) {
      deviation = 0;
    } else if (baseVal === 0) {
      deviation = 1; // 100% deviation if we went from 0 to something
    } else {
      deviation = Math.min(Math.abs(currVal - baseVal) / baseVal, 1);
    }

    deviations[key] = deviation * 100; // stored as percentage

    // Penalize the score based on deviation and weight
    totalScore -= (deviation * 100) * weight;
  }

  // Ensure score is within 0-100
  totalScore = Math.max(0, Math.min(100, totalScore));

  // Determine match (Threshold: 60)
  const score = Number(totalScore.toFixed(1));
  const isMatch = score >= 60;

  return {
    score,
    isMatch,
    deviations
  };
};
