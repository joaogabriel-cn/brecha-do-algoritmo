export function ImagePlaceholder({ aspect = "aspect-[16/9]", label }: { aspect?: string; label?: string }) {
  return (
    <div className={`relative flex flex-col ${aspect} w-full items-center justify-center rounded-xl border border-zinc-800 bg-zinc-900/60`}>
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" className="opacity-30">
        <rect x="3" y="3" width="18" height="18" rx="2" stroke="white" strokeWidth="1.5" />
        <circle cx="8.5" cy="8.5" r="1.5" fill="white" />
        <path d="M21 15l-5-5L5 21" stroke="white" strokeWidth="1.5" />
      </svg>
      {label && <span className="absolute m-2 rounded bg-yellow-300 px-1.5 text-center text-xs font-semibold text-black">{label}</span>}
    </div>
  );
}
