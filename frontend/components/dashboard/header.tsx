export function Header() {
  return (
    <header className="flex h-12 items-center justify-between border-b border-border bg-card/60 px-6 shrink-0">
      <p className="text-sm font-semibold text-foreground tracking-tight">
        PLTU Suralaya - Reliability Simulator
      </p>
      <div className="flex items-center gap-2">
        <span
          className="h-2 w-2 rounded-full bg-emerald-400"
          aria-hidden="true"
        />
        <span className="text-xs text-muted-foreground">
          API Status:{" "}
          <span className="text-emerald-400 font-medium">Ready</span>
        </span>
      </div>
    </header>
  );
}
