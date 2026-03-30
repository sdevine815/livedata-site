"use client";

import { useEffect, useState } from "react";

interface LiveCounterProps {
  label: string;
  baseValue: number;
  incrementPerSecond: number;
  suffix?: string;
  prefix?: string;
  color?: string;
  description?: string;
}

export default function LiveCounter({
  label,
  baseValue,
  incrementPerSecond,
  suffix = "",
  prefix = "",
  color = "text-accent",
  description,
}: LiveCounterProps) {
  const [value, setValue] = useState(baseValue);

  useEffect(() => {
    const interval = setInterval(() => {
      setValue((prev) => prev + incrementPerSecond);
    }, 1000);
    return () => clearInterval(interval);
  }, [incrementPerSecond]);

  const formatted = value >= 1000000
    ? `${(value / 1000000).toFixed(value >= 10000000 ? 1 : 2)}M`
    : value >= 1000
    ? `${(value / 1000).toFixed(value >= 10000 ? 1 : 2)}K`
    : value.toFixed(0);

  return (
    <div className="rounded-xl border border-card-border bg-card-bg p-5 card-glow transition-all">
      <div className="mb-1 flex items-center gap-2">
        <span className="pulse-dot inline-block h-1.5 w-1.5 rounded-full bg-accent" />
        <span className="text-xs font-medium uppercase tracking-wider text-muted">
          {label}
        </span>
      </div>
      <div className={`font-mono text-3xl font-bold ${color} count-animate`}>
        {prefix}{formatted}{suffix}
      </div>
      {description && (
        <p className="mt-2 text-xs text-muted">{description}</p>
      )}
    </div>
  );
}
