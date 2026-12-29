
"use client";

import { useState } from "react";
import {
  RadioTower,
  LayoutDashboard,
  Globe,
  Layers,
  Target,
  BarChart3,
  FileText,
  ExternalLink,
  ArrowUpRight,
} from "lucide-react";

import { sources } from "@/data/sources";
import { competitors } from "@/data/competitors";
import { opportunities } from "@/data/opportunities";
import OpportunityScoring from "@/components/OpportunityScoring";
import FinancialScenarios from "@/components/FinancialScenarios";
import ExecutiveBrief from "@/components/ExecutiveBrief";

const navigation = [
  { name: "Overview", icon: LayoutDashboard },
  { name: "Market Intelligence", icon: Globe },
  { name: "Competitive Landscape", icon: Layers },
  { name: "Opportunity Assessment", icon: Target },
  { name: "Financial Scenarios", icon: BarChart3 },
  { name: "Executive Brief", icon: FileText },
];

export default function Home() {
  const [activeTab, setActiveTab] = useState("Overview");
  const [selectedOpportunity, setSelectedOpportunity] = useState(0);

  const opportunity = opportunities[selectedOpportunity];

  return (
    <main className="min-h-screen bg-[#f5f6f8] text-slate-900">
      <aside className="fixed inset-y-0 left-0 z-20 flex w-64 flex-col border-r border-slate-200 bg-white p-5">
        <div className="mb-10 flex items-center gap-3 px-2">
          <RadioTower className="h-7 w-7 text-indigo-600" />
          <span className="text-2xl font-bold tracking-tight">
            signal.
          </span>
        </div>

        <p className="mb-4 px-3 text-[10px] font-semibold uppercase tracking-widest text-slate-400">
          Intelligence workspace
        </p>

        <nav className="space-y-2">
          {navigation.map((item) => (
            <button
              key={item.name}
              onClick={() => setActiveTab(item.name)}
              className={`flex w-full items-center gap-3 rounded-lg px-3 py-3 text-left text-sm transition ${
                activeTab === item.name
                  ? "bg-indigo-50 font-semibold text-indigo-700"
                  : "text-slate-500 hover:bg-slate-100"
              }`}
            >
              <item.icon className="h-4 w-4 shrink-0" />
              {item.name}
            </button>
          ))}
        </nav>

        <div className="mt-auto border-t border-slate-200 pt-5">
          <p className="text-xs font-semibold">
            Gabrielle Childers
          </p>
          <p className="mt-1 text-xs text-slate-400">
            Independent strategic research
          </p>
        </div>
      </aside>

      <div className="ml-64">
        <header className="flex items-center justify-between border-b border-slate-200 bg-white px-8 py-5">
          <span className="text-sm text-slate-500">
            Research workspace / {activeTab}
          </span>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            CPOHQ Research
          </span>
        </header>

        <div className="mx-auto max-w-7xl p-8">

          {/* OVERVIEW */}

          {activeTab === "Overview" && (
            <>
              <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
                Strategic intelligence engine
              </p>

              <h1 className="mt-3 text-4xl font-semibold tracking-tight">
                Strategic overview
              </h1>

              <p className="mt-3 text-slate-500">
                Research, evaluate and prioritize potential growth
                opportunities for CPOHQ.
              </p>

              <div className="mt-8 grid grid-cols-3 gap-5">
                {[
                  {
                    label: "Research sources",
                    value: sources.length,
                    icon: Globe,
                  },
                  {
                    label: "Companies analyzed",
                    value: competitors.length,
                    icon: Layers,
                  },
                  {
                    label: "Growth hypotheses",
                    value: opportunities.length,
                    icon: Target,
                  },
                ].map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-slate-200 bg-white p-6"
                  >
                    <metric.icon className="mb-4 h-5 w-5 text-indigo-600" />

                    <p className="text-sm text-slate-500">
                      {metric.label}
                    </p>

                    <p className="mt-2 text-4xl font-semibold">
                      {String(metric.value).padStart(2, "0")}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8 rounded-xl bg-slate-900 p-8 text-white">
                <p className="text-xs font-semibold uppercase tracking-widest text-indigo-300">
                  Strategic research question
                </p>

                <h2 className="mt-4 text-2xl font-medium leading-relaxed">
                  How can CPOHQ leverage its executive community
                  and proprietary knowledge to accelerate adoption
                  of its AI products?
                </h2>

                <p className="mt-4 text-sm text-slate-400">
                  Independent analysis. All growth opportunities
                  are hypotheses requiring validation.
                </p>
              </div>

              <h2 className="mb-4 mt-10 text-xl font-semibold">
                Growth opportunities
              </h2>

              <div className="space-y-4">
                {opportunities.map((item, index) => (
                  <button
                    key={item.id}
                    onClick={() => {
                      setSelectedOpportunity(index);
                      setActiveTab("Opportunity Assessment");
                    }}
                    className="flex w-full items-center justify-between rounded-xl border border-slate-200 bg-white p-6 text-left transition hover:border-indigo-300"
                  >
                    <div>
                      <p className="text-xs font-medium text-indigo-600">
                        {item.category}
                      </p>

                      <h3 className="mt-1 font-semibold">
                        {item.title}
                      </h3>

                      <p className="mt-2 text-sm text-slate-500">
                        {item.thesis}
                      </p>
                    </div>

                    <ArrowUpRight className="ml-4 h-5 w-5 shrink-0 text-slate-400" />
                  </button>
                ))}
              </div>

              <h2 className="mb-4 mt-10 text-xl font-semibold">
                Decision-support tools
              </h2>

              <div className="grid gap-5 md:grid-cols-2">
                <button
                  onClick={() =>
                    setActiveTab("Opportunity Assessment")
                  }
                  className="rounded-xl border border-slate-200 bg-white p-6 text-left transition hover:border-indigo-300"
                >
                  <Target className="mb-4 h-6 w-6 text-indigo-600" />

                  <h3 className="font-semibold">
                    Strategic scoring engine
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    Compare opportunities using adjustable
                    strategic weights and assessment criteria.
                  </p>
                </button>

                <button
                  onClick={() =>
                    setActiveTab("Financial Scenarios")
                  }
                  className="rounded-xl border border-slate-200 bg-white p-6 text-left transition hover:border-indigo-300"
                >
                  <BarChart3 className="mb-4 h-6 w-6 text-indigo-600" />

                  <h3 className="font-semibold">
                    Financial scenario simulator
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed text-slate-500">
                    Explore potential revenue, conversion rates,
                    incremental contribution and break-even points.
                  </p>
                </button>
              </div>
            </>
          )}

          {/* MARKET INTELLIGENCE */}

          {activeTab === "Market Intelligence" && (
            <>
              <h1 className="text-4xl font-semibold tracking-tight">
                Market intelligence
              </h1>

              <p className="mt-3 text-slate-500">
                Public research evidence and strategic implications.
              </p>

              <div className="mt-8 space-y-5">
                {sources.map((source) => (
                  <article
                    key={source.id}
                    className="rounded-xl border border-slate-200 bg-white p-6"
                  >
                    <div className="flex items-center justify-between">
                      <p className="text-xs font-semibold uppercase tracking-wider text-indigo-600">
                        {source.category}
                      </p>

                      <span className="text-xs text-slate-400">
                        {source.id}
                      </span>
                    </div>

                    <h2 className="mt-3 text-xl font-semibold">
                      {source.title}
                    </h2>

                    <p className="mt-1 text-sm text-slate-400">
                      {source.company} · {source.type}
                    </p>

                    <p className="mt-4 leading-relaxed text-slate-600">
                      {source.summary}
                    </p>

                    <div className="mt-5 rounded-lg bg-slate-50 p-4">
                      <p className="text-xs font-semibold uppercase text-slate-500">
                        Strategic interpretation
                      </p>

                      <p className="mt-2 text-sm leading-relaxed">
                        {source.implication}
                      </p>
                    </div>

                    <a
                      href={source.url}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-indigo-600"
                    >
                      View original source
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </article>
                ))}
              </div>
            </>
          )}

          {/* COMPETITIVE LANDSCAPE */}

          {activeTab === "Competitive Landscape" && (
            <>
              <h1 className="text-4xl font-semibold tracking-tight">
                Competitive landscape
              </h1>

              <p className="mt-3 text-slate-500">
                Compare market positioning and strategic differentiation.
              </p>

              <div className="mt-8 grid gap-5 xl:grid-cols-3">
                {competitors.map((company) => (
                  <article
                    key={company.id}
                    className="rounded-xl border border-slate-200 bg-white p-6"
                  >
                    <p className="text-xs font-semibold text-indigo-600">
                      {company.category}
                    </p>

                    <h2 className="mt-3 text-2xl font-semibold">
                      {company.name}
                    </h2>

                    <p className="mt-3 text-sm leading-relaxed text-slate-500">
                      {company.positioning}
                    </p>

                    <h3 className="mb-3 mt-6 text-sm font-semibold">
                      Core strengths
                    </h3>

                    <div className="space-y-2">
                      {company.strengths.map((strength) => (
                        <div
                          key={strength}
                          className="rounded-lg bg-slate-50 p-3 text-sm"
                        >
                          {strength}
                        </div>
                      ))}
                    </div>

                    <h3 className="mb-3 mt-6 text-sm font-semibold">
                      Strategic questions
                    </h3>

                    <ul className="space-y-3 text-sm leading-relaxed text-slate-600">
                      {company.strategicQuestions.map((question) => (
                        <li key={question}>• {question}</li>
                      ))}
                    </ul>

                    <a
                      href={company.website}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-6 inline-flex items-center gap-2 text-sm font-medium text-indigo-600"
                    >
                      Company website
                      <ExternalLink className="h-3 w-3" />
                    </a>
                  </article>
                ))}
              </div>
            </>
          )}

          {/* OPPORTUNITY ASSESSMENT */}

          {activeTab === "Opportunity Assessment" && (
            <>
              <h1 className="text-4xl font-semibold tracking-tight">
                Opportunity assessment
              </h1>

              <p className="mt-3 text-slate-500">
                Evaluate strategic hypotheses and define validation plans.
              </p>

              <OpportunityScoring />

              <h2 className="mt-10 text-xl font-semibold">
                Detailed opportunity analysis
              </h2>

              <div className="mt-5 flex flex-wrap gap-3">
                {opportunities.map((item, index) => (
                  <button
                    key={item.id}
                    onClick={() => setSelectedOpportunity(index)}
                    className={`rounded-lg border px-4 py-3 text-sm transition ${
                      selectedOpportunity === index
                        ? "border-indigo-600 bg-indigo-600 text-white"
                        : "border-slate-200 bg-white text-slate-600 hover:border-indigo-300"
                    }`}
                  >
                    Opportunity {index + 1}
                  </button>
                ))}
              </div>

              <article className="mt-6 rounded-xl border border-slate-200 bg-white p-8">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-semibold uppercase text-indigo-600">
                    {opportunity.category}
                  </p>

                  <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-800">
                    {opportunity.status}
                  </span>
                </div>

                <h2 className="mt-3 text-3xl font-semibold">
                  {opportunity.title}
                </h2>

                <p className="mt-4 text-lg text-slate-600">
                  {opportunity.thesis}
                </p>

                <div className="mt-6 rounded-lg bg-slate-50 p-5">
                  <p className="text-xs font-semibold uppercase text-slate-500">
                    Target customer
                  </p>

                  <p className="mt-2">
                    {opportunity.targetCustomer}
                  </p>

                  <p className="mt-5 text-xs font-semibold uppercase text-slate-500">
                    Value proposition
                  </p>

                  <p className="mt-2">
                    {opportunity.valueProposition}
                  </p>
                </div>

                <div className="mt-8 grid gap-8 lg:grid-cols-2">
                  <div>
                    <h3 className="mb-4 font-semibold">
                      Validation plan
                    </h3>

                    {opportunity.validationSteps.map((step, index) => (
                      <div
                        key={step}
                        className="mb-3 flex gap-3 rounded-lg bg-slate-50 p-4 text-sm"
                      >
                        <span className="font-semibold text-indigo-600">
                          {index + 1}.
                        </span>

                        {step}
                      </div>
                    ))}
                  </div>

                  <div>
                    <h3 className="mb-4 font-semibold">
                      Success metrics
                    </h3>

                    {opportunity.successMetrics.map((metric) => (
                      <div
                        key={metric}
                        className="mb-3 rounded-lg border border-slate-200 p-4 text-sm"
                      >
                        {metric}
                      </div>
                    ))}
                  </div>
                </div>

                <h3 className="mb-4 mt-8 font-semibold">
                  Key risks
                </h3>

                <div className="space-y-3">
                  {opportunity.risks.map((risk) => (
                    <div
                      key={risk}
                      className="rounded-lg bg-amber-50 p-4 text-sm text-amber-900"
                    >
                      {risk}
                    </div>
                  ))}
                </div>

                <h3 className="mb-4 mt-8 font-semibold">
                  Supporting research
                </h3>

                <div className="space-y-3">
                  {sources
                    .filter((source) =>
                      opportunity.sourceIds.includes(source.id)
                    )
                    .map((source) => (
                      <a
                        key={source.id}
                        href={source.url}
                        target="_blank"
                        rel="noreferrer"
                        className="flex items-center justify-between rounded-lg border border-slate-200 p-4 text-sm text-indigo-600"
                      >
                        {source.title}
                        <ExternalLink className="h-4 w-4" />
                      </a>
                    ))}
                </div>
              </article>
            </>
          )}

          {/* FINANCIAL SCENARIOS */}

          {activeTab === "Financial Scenarios" && (
            <FinancialScenarios />
          )}

          {/* EXECUTIVE BRIEF */}

          {activeTab === "Executive Brief" && (
            <ExecutiveBrief />
          )}

          <footer className="mt-12 border-t border-slate-200 py-6 text-xs leading-relaxed text-slate-400">
            Independent research prototype by Gabrielle Childers.
            Not affiliated with CPOHQ. Strategic hypotheses require
            validation and do not represent internal company data.
          </footer>
        </div>
      </div>
    </main>
  );
}
