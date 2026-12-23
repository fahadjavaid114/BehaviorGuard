export const compareProfiles = (baseline, current) => {
  // If baseline doesn't exist, we just enroll
  if (!baseline) return { score: 100, isMatch: true, deviations: {} };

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
    let deviation = 0;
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
  const isMatch = totalScore >= 60;

  return {
    score: totalScore.toFixed(1),
    isMatch,
    deviations
  };
};


