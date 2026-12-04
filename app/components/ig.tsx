import { BRAND } from "../content";
import { ExampleTag, Mockup } from "./mockups";

// Ícones desenhados num traço só (1.75), no estilo da interface do Instagram.
const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.75, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export function IconCheck({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden {...stroke} strokeWidth={3}>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}
export function IconBack() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden {...stroke} strokeWidth={2}>
      <path d="M15 5l-7 7 7 7" />
    </svg>
  );
}
export function IconHeart() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden {...stroke}>
      <path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7.4a4.3 4.3 0 0 1 7.5 2.4C19.5 15.4 12 20 12 20z" />
    </svg>
  );
}
export function IconComment() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden {...stroke}>
      <path d="M20.5 11.6a8.4 8.4 0 0 1-12.3 7.5L3.5 20.5l1.4-4.6A8.4 8.4 0 1 1 20.5 11.6z" />
    </svg>
  );
}
export function IconShare() {
  return (
    <svg viewBox="0 0 24 24" className="h-6 w-6" aria-hidden {...stroke}>
      <path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z" />
    </svg>
  );
}
export function IconImage() {
  return (
    <svg viewBox="0 0 24 24" className="h-7 w-7 text-ig-muted/50" aria-hidden {...stroke}>
      <rect x="3" y="3" width="18" height="18" rx="4" />
      <circle cx="9" cy="9" r="1.6" />
      <path d="M21 15.5l-5-5L5 21" />
    </svg>
  );
}

// Avatar da marca com o anel dos stories. O dono nunca aparece: o avatar é a marca, não um rosto.
export function Avatar({ size = 32 }: { size?: number }) {
  return (
    <span className="story-ring inline-flex shrink-0 items-center justify-center rounded-full p-[2px]" style={{ width: size, height: size }}>
      <span className="flex h-full w-full items-center justify-center rounded-full border-2 border-black bg-ig-surface">
        <svg viewBox="0 0 64 64" style={{ width: size * 0.45, height: size * 0.45 }} aria-hidden>
          <path d="M32 6L57 56H41L37 45H27L23 56H7L32 6Z" fill="#f5f5f5" />
        </svg>
      </span>
    </span>
  );
}

export function Handle({ className = "" }: { className?: string }) {
  return <span className={`font-semibold text-ig-text ${className}`}>{BRAND}</span>;
}

// Barra de segmentos dos stories: cada etapa é um segmento.
export function StoryBar({ total, current }: { total: number; current: number }) {
  return (
    <div className="flex gap-[3px]" role="progressbar" aria-label="Progresso do quiz" aria-valuemin={1} aria-valuemax={total} aria-valuenow={current + 1}>
      {Array.from({ length: total }, (_, i) => (
        <span key={i} className="h-[2px] flex-1 overflow-hidden rounded-full bg-white/25">
          {i <= current && <span className={`block h-full bg-white ${i === current ? "seg-fill" : ""}`} />}
        </span>
      ))}
    </div>
  );
}

// Anel de progresso: o lead vê o quanto falta, como uma barra de fase de jogo.
function ProgressRing({ value }: { value: number }) {
  const r = 15, c = 2 * Math.PI * r;
  return (
    <span className="relative ml-auto flex h-9 w-9 items-center justify-center" aria-hidden>
      <svg viewBox="0 0 36 36" className="absolute inset-0 h-9 w-9 -rotate-90">
        <circle cx="18" cy="18" r={r} fill="none" stroke="#262626" strokeWidth="3" />
        <circle cx="18" cy="18" r={r} fill="none" stroke="url(#ring)" strokeWidth="3" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c * (1 - value)} className="ring-fill" />
        <defs>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#fa7e1e" />
            <stop offset="0.5" stopColor="#d62976" />
            <stop offset="1" stopColor="#4f5bd5" />
          </linearGradient>
        </defs>
      </svg>
      <span className="absolute inset-0 flex items-center justify-center text-[10px] font-bold text-ig-text tabular-nums">{Math.round(value * 100)}%</span>
    </span>
  );
}

export function StoryHeader({ total, current, onBack }: { total: number; current: number; onBack?: () => void }) {
  return (
    <div className="space-y-3">
      <StoryBar total={total} current={current} />
      <div className="flex h-9 items-center gap-2.5">
        {onBack && (
          <button type="button" onClick={onBack} aria-label="Voltar" className="-ml-2 flex h-11 w-11 items-center justify-center rounded-full text-ig-text hover:bg-white/5 active:bg-white/10 cursor-pointer">
            <IconBack />
          </button>
        )}
        <Avatar size={32} />
        <Handle className="text-[14px]" />
        <ProgressRing value={(current + 1) / total} />
      </div>
    </div>
  );
}

// Mídia em formato de post do Instagram: cabeçalho, imagem e a fileira de ações.
export function PostFrame({ label }: { label?: string }) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-ig-line bg-black">
      <div className="flex items-center gap-2 px-3 py-2.5">
        <Avatar size={26} />
        <Handle className="text-[13px]" />
      </div>
      <div className="relative aspect-[4/3] overflow-hidden bg-ig-surface">
        <ExampleTag label={label} />
        <Mockup label={label} />
      </div>
      <div className="flex gap-4 px-3 py-2.5 text-ig-text">
        <IconHeart />
        <IconComment />
        <IconShare />
      </div>
    </figure>
  );
}
