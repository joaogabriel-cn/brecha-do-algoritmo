export function VideoPlaceholder({ label = "Vídeo em produção" }: { label?: string }) {
  return (
    <div className="relative my-4 flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl border border-zinc-800 bg-gradient-to-br from-zinc-900 to-black">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600/90 shadow-[0_0_30px_rgba(220,38,38,0.5)]">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="white">
          <path d="M8 5v14l11-7z" />
        </svg>
      </div>
      <span className="absolute bottom-3 text-xs tracking-wide text-zinc-500">{label}</span>
    </div>
  );
}
