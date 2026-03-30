"use client";

import LiveCounter from "../../components/LiveCounter";
import ChartWrapper from "../../components/ChartWrapper";
import Link from "next/link";

const airPollutionTrend = [
  { year: "2000", household: 3600, ambient: 2900, total: 6500 },
  { year: "2005", household: 3400, ambient: 3100, total: 6500 },
  { year: "2010", household: 3100, ambient: 3300, total: 6400 },
  { year: "2015", household: 2800, ambient: 3400, total: 6200 },
  { year: "2019", household: 2300, ambient: 3700, total: 6000 },
  { year: "2022", household: 2100, ambient: 3500, total: 5600 },
];

const pollutionByRegion = [
  { region: "Africa", air: 1100, water: 540, poisoning: 35 },
  { region: "Americas", air: 320, water: 28, poisoning: 18 },
  { region: "SE Asia", air: 2200, water: 320, poisoning: 38 },
  { region: "Europe", air: 480, water: 14, poisoning: 22 },
  { region: "E. Med.", air: 390, water: 95, poisoning: 12 },
  { region: "W. Pacific", air: 1800, water: 110, poisoning: 19 },
];

const waterHygieneTrend = [
  { year: "2000", deaths: 1400 },
  { year: "2005", deaths: 1200 },
  { year: "2010", deaths: 1000 },
  { year: "2015", deaths: 870 },
  { year: "2019", deaths: 740 },
  { year: "2022", deaths: 680 },
];

const poisoningTrend = [
  { year: "2000", deaths: 188 },
  { year: "2005", deaths: 172 },
  { year: "2010", deaths: 156 },
  { year: "2015", deaths: 139 },
  { year: "2019", deaths: 128 },
  { year: "2022", deaths: 118 },
];

export default function PollutionPage() {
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
            <span className="rounded-lg bg-accent-red/10 px-3 py-1 text-sm font-semibold text-accent-red">
              Target 3.9
            </span>
          </div>
          <h1 className="text-3xl font-bold text-foreground sm:text-4xl">
            Reduce Illness & Death from Pollution
          </h1>
          <p className="mt-3 max-w-3xl text-muted leading-relaxed">
            By 2030, substantially reduce the number of deaths and illnesses from hazardous chemicals
            and air, water and soil pollution and contamination. This target covers three distinct
            mortality indicators.
          </p>
        </div>

        {/* Live Counters */}
        <div className="mb-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <LiveCounter
            label="Air Pollution Deaths (YTD)"
            baseValue={1723000}
            incrementPerSecond={0.22}
            color="text-accent-red"
            description="Indicator 3.9.1 — Household & ambient"
          />
          <LiveCounter
            label="Water/Hygiene Deaths (YTD)"
            baseValue={432000}
            incrementPerSecond={0.054}
            color="text-accent-amber"
            description="Indicator 3.9.2 — Unsafe WASH"
          />
          <LiveCounter
            label="Poisoning Deaths (YTD)"
            baseValue={78000}
            incrementPerSecond={0.0095}
            color="text-accent-purple"
            description="Indicator 3.9.3 — Unintentional"
          />
          <LiveCounter
            label="Total Pollution Deaths (YTD)"
            baseValue={2233000}
            incrementPerSecond={0.28}
            color="text-foreground"
            description="Combined 3.9.1 + 3.9.2 + 3.9.3"
          />
        </div>

        {/* Charts */}
        <div className="space-y-6">
          <ChartWrapper
            title="Indicator 3.9.1 — Air Pollution Mortality Trends (Deaths in Thousands)"
            data={airPollutionTrend}
            type="area"
            xAxisKey="year"
            dataKeys={[
              { key: "total", color: "#ef4444", name: "Total" },
              { key: "ambient", color: "#f59e0b", name: "Ambient (Outdoor)" },
              { key: "household", color: "#8b5cf6", name: "Household (Indoor)" },
            ]}
          />
          <div className="grid gap-6 lg:grid-cols-2">
            <ChartWrapper
              title="Indicator 3.9.2 — Water & Hygiene Deaths Trend (Thousands)"
              data={waterHygieneTrend}
              type="line"
              xAxisKey="year"
              dataKeys={[
                { key: "deaths", color: "#f59e0b", name: "Deaths (thousands)" },
              ]}
            />
            <ChartWrapper
              title="Indicator 3.9.3 — Unintentional Poisoning Mortality Trend (Thousands)"
              data={poisoningTrend}
              type="line"
              xAxisKey="year"
              dataKeys={[
                { key: "deaths", color: "#8b5cf6", name: "Deaths (thousands)" },
              ]}
            />
          </div>
          <ChartWrapper
            title="Pollution Mortality by WHO Region (Deaths in Thousands)"
            data={pollutionByRegion}
            type="bar"
            xAxisKey="region"
            dataKeys={[
              { key: "air", color: "#ef4444", name: "Air Pollution" },
              { key: "water", color: "#f59e0b", name: "Water & Hygiene" },
              { key: "poisoning", color: "#8b5cf6", name: "Poisoning" },
            ]}
          />
        </div>

        {/* Key Facts */}
        <div className="mt-10 rounded-xl border border-card-border bg-card-bg p-6">
          <h3 className="mb-4 text-lg font-semibold text-foreground">Key Facts</h3>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="flex gap-3">
              <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-accent-red" />
              <p className="text-sm text-muted">
                Air pollution is the single largest environmental health risk, causing an estimated 7 million premature deaths annually.
              </p>
            </div>
            <div className="flex gap-3">
              <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-accent-red" />
              <p className="text-sm text-muted">
                91% of the world&apos;s population lives in places where air quality levels exceed WHO guideline limits.
              </p>
            </div>
            <div className="flex gap-3">
              <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-accent-amber" />
              <p className="text-sm text-muted">
                Contaminated water and poor sanitation are linked to diseases like cholera, diarrhea, dysentery, hepatitis A, and typhoid.
              </p>
            </div>
            <div className="flex gap-3">
              <span className="mt-1 inline-block h-2 w-2 shrink-0 rounded-full bg-accent-purple" />
              <p className="text-sm text-muted">
                An estimated 118,000 deaths annually result from unintentional poisoning, with low-income countries disproportionately affected.
              </p>
            </div>
          </div>
        </div>

        {/* Source */}
        <p className="mt-6 text-xs text-muted/60">
          Data sourced from WHO Global Health Observatory, WHO Ambient Air Quality Database, and
          UNICEF/WHO Joint Monitoring Programme. Figures are estimates based on latest available data.
        </p>
      </div>
    </div>
  );
}
