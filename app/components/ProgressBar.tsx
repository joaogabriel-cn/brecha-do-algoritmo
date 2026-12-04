export function ProgressBar({ progress }: { progress: number }) {
  return (
    <div className="flex items-center gap-3" aria-label={`Progresso ${progress}%`}>
      <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-zinc-800">
        <div
          className="h-full rounded-full bg-gradient-to-r from-red-600 to-orange-500 transition-all duration-500"
          style={{ width: `${progress}%` }}
        />
      </div>
      <span className="w-9 text-right text-xs font-semibold text-red-500">{progress}%</span>
    </div>
  );
}
