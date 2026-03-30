"use client";

import LiveCounter from "../../components/LiveCounter";
import ChartWrapper from "../../components/ChartWrapper";
import Link from "next/link";

const treatmentAccessData = [
  { year: "2010", coverage: 12, target: 50 },
  { year: "2012", coverage: 16, target: 50 },
  { year: "2014", coverage: 20, target: 50 },
  { year: "2016", coverage: 24, target: 50 },
  { year: "2018", coverage: 28, target: 50 },
  { year: "2020", coverage: 30, target: 50 },
  { year: "2022", coverage: 33, target: 50 },
  { year: "2024", coverage: 36, target: 50 },
];

const alcoholConsumptionData = [
  { region: "Africa", liters: 6.3 },
  { region: "Americas", liters: 8.0 },
  { region: "SE Asia", liters: 4.7 },
  { region: "Europe", liters: 9.8 },
  { region: "E. Med.", liters: 0.6 },
  { region: "W. Pacific", liters: 7.3 },
];

const alcoholTrendData = [
  { year: "2000", global: 6.2, highincome: 10.5, lowincome: 3.1 },
  { year: "2005", global: 6.1, highincome: 10.1, lowincome: 3.4 },
  { year: "2010", global: 6.4, highincome: 9.8, lowincome: 3.8 },
  { year: "2015", global: 6.2, highincome: 9.3, lowincome: 4.0 },
  { year: "2019", global: 5.8, highincome: 9.0, lowincome: 3.9 },
  { year: "2022", global: 5.5, highincome: 8.6, lowincome: 3.7 },
];

export default function SubstanceAbusePage() {
  return (
    <div className="min-h-screen px-4 py-12 sm:px-6">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="mb-8">
          <Link href="/" className="mb-4 inline-flex items-center gap-1 text-sm text-muted hover:text-accent transition-colors">
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
              <path d="M10 12L6 8l4-4" />
            </svg>
            Dashboard
          </Link>
          <div className="flex items-center gap-3 mb-2">
            <span className="rounded-lg bg-accent-blue/10 px-3 py-1 text-sm font-semibold text-accent-blue">
              Target 3.5
            </span>
          </div>
          <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
            Substance Abuse Prevention & Treatment
          </h1>
          <p className="mt-3 max-w-3xl text-muted leading-relaxed">
            Strengthen the prevention and treatment of substance abuse, including narcotic drug abuse
            and harmful use of alcohol. This target tracks access to treatment services and harmful
            alcohol use trends worldwide.
          </p>
        </div>

        {/* Live Counters */}
        <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <LiveCounter
            label="Alcohol-Related Deaths (YTD)"
            baseValue={756000}
            incrementPerSecond={0.095}
            color="text-accent-blue"
            description="Estimated deaths attributable to alcohol in 2024"
          />
          <LiveCounter
            label="People Needing Treatment"
            baseValue={35000000}
            incrementPerSecond={0.4}
            color="text-accent-amber"
            description="People worldwide with substance use disorders"
          />
          <LiveCounter
            label="Treatment Coverage"
            baseValue={36}
            incrementPerSecond={0}
            suffix="%"
            color="text-accent"
            description="Percentage receiving treatment (Indicator 3.5.1)"
          />
        </div>

        {/* Charts */}
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <ChartWrapper
              title="Indicator 3.5.1 — Treatment Coverage vs Target (%)"
              data={treatmentAccessData}
              type="area"
              xAxisKey="year"
              dataKeys={[
                { key: "coverage", color: "#3b82f6", name: "Actual Coverage %" },
                { key: "target", color: "#00d4aa", name: "2030 Target %" },
              ]}
            />
            <ChartWrapper
              title="Indicator 3.5.2 — Alcohol Consumption by WHO Region (Liters per Capita)"
              data={alcoholConsumptionData}
              type="bar"
              xAxisKey="region"
              dataKeys={[
                { key: "liters", color: "#3b82f6", name: "Liters Pure Alcohol" },
              ]}
            />
          </div>
          <ChartWrapper
            title="Indicator 3.5.2 — Alcohol Consumption Trends by Income Group (Liters per Capita)"
            data={alcoholTrendData}
            type="line"
            xAxisKey="year"
            dataKeys={[
              { key: "global", color: "#f59e0b", name: "Global Average" },
              { key: "highincome", color: "#ef4444", name: "High Income" },
              { key: "lowincome", color: "#00d4aa", name: "Low Income" },
            ]}
          />
        </div>

        {/* Key Facts */}
        <div className="mt-10 rounded-xl border border-card-border bg-card-bg p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Key Facts</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex gap-3">
              <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-accent-blue" />
              <p className="text-sm text-muted">
                3 million deaths every year result from harmful use of alcohol, representing 5.3% of all deaths globally.
              </p>
            </div>
            <div className="flex gap-3">
              <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-accent-blue" />
              <p className="text-sm text-muted">
                Only 1 in 7 people with drug use disorders worldwide receives treatment in a given year.
              </p>
            </div>
            <div className="flex gap-3">
              <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-accent-blue" />
              <p className="text-sm text-muted">
                Alcohol is a causal factor in more than 200 disease and injury conditions, including cancers, liver cirrhosis, and injuries.
              </p>
            </div>
            <div className="flex gap-3">
              <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-accent-blue" />
              <p className="text-sm text-muted">
                The European region has the highest per capita alcohol consumption, but rates have declined 10% since 2010.
              </p>
            </div>
          </div>
        </div>

        {/* Source */}
        <p className="mt-6 text-xs text-muted/60">
          Data sourced from WHO Global Health Observatory, Global Status Report on Alcohol and Health,
          and UNODC World Drug Report. Figures are estimates based on the latest available data.
        </p>
      </div>
    </div>
  );
}
