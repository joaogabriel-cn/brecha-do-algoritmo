import { cover } from "../content";
import { BlockView } from "./BlockView";
import { CtaButton } from "./CtaButton";
import { Avatar, Handle, IconImage } from "./ig";

// Capa no formato de perfil: avatar com anel de story e a grade de posts.
export function Cover({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex min-h-[100svh] flex-col justify-center gap-5 px-4 pt-6">
      <div className="flex flex-col items-center gap-2">
        <Avatar size={72} />
        <Handle className="text-[15px]" />
      </div>

      <div className="-mx-4 grid grid-cols-3 gap-[2px]">
        {cover.photos.map((photo, i) => (
          <div key={i} className="relative flex aspect-[4/5] items-center justify-center bg-ig-surface">
            <IconImage />
            <span className="absolute top-2 mx-1 rounded bg-yellow-300 px-1 text-center text-[11px] font-semibold leading-tight text-black">[INSERIR: foto]</span>
            <p className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 to-transparent px-1.5 pt-6 pb-2 text-center text-[12px] font-extrabold uppercase leading-tight tracking-wide text-white">
              {photo.caption}
            </p>
          </div>
        ))}
      </div>

      <div className="space-y-3">
        {cover.blocks.map((block, i) => (
          <BlockView key={i} block={block} />
        ))}
      </div>

      <div className="sticky bottom-0 -mx-4 bg-black px-4 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
        <CtaButton onClick={onStart}>{cover.cta}</CtaButton>
      </div>
    </div>
  );
}
