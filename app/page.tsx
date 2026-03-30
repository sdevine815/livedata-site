import LiveCounter from "./components/LiveCounter";
import TargetCard from "./components/TargetCard";

export default function Home() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="hero-gradient relative overflow-hidden px-4 pb-16 pt-20 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="flex items-center gap-2 mb-6">
            <span className="pulse-dot inline-block h-2 w-2 rounded-full bg-accent" />
            <span className="text-sm font-medium text-accent">Live Data Active</span>
          </div>
          <h1 className="mb-4 text-4xl font-bold tracking-tight text-foreground sm:text-6xl">
            Health in{" "}
            <span className="bg-gradient-to-r from-accent to-accent-blue bg-clip-text text-transparent">
              Real Time
            </span>
          </h1>
          <p className="mb-2 max-w-2xl text-lg text-muted leading-relaxed">
            A live statistics dashboard bridging the gap between static reports
            and real-world health trends. Tracking UN Sustainable Development
            Goal 3: Good Health and Well-Being.
          </p>
          <p className="max-w-xl text-sm text-muted/70">
            Sean Devine &middot; Web Tools: Global Learning &middot; Stockton University
          </p>
        </div>
      </section>

      {/* Live Counters */}
      <section className="border-t border-card-border px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-6 text-sm font-semibold uppercase tracking-wider text-muted">
            Global Health Counters — Estimated in Real Time
          </h2>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <LiveCounter
              label="Air Pollution Deaths"
              baseValue={1723000}
              incrementPerSecond={0.22}
              color="text-accent-red"
              description="Estimated deaths from household & ambient air pollution this year (3.9.1)"
            />
            <LiveCounter
              label="Unsafe Water Deaths"
              baseValue={432000}
              incrementPerSecond={0.054}
              color="text-accent-amber"
              description="Deaths from unsafe water, sanitation & hygiene this year (3.9.2)"
            />
            <LiveCounter
              label="Poisoning Deaths"
              baseValue={78000}
              incrementPerSecond={0.0095}
              color="text-accent-purple"
              description="Unintentional poisoning mortality this year (3.9.3)"
            />
            <LiveCounter
              label="Alcohol-Related Deaths"
              baseValue={756000}
              incrementPerSecond={0.095}
              color="text-accent-blue"
              description="Deaths attributable to harmful use of alcohol this year (3.5.2)"
            />
          </div>
        </div>
      </section>

      {/* Targets */}
      <section className="px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-2 text-2xl font-bold text-foreground">
            SDG 3 Target Areas
          </h2>
          <p className="mb-8 text-sm text-muted">
            Explore interactive data for each focus indicator
          </p>
          <div className="grid gap-6 md:grid-cols-3">
            <TargetCard
              target="Target 3.5"
              title="Substance Abuse Prevention & Treatment"
              description="Strengthen the prevention and treatment of substance abuse, including narcotic drug abuse and harmful use of alcohol."
              href="/targets/substance-abuse"
              indicators={[
                "3.5.1 — Access to treatment services",
                "3.5.2 — Harmful use of alcohol trends",
              ]}
              color="#3b82f6"
              icon="🧪"
            />
            <TargetCard
              target="Target 3.d"
              title="Emergency Preparedness & Risk Reduction"
              description="Strengthen the capacity of all countries for early warning, risk reduction and management of national and global health risks."
              href="/targets/emergency-preparedness"
              indicators={[
                "3.d.1 — IHR capacity score",
                "3.d.1 — Health emergency preparedness index",
              ]}
              color="#00d4aa"
              icon="🚨"
            />
            <TargetCard
              target="Target 3.9"
              title="Reduce Illness & Death from Pollution"
              description="Substantially reduce the number of deaths and illnesses from hazardous chemicals and air, water and soil pollution."
              href="/targets/pollution"
              indicators={[
                "3.9.1 — Air pollution mortality",
                "3.9.2 — Unsafe water & hygiene mortality",
                "3.9.3 — Unintentional poisoning mortality",
              ]}
              color="#ef4444"
              icon="🏭"
            />
          </div>
        </div>
      </section>

      {/* About */}
      <section className="border-t border-card-border px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-7xl">
          <div className="grid gap-12 md:grid-cols-3">
            <div>
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-accent-blue/10">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#3b82f6" strokeWidth="1.5">
                  <path d="M3 17V3h14v14H3z" />
                  <path d="M7 13V9m3 4V7m3 6V5" />
                </svg>
              </div>
              <h3 className="mb-2 font-semibold text-foreground">Data Pipeline</h3>
              <p className="text-sm text-muted leading-relaxed">
                Real-time API connections to WHO and UN health databases for live, accurate data on SDG 3 indicators.
              </p>
            </div>
            <div>
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-accent-purple/10">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#8b5cf6" strokeWidth="1.5">
                  <circle cx="10" cy="10" r="7" />
                  <path d="M10 6v4l3 3" />
                </svg>
              </div>
              <h3 className="mb-2 font-semibold text-foreground">Visualization</h3>
              <p className="text-sm text-muted leading-relaxed">
                Interactive graphs that let users toggle between specific indicators like 3.5.1 and 3.9.2 for deeper insight.
              </p>
            </div>
            <div>
              <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10">
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="#00d4aa" strokeWidth="1.5">
                  <rect x="4" y="2" width="12" height="16" rx="2" />
                  <path d="M8 18h4M10 2v1" />
                </svg>
              </div>
              <h3 className="mb-2 font-semibold text-foreground">Accessibility</h3>
              <p className="text-sm text-muted leading-relaxed">
                Optimized for mobile users in low-bandwidth areas, prioritizing ease of access to critical health information.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
