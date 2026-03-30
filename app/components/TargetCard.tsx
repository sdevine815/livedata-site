import Link from "next/link";

interface TargetCardProps {
  target: string;
  title: string;
  description: string;
  href: string;
  indicators: string[];
  color: string;
  icon: string;
}

export default function TargetCard({
  target,
  title,
  description,
  href,
  indicators,
  color,
  icon,
}: TargetCardProps) {
  return (
    <Link href={href}>
      <div className="group rounded-xl border border-card-border bg-card-bg p-6 transition-all card-glow hover:border-accent/30">
        <div className="mb-4 flex items-center justify-between">
          <span
            className="rounded-lg px-3 py-1 text-xs font-semibold"
            style={{ backgroundColor: `${color}20`, color }}
          >
            {target}
          </span>
          <span className="text-2xl">{icon}</span>
        </div>
        <h3 className="mb-2 text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
          {title}
        </h3>
        <p className="mb-4 text-sm text-muted leading-relaxed">{description}</p>
        <div className="space-y-1">
          {indicators.map((ind) => (
            <div key={ind} className="flex items-center gap-2 text-xs text-muted">
              <span className="inline-block h-1 w-1 rounded-full" style={{ backgroundColor: color }} />
              {ind}
            </div>
          ))}
        </div>
        <div className="mt-4 flex items-center gap-1 text-sm font-medium text-accent opacity-0 transition-opacity group-hover:opacity-100">
          View Data
          <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M6 12l4-4-4-4" />
          </svg>
        </div>
      </div>
    </Link>
  );
}
