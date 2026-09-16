export function ImagePlaceholder() {
  return (
    <div className="my-1 flex aspect-[16/10] w-full items-center justify-center rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-black">
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" className="opacity-30">
        <rect x="3" y="3" width="18" height="18" rx="2" stroke="white" strokeWidth="1.5" />
        <circle cx="8.5" cy="8.5" r="1.5" fill="white" />
        <path d="M21 15l-5-5L5 21" stroke="white" strokeWidth="1.5" />
      </svg>
    </div>
  );
}
