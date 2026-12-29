
"use client";

import { useState } from "react";
import {
  Sparkles,
  Download,
  FileText,
  AlertCircle,
  LoaderCircle,
  ExternalLink,
} from "lucide-react";

import { executiveBrief as brief } from "@/data/brief";
import { sources } from "@/data/sources";

export default function ExecutiveBrief() {
  const [generatedBrief, setGeneratedBrief] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [generatedAt, setGeneratedAt] = useState("");

  async function generateBrief() {
    setLoading(true);
    setError("");
    setGeneratedBrief("");

    try {
      const response = await fetch("/api/brief", {
        method: "POST",
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(
          data.error || "Unable to generate brief."
        );
      }

      setGeneratedBrief(data.brief);
      setGeneratedAt(data.generatedAt);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "AI generation is unavailable."
      );
    } finally {
      setLoading(false);
    }
  }

  function downloadBrief() {
    const content = [
      brief.title,
      `Prepared by ${brief.author}`,
      brief.date,
      "",
      "RECOMMENDATION",
      brief.decision,
      "",
      "EXECUTIVE SUMMARY",
      brief.summary,
      "",
      "STRATEGIC RATIONALE",
      ...brief.rationale.map(
        (item) =>
          `${item.title}\n${item.description}\nSources: ${item.sourceIds.join(", ")}`
      ),
      "",
      "ALTERNATIVES",
      ...brief.alternatives.map(
        (item) =>
          `${item.title}: ${item.recommendation}\n${item.description}`
      ),
      "",
      "30-DAY EXECUTION PLAN",
      ...brief.executionPlan.map(
        (item) =>
          `${item.period}: ${item.title}\n${item.actions.join("\n")}\nDeliverable: ${item.deliverable}`
      ),
      "",
      "VALIDATION CRITERIA",
      ...brief.validationCriteria.map(
        (item) => `${item.metric}: ${item.target}`
      ),
      "",
      "INVALIDATION CRITERIA",
      ...brief.invalidationCriteria,
      "",
      "LIMITATIONS",
      ...brief.limitations,
      "",
      "RESEARCH SOURCES",
      ...sources.map(
        (source) =>
          `${source.id}: ${source.title}\n${source.url}`
      ),
    ].join("\n\n");

    const blob = new Blob([content], {
      type: "text/plain;charset=utf-8",
    });

    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");

    link.href = url;
    link.download = "Signal-Executive-Brief.txt";
    link.click();

    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  return (
    <section className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          <h1 className="text-4xl font-semibold tracking-tight">
            Executive brief
          </h1>
          <p className="mt-3 text-slate-500">
            Strategic recommendations, validation criteria
            and execution planning.
          </p>
        </div>

        <button
          onClick={downloadBrief}
          className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-4 py-3 text-sm font-medium hover:border-indigo-300"
        >
          <Download className="h-4 w-4" />
          Export brief
        </button>
      </div>

      <div className="rounded-xl bg-slate-900 p-8 text-white">
        <p className="text-xs font-semibold uppercase tracking-widest text-indigo-300">
          Preliminary recommendation
        </p>

        <h2 className="mt-4 text-3xl font-semibold">
          {brief.title}
        </h2>

        <p className="mt-5 text-lg leading-relaxed text-slate-200">
          {brief.decision}
        </p>

        <p className="mt-6 text-xs text-slate-400">
          {brief.author} · {brief.date}
        </p>
      </div>

      <article className="rounded-xl border border-slate-200 bg-white p-6">
        <div className="flex items-center gap-3">
          <FileText className="h-5 w-5 text-indigo-600" />
          <h2 className="text-lg font-semibold">
            Executive summary
          </h2>
        </div>

        <p className="mt-4 leading-relaxed text-slate-600">
          {brief.summary}
        </p>
      </article>

      <article className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold">
          Strategic rationale
        </h2>

        <div className="mt-5 grid gap-4 xl:grid-cols-3">
          {brief.rationale.map((item, index) => (
            <div
              key={item.title}
              className="rounded-lg border border-slate-200 p-5"
            >
              <p className="text-xs font-semibold text-indigo-600">
                0{index + 1}
              </p>

              <h3 className="mt-3 font-semibold">
                {item.title}
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>

              <div className="mt-4 flex flex-wrap gap-2">
                {sources
                  .filter((source) =>
                    item.sourceIds.includes(source.id)
                  )
                  .map((source) => (
                    <a
                      key={source.id}
                      href={source.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 rounded bg-indigo-50 px-2 py-1 text-xs text-indigo-700"
                    >
                      {source.id}
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  ))}
              </div>
            </div>
          ))}
        </div>
      </article>

      <article className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold">
          Alternative opportunities
        </h2>

        <div className="mt-5 space-y-4">
          {brief.alternatives.map((item) => (
            <div
              key={item.title}
              className="rounded-lg bg-slate-50 p-5"
            >
              <div className="flex flex-wrap justify-between gap-3">
                <h3 className="font-semibold">
                  {item.title}
                </h3>
                <span className="text-xs font-medium text-indigo-600">
                  {item.recommendation}
                </span>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </article>

      <article className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold">
          30-day execution plan
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Proposed validation sprint before committing
          significant product resources.
        </p>

        <div className="mt-6 grid gap-4 lg:grid-cols-2">
          {brief.executionPlan.map((item) => (
            <div
              key={item.period}
              className="rounded-lg border border-slate-200 p-5"
            >
              <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                {item.period}
              </p>

              <h3 className="mt-3 font-semibold">
                {item.title}
              </h3>

              <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-600">
                {item.actions.map((action) => (
                  <li key={action}>• {action}</li>
                ))}
              </ul>

              <div className="mt-5 rounded-lg bg-slate-50 p-3">
                <p className="text-xs text-slate-500">
                  Deliverable
                </p>

                <p className="mt-1 text-sm font-medium">
                  {item.deliverable}
                </p>
              </div>
            </div>
          ))}
        </div>
      </article>

      <article className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold">
          Proposed decision criteria
        </h2>

        <p className="mt-2 text-sm text-slate-500">
          Illustrative thresholds for determining whether
          further investment is justified.
        </p>

        <div className="mt-5 divide-y divide-slate-100">
          {brief.validationCriteria.map((item) => (
            <div
              key={item.metric}
              className="flex flex-wrap justify-between gap-3 py-4 text-sm"
            >
              <span className="text-slate-500">
                {item.metric}
              </span>

              <span className="font-semibold">
                {item.target}
              </span>
            </div>
          ))}
        </div>
      </article>

      <article className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold">
          What would change the recommendation?
        </h2>

        <div className="mt-5 space-y-3">
          {brief.invalidationCriteria.map((item) => (
            <div
              key={item}
              className="flex items-start gap-3 rounded-lg bg-slate-50 p-4"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-slate-500" />
              <p className="text-sm leading-relaxed">
                {item}
              </p>
            </div>
          ))}
        </div>
      </article>

      <article className="rounded-xl border border-indigo-200 bg-white p-6">
        <div className="flex items-center gap-3">
          <Sparkles className="h-5 w-5 text-indigo-600" />

          <h2 className="text-lg font-semibold">
            AI research synthesis
          </h2>
        </div>

        <p className="mt-3 text-sm leading-relaxed text-slate-500">
          Generate an independent synthesis of the
          research library, strategic hypotheses and
          default scoring assumptions using a local LLM.
        </p>

        <button
          onClick={generateBrief}
          disabled={
            loading ||
            (typeof window !== "undefined" &&
              window.location.hostname !== "localhost" &&
              window.location.hostname !== "127.0.0.1")
          }
          className="mt-5 flex items-center gap-2 rounded-lg bg-indigo-600 px-5 py-3 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50"
        >
          {loading ? (
            <LoaderCircle className="h-4 w-4 animate-spin" />
          ) : (
            <Sparkles className="h-4 w-4" />
          )}

          {loading
            ? "Analyzing research..."
            : "Generate AI brief"}
        </button>

        <p className="mt-3 text-xs text-slate-400">
          Live generation is disabled in the public demo. Local development feature · Requires Ollama
          and Qwen 2.5. The prepared brief above remains
          available without a model connection.
        </p>

        {error && (
          <div className="mt-5 rounded-lg bg-amber-50 p-4 text-sm text-amber-900">
            {error}
          </div>
        )}

        {generatedBrief && (
          <div className="mt-6 rounded-lg bg-slate-50 p-6">
            <p className="mb-4 text-xs font-semibold uppercase tracking-wider text-indigo-600">
              AI-generated draft · Human review required
            </p>

            <div className="whitespace-pre-wrap text-sm leading-relaxed text-slate-700">
              {generatedBrief}
            </div>

            <p className="mt-5 text-xs text-slate-400">
              Generated with Qwen 2.5 1.5B ·{" "}
              {new Date(generatedAt).toLocaleString()}
            </p>
          </div>
        )}
      </article>

      <article className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold">
          Research limitations
        </h2>

        <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-500">
          {brief.limitations.map((item) => (
            <li key={item}>• {item}</li>
          ))}
        </ul>
      </article>
    </section>
  );
}
