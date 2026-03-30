"use client";

import LiveCounter from "../../components/LiveCounter";
import ChartWrapper from "../../components/ChartWrapper";
import Link from "next/link";

const ihrCapacityData = [
  { year: "2010", global: 42, highincome: 72, lowincome: 28 },
  { year: "2012", global: 48, highincome: 76, lowincome: 32 },
  { year: "2014", global: 52, highincome: 79, lowincome: 35 },
  { year: "2016", global: 55, highincome: 82, lowincome: 38 },
  { year: "2018", global: 58, highincome: 84, lowincome: 40 },
  { year: "2020", global: 61, highincome: 86, lowincome: 43 },
  { year: "2022", global: 65, highincome: 88, lowincome: 47 },
  { year: "2024", global: 67, highincome: 90, lowincome: 50 },
];

const regionCapacityData = [
  { region: "Africa", capacity: 46 },
  { region: "Americas", capacity: 68 },
  { region: "SE Asia", capacity: 58 },
  { region: "Europe", capacity: 77 },
  { region: "E. Med.", capacity: 55 },
  { region: "W. Pacific", capacity: 71 },
];

const preparednessComponents = [
  { component: "Legislation", score: 72 },
  { component: "Coordination", score: 65 },
  { component: "Surveillance", score: 68 },
  { component: "Response", score: 61 },
  { component: "Preparedness", score: 58 },
  { component: "Risk Comm.", score: 54 },
  { component: "Human Resources", score: 49 },
  { component: "Laboratory", score: 63 },
];

export default function EmergencyPreparednessPage() {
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
            <span className="rounded-lg bg-accent/10 px-3 py-1 text-sm font-semibold text-accent">
              Target 3.d
            </span>
          </div>
          <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
            Emergency Preparedness & Risk Reduction
          </h1>
          <p className="mt-3 max-w-3xl text-muted leading-relaxed">
            Strengthen the capacity of all countries, in particular developing countries, for early
            warning, risk reduction and management of national and global health risks. Measured
            through International Health Regulations (IHR) core capacity scores.
          </p>
        </div>

        {/* Live Counters */}
        <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <LiveCounter
            label="Global IHR Capacity Score"
            baseValue={67}
            incrementPerSecond={0}
            suffix="%"
            color="text-accent"
            description="Average IHR core capacity index across all countries"
          />
          <LiveCounter
            label="Countries Reporting"
            baseValue={196}
            incrementPerSecond={0}
            color="text-accent-blue"
            description="Countries submitting IHR self-assessment reports"
          />
          <LiveCounter
            label="Health Emergencies Active"
            baseValue={63}
            incrementPerSecond={0}
            color="text-accent-red"
            description="WHO-graded health emergencies currently active worldwide"
          />
        </div>

        {/* Charts */}
        <div className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            <ChartWrapper
              title="Indicator 3.d.1 — IHR Capacity Score Trends by Income"
              data={ihrCapacityData}
              type="area"
              xAxisKey="year"
              dataKeys={[
                { key: "highincome", color: "#00d4aa", name: "High Income" },
                { key: "global", color: "#f59e0b", name: "Global Average" },
                { key: "lowincome", color: "#ef4444", name: "Low Income" },
              ]}
            />
            <ChartWrapper
              title="Indicator 3.d.1 — IHR Capacity by WHO Region (%)"
              data={regionCapacityData}
              type="bar"
              xAxisKey="region"
              dataKeys={[
                { key: "capacity", color: "#00d4aa", name: "IHR Capacity %" },
              ]}
            />
          </div>
          <ChartWrapper
            title="Preparedness Component Scores — Global Average (%)"
            data={preparednessComponents}
            type="bar"
            xAxisKey="component"
            dataKeys={[
              { key: "score", color: "#8b5cf6", name: "Score %" },
            ]}
          />
        </div>

        {/* Key Facts */}
        <div className="mt-10 rounded-xl border border-card-border bg-card-bg p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Key Facts</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex gap-3">
              <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-accent" />
              <p className="text-sm text-muted">
                Only half of all countries have the minimum IHR core capacities needed to detect, assess, and respond to public health threats.
              </p>
            </div>
            <div className="flex gap-3">
              <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-accent" />
              <p className="text-sm text-muted">
                Low-income countries score on average 40 percentage points lower than high-income countries on IHR capacity indices.
              </p>
            </div>
            <div className="flex gap-3">
              <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-accent" />
              <p className="text-sm text-muted">
                Human resources and risk communication are the weakest preparedness components globally, both scoring below 55%.
              </p>
            </div>
            <div className="flex gap-3">
              <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-accent" />
              <p className="text-sm text-muted">
                The COVID-19 pandemic exposed critical gaps: countries with higher IHR scores had faster initial response times.
              </p>
            </div>
          </div>
        </div>

        {/* Source */}
        <p className="mt-6 text-xs text-muted/60">
          Data sourced from WHO IHR Core Capacity Monitoring Framework, WHO Health Emergency Dashboard,
          and the Global Health Security Index. Figures represent the latest available estimates.
        </p>
      </div>
    </div>
  );
}
