export function DevNav({
  label,
  onPrev,
  onNext,
  canPrev,
  canNext,
}: {
  label: string;
  onPrev: () => void;
  onNext: () => void;
  canPrev: boolean;
  canNext: boolean;
}) {
  return (
    <div className="sticky top-0 z-50 flex items-center justify-between gap-2 border-b border-zinc-800 bg-black/90 px-3 py-2 backdrop-blur">
      <button
        type="button"
        onClick={onPrev}
        disabled={!canPrev}
        className="rounded-full border border-zinc-700 px-3 py-1 text-xs font-medium text-zinc-200 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
      >
        ← Voltar
      </button>
      <span className="text-[11px] uppercase tracking-wide text-zinc-500">{label}</span>
      <button
        type="button"
        onClick={onNext}
        disabled={!canNext}
        className="rounded-full border border-zinc-700 px-3 py-1 text-xs font-medium text-zinc-200 disabled:opacity-30 cursor-pointer disabled:cursor-not-allowed"
      >
        Avançar →
      </button>
    </div>
  );
}
