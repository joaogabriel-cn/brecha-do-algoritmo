import type { Paragraph } from "../content";
import { parseInline } from "./inline";

// Escala única de tipografia: o `size` do conteúdo só escolhe o nível, não o px exato.
// Negrito do parágrafo inteiro só vale em títulos; no texto, o destaque vem do **...**.
function tier(size: number) {
  if (size >= 26) return "text-[clamp(22px,7vw,27px)] leading-[1.15] font-extrabold tracking-[-0.02em] text-ig-text [text-wrap:balance]";
  if (size >= 22) return "text-[20px] leading-snug font-bold tracking-[-0.01em] text-ig-text [text-wrap:balance]";
  if (size >= 17) return "text-[16px] leading-relaxed text-ig-text/85 [&_strong]:text-ig-text";
  return "text-[14px] leading-relaxed text-ig-muted [&_strong]:text-ig-text";
}

export function ParagraphView({ p, keyPrefix = "p" }: { p: Paragraph; keyPrefix?: string }) {
  const align = p.align === "center" ? "text-center" : "text-left";
  return <p className={`${tier(p.size ?? 19)} ${align}`}>{parseInline(p.markup, keyPrefix)}</p>;
}
