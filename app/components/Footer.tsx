export default function Footer() {
  return (
    <footer className="border-t border-card-border bg-background">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
          <div>
            <p className="text-sm text-muted">
              Health in Real Time &mdash; SDG 3: Good Health and Well-Being
            </p>
            <p className="text-xs text-muted/60 mt-1">
              Data sourced from WHO Global Health Observatory &amp; UN SDG Indicators Database
            </p>
          </div>
          <div className="flex items-center gap-4 text-xs text-muted">
            <span>Sean Devine</span>
            <span className="text-card-border">|</span>
            <span>Web Tools: Global Learning</span>
            <span className="text-card-border">|</span>
            <span>Stockton University</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
