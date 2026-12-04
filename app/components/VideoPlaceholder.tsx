export function VideoPlaceholder({ label = "Vídeo em produção" }: { label?: string }) {
  return (
    <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl border border-ig-line bg-ig-surface">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-ig-text" aria-hidden>
          <path d="M8 5v14l11-7z" />
        </svg>
      </div>
      <span className="absolute bottom-3 text-xs text-ig-muted">{label}</span>
    </div>
  );
}
