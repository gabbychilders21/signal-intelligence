
"use client";

import { useState } from "react";
import { RotateCcw, SlidersHorizontal } from "lucide-react";
import {
  criteria,
  defaultWeights,
  assessments,
  rankOpportunities,
  type Criterion,
} from "@/lib/scoring";

export default function OpportunityScoring() {
  const [weights, setWeights] = useState(defaultWeights);
  const [items, setItems] = useState(assessments);

  const ranked = rankOpportunities(weights, items);

  const totalWeight = Object.values(weights).reduce(
    (sum, value) => sum + value,
    0
  );

  function updateScore(
    id: string,
    key: Criterion,
    value: number
  ) {
    setItems((previous) =>
      previous.map((item) =>
        item.id === id
          ? {
              ...item,
              scores: {
                ...item.scores,
                [key]: value,
              },
            }
          : item
      )
    );
  }

  return (
    <section className="mt-8 space-y-6">
      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <SlidersHorizontal className="h-5 w-5 text-indigo-600" />
            <h2 className="text-lg font-semibold">
              Strategic scoring model
            </h2>
          </div>

          <button
            onClick={() => {
              setWeights(defaultWeights);
              setItems(assessments);
            }}
            className="flex items-center gap-2 text-sm text-slate-500 hover:text-indigo-600"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </button>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-500">
          Adjust strategic priorities and assessment scores to
          explore how different assumptions change the ranking.
          Initial scores are illustrative analyst judgments,
          not validated market measurements.
        </p>

        <div className="mt-6 grid gap-6 md:grid-cols-2">
          {criteria.map((criterion) => (
            <div key={criterion.key}>
              <div className="mb-2 flex justify-between text-sm">
                <span>{criterion.label}</span>
                <span className="font-semibold text-indigo-600">
                  {weights[criterion.key]}
                </span>
              </div>

              <input
                type="range"
                min="0"
                max="50"
                aria-label={criterion.label}
                value={weights[criterion.key]}
                onChange={(event) =>
                  setWeights({
                    ...weights,
                    [criterion.key]: Number(event.target.value),
                  })
                }
                className="w-full accent-indigo-600"
              />
            </div>
          ))}
        </div>

        <p className="mt-5 text-xs text-slate-400">
          Total weight: {totalWeight}. Weights are automatically
          normalized when calculating scores.
        </p>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold">
          Opportunity ranking
        </h2>

        {totalWeight === 0 ? (
          <p className="mt-4 text-sm text-slate-500">
            Assign at least one positive weight to rank opportunities.
          </p>
        ) : (
          <div className="mt-6 space-y-6">
            {ranked.map((item, index) => (
              <div key={item.id}>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-xs font-medium text-indigo-600">
                      Rank {index + 1}
                    </p>
                    <h3 className="mt-1 font-semibold">
                      {item.title}
                    </h3>
                  </div>

                  <span className="text-2xl font-semibold tabular-nums">
                    {item.score.toFixed(1)}
                    <span className="text-sm text-slate-400">
                      /100
                    </span>
                  </span>
                </div>

                <div className="mt-3 h-3 overflow-hidden rounded-full bg-slate-100">
                  <div
                    className="h-full rounded-full bg-indigo-600 transition-all"
                    style={{ width: `${item.score}%` }}
                  />
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-500">
                  {item.rationale}
                </p>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold">
          Assessment matrix
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Edit individual scores from 0 to 10.
          Higher scores represent more favorable conditions.
        </p>

        <table className="mt-6 w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200">
              <th className="p-3 font-medium">Criterion</th>
              {items.map((item) => (
                <th
                  key={item.id}
                  className="p-3 font-medium"
                >
                  {item.title}
                </th>
              ))}
            </tr>
          </thead>

          <tbody>
            {criteria.map((criterion) => (
              <tr
                key={criterion.key}
                className="border-b border-slate-100"
              >
                <td className="p-3 text-slate-600">
                  {criterion.label}
                </td>

                {items.map((item) => (
                  <td key={item.id} className="p-3">
                    <input
                      type="number"
                      min="0"
                      max="10"
                      aria-label={`${item.title}: ${criterion.label}`}
                      value={item.scores[criterion.key]}
                      onChange={(event) =>
                        updateScore(
                          item.id,
                          criterion.key,
                          Math.max(
                            0,
                            Math.min(10, Number(event.target.value))
                          )
                        )
                      }
                      className="w-16 rounded-lg border border-slate-200 p-2"
                    />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}
