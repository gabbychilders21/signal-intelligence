
"use client";

import { useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const currency = (value: number) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

export default function FinancialScenarios() {
  const [audience, setAudience] = useState(1000);
  const [pilotRate, setPilotRate] = useState(10);
  const [conversion, setConversion] = useState(30);
  const [annualPrice, setAnnualPrice] = useState(12000);
  const [grossMargin, setGrossMargin] = useState(75);
  const [investment, setInvestment] = useState(150000);

  const pilots = audience * (pilotRate / 100);
  const customers = pilots * (conversion / 100);
  const arr = customers * annualPrice;
  const grossProfit = arr * (grossMargin / 100);
  const contribution = grossProfit - investment;

  const breakEvenCustomers =
    annualPrice > 0 && grossMargin > 0
      ? Math.ceil(
          investment /
            (annualPrice * (grossMargin / 100))
        )
      : null;

  const scenarios = [
    { name: "Conservative", multiplier: 0.5 },
    { name: "Base", multiplier: 1 },
    { name: "Upside", multiplier: 1.5 },
  ].map((scenario) => {
    const scenarioConversion = Math.min(
      100,
      conversion * scenario.multiplier
    );

    return {
      name: scenario.name,
      revenue:
        pilots *
        (scenarioConversion / 100) *
        annualPrice,
    };
  });

  const controls = [
    {
      label: "Addressable executive audience",
      value: audience,
      min: 100,
      max: 10000,
      step: 100,
      setter: setAudience,
      format: audience.toLocaleString(),
    },
    {
      label: "Pilot participation rate",
      value: pilotRate,
      min: 0,
      max: 100,
      step: 1,
      setter: setPilotRate,
      format: `${pilotRate}%`,
    },
    {
      label: "Pilot-to-paid conversion",
      value: conversion,
      min: 0,
      max: 100,
      step: 1,
      setter: setConversion,
      format: `${conversion}%`,
    },
    {
      label: "Annual contract value",
      value: annualPrice,
      min: 1000,
      max: 50000,
      step: 1000,
      setter: setAnnualPrice,
      format: currency(annualPrice),
    },
    {
      label: "Gross margin",
      value: grossMargin,
      min: 10,
      max: 100,
      step: 5,
      setter: setGrossMargin,
      format: `${grossMargin}%`,
    },
    {
      label: "Incremental annual investment",
      value: investment,
      min: 0,
      max: 1000000,
      step: 10000,
      setter: setInvestment,
      format: currency(investment),
    },
  ];

  return (
    <section className="space-y-6">
      <div>
        <h1 className="text-4xl font-semibold tracking-tight">
          Financial scenarios
        </h1>

        <p className="mt-3 text-slate-500">
          Explore the potential economics of community-to-enterprise
          expansion under adjustable assumptions.
        </p>
      </div>

      <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
        Illustrative scenario model. All inputs are hypothetical
        and do not represent CPOHQ's actual customer counts,
        pricing, conversion rates, costs or financial performance.
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        {[
          {
            label: "Potential annual recurring revenue",
            value: currency(arr),
          },
          {
            label: "Expected paid accounts",
            value: customers.toFixed(1),
          },
          {
            label: "Annualized incremental contribution",
            value: currency(contribution),
          },
        ].map((metric) => (
          <div
            key={metric.label}
            className="rounded-xl border border-slate-200 bg-white p-6"
          >
            <p className="text-sm text-slate-500">
              {metric.label}
            </p>
            <p className="mt-3 text-3xl font-semibold">
              {metric.value}
            </p>
          </div>
        ))}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold">
            Model assumptions
          </h2>

          <div className="mt-6 space-y-6">
            {controls.map((control) => (
              <div key={control.label}>
                <div className="mb-3 flex justify-between gap-4 text-sm">
                  <span>{control.label}</span>
                  <span className="font-semibold text-indigo-600">
                    {control.format}
                  </span>
                </div>

                <input
                  type="range"
                  aria-label={control.label}
                  min={control.min}
                  max={control.max}
                  step={control.step}
                  value={control.value}
                  onChange={(event) =>
                    control.setter(Number(event.target.value))
                  }
                  className="w-full accent-indigo-600"
                />
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-6">
          <h2 className="text-lg font-semibold">
            Revenue sensitivity
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Conversion rate varies by 50% below and above
            the base assumption, capped at 100%.
          </p>

          <div className="mt-6 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={scenarios}>
                <CartesianGrid
                  strokeDasharray="3 3"
                  vertical={false}
                />
                <XAxis dataKey="name" fontSize={12} />
                <YAxis
                  fontSize={12}
                  tickFormatter={(value) =>
                    `$${(value / 1000).toFixed(0)}k`
                  }
                />
                <Tooltip
                  formatter={(value) =>
                    currency(Number(value))
                  }
                />
                <Bar
                  dataKey="revenue"
                  name="Potential ARR"
                  fill="#4f46e5"
                  radius={[6, 6, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <div className="mt-6 rounded-lg bg-slate-50 p-4">
            <p className="text-sm text-slate-500">
              Break-even paid accounts
            </p>

            <p className="mt-2 text-3xl font-semibold">
              {breakEvenCustomers ?? "N/A"}
            </p>

            <p className="mt-2 text-xs text-slate-500">
              Accounts required to cover incremental annual
              investment after assumed cost of revenue.
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold">
          Conversion funnel
        </h2>

        <div className="mt-6 space-y-5">
          {[
            {
              label: "Addressable audience",
              value: audience,
            },
            {
              label: "Expected pilots",
              value: pilots,
            },
            {
              label: "Expected paid accounts",
              value: customers,
            },
          ].map((stage) => (
            <div key={stage.label}>
              <div className="mb-2 flex justify-between text-sm">
                <span>{stage.label}</span>
                <span className="font-semibold">
                  {stage.value.toLocaleString("en-US", {
                    maximumFractionDigits: 1,
                  })}
                </span>
              </div>

              <div className="h-4 overflow-hidden rounded-full bg-slate-100">
                <div
                  className="h-full rounded-full bg-indigo-600 transition-all"
                  style={{
                    width: `${(stage.value / audience) * 100}%`,
                  }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-xl border border-slate-200 bg-white p-6">
        <h2 className="text-lg font-semibold">
          Model methodology
        </h2>

        <div className="mt-4 space-y-3 text-sm leading-relaxed text-slate-600">
          <p>
            Expected pilots = addressable audience × pilot rate.
          </p>
          <p>
            Expected paid accounts = pilots × paid conversion rate.
          </p>
          <p>
            Potential ARR = expected paid accounts × annual
            contract value.
          </p>
          <p>
            Annualized contribution = ARR × gross margin
            − incremental annual investment.
          </p>
          <p>
            This is a steady-state scenario, not a first-year
            revenue forecast. It excludes acquisition timing,
            churn, taxes, financing and other corporate costs.
          </p>
        </div>
      </div>
    </section>
  );
}
