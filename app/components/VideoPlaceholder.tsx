export function VideoPlaceholder({ label = "Vídeo em produção" }: { label?: string }) {
  return (
    <div className="relative flex aspect-video w-full items-center justify-center overflow-hidden rounded-2xl border border-ig-line bg-ig-surface">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/10">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" className="text-ig-text" aria-hidden>
          <path d="M8 5v14l11-7z" />
        </svg>
      </div>
      {label?.startsWith("[INSERIR") ? (
        <span className="absolute left-2 top-2 max-w-[90%] rounded bg-yellow-300/95 px-1.5 py-0.5 text-[10px] font-semibold leading-tight text-black">{label.replace("[INSERIR:", "[ESPAÇO DO VÍDEO ·")}</span>
      ) : (
        <span className="absolute bottom-3 text-xs text-ig-muted">{label}</span>
      )}
    </div>
  );
}
