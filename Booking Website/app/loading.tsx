export default function Loading() {
  return (
    <div
      className="flex min-h-[50vh] items-center justify-center"
      role="status"
      aria-live="polite"
    >
      <div className="flex flex-col items-center gap-3 text-muted">
        <div className="size-8 animate-spin rounded-full border-2 border-gold/30 border-t-gold" />
        <p className="text-sm tracking-wide">Loading…</p>
      </div>
    </div>
  );
}
