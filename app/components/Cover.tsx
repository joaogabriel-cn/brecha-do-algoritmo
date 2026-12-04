import { cover } from "../content";
import { BlockView } from "./BlockView";
import { CtaButton } from "./CtaButton";

function LogoMark() {
  return (
    <svg width="44" height="44" viewBox="0 0 64 64" fill="none" className="mx-auto">
      <path d="M32 4L58 56H40L36 44H28L24 56H6L32 4Z" fill="#e11d1d" />
    </svg>
  );
}

function PlaceholderIcon() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" className="opacity-30">
      <rect x="3" y="3" width="18" height="18" rx="2" stroke="white" strokeWidth="1.5" />
      <circle cx="8.5" cy="8.5" r="1.5" fill="white" />
      <path d="M21 15l-5-5L5 21" stroke="white" strokeWidth="1.5" />
    </svg>
  );
}

export function Cover({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex min-h-[100svh] flex-col justify-center gap-4 px-5 pt-5">
      <LogoMark />

      <div className="flex overflow-hidden rounded-2xl border border-zinc-800">
        {cover.photos.map((photo, i) => (
          <div key={i} className={i > 0 ? "flex-1 border-l border-zinc-800" : "flex-1"}>
            <div className="relative flex aspect-square items-center justify-center bg-gradient-to-br from-zinc-800 to-black">
              <PlaceholderIcon />
              <span className="absolute bottom-2 mx-1 rounded bg-yellow-300 px-1 text-center text-[10px] font-semibold leading-tight text-black">[INSERIR: foto]</span>
            </div>
            <p className="bg-black py-2 text-center text-[13px] font-extrabold uppercase tracking-wide text-white">
              {photo.caption}
            </p>
          </div>
        ))}
      </div>

      <div className="space-y-2">
        {cover.blocks.map((block, i) => (
          <BlockView key={i} block={block} />
        ))}
      </div>

      <div className="sticky bottom-0 -mx-5 bg-black px-5 pt-3 pb-5">
        <CtaButton onClick={onStart}>{cover.cta}</CtaButton>
      </div>
    </div>
  );
}
