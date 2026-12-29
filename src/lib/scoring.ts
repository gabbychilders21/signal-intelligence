
export const criteria = [
  { key: "market", label: "Market attractiveness" },
  { key: "fit", label: "Strategic fit" },
  { key: "advantage", label: "Competitive advantage" },
  { key: "feasibility", label: "Execution feasibility" },
  { key: "revenue", label: "Revenue potential" },
  { key: "risk", label: "Risk manageability" },
] as const;

export type Criterion = (typeof criteria)[number]["key"];

export type Weights = Record<Criterion, number>;

export const defaultWeights: Weights = {
  market: 20,
  fit: 25,
  advantage: 20,
  feasibility: 15,
  revenue: 10,
  risk: 10,
};

export const assessments: {
  id: string;
  title: string;
  scores: Weights;
  rationale: string;
}[] = [
  {
    id: "OPP-001",
    title: "Community-to-Enterprise Expansion",
    scores: {
      market: 8,
      fit: 9,
      advantage: 9,
      feasibility: 8,
      revenue: 8,
      risk: 7,
    },
    rationale:
      "Builds on existing executive relationships and may require less market development than entering a new customer segment.",
  },
  {
    id: "OPP-002",
    title: "AI Transformation Intelligence",
    scores: {
      market: 9,
      fit: 8,
      advantage: 7,
      feasibility: 6,
      revenue: 8,
      risk: 6,
    },
    rationale:
      "Addresses a potentially growing executive need, but requires validation of demand, differentiation and measurement reliability.",
  },
  {
    id: "OPP-003",
    title: "Cross-Functional Executive Intelligence",
    scores: {
      market: 8,
      fit: 5,
      advantage: 6,
      feasibility: 4,
      revenue: 9,
      risk: 4,
    },
    rationale:
      "Offers potential market expansion but introduces substantial uncertainty around distribution, product focus and execution.",
  },
];

export function calculateScore(
  scores: Weights,
  weights: Weights
): number {
  const totalWeight = criteria.reduce(
    (sum, criterion) => sum + weights[criterion.key],
    0
  );

  if (totalWeight === 0) return 0;

  const weightedScore = criteria.reduce(
    (sum, criterion) =>
      sum +
      scores[criterion.key] * weights[criterion.key],
    0
  );

  return (weightedScore / totalWeight) * 10;
}

export function rankOpportunities(
  weights: Weights,
  items = assessments
) {
  return items
    .map((item) => ({
      ...item,
      score: calculateScore(item.scores, weights),
    }))
    .sort((a, b) => b.score - a.score);
}
