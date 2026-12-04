import type { Paragraph } from "../content";
import { parseInline } from "./inline";

// Escala única de tipografia: o `size` do conteúdo só escolhe o nível, não o px exato.
// Negrito do parágrafo inteiro só vale em títulos; no texto, o destaque vem do **...**.
function tier(size: number) {
  if (size >= 26) return "text-[clamp(22px,7vw,27px)] leading-[1.15] font-extrabold tracking-tight text-white";
  if (size >= 22) return "text-[20px] leading-snug font-bold text-white";
  if (size >= 17) return "text-[16px] leading-relaxed text-zinc-300 [&_strong]:text-white";
  return "text-[14px] leading-relaxed text-zinc-400 [&_strong]:text-zinc-100";
}

export function ParagraphView({ p, keyPrefix = "p" }: { p: Paragraph; keyPrefix?: string }) {
  const align = p.align === "center" ? "text-center" : "text-left";
  return <p className={`${tier(p.size ?? 19)} ${align}`}>{parseInline(p.markup, keyPrefix)}</p>;
}
