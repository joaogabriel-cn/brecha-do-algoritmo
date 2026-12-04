import type { Paragraph } from "../content";
import { parseInline } from "./inline";

export function ParagraphView({ p, keyPrefix = "p" }: { p: Paragraph; keyPrefix?: string }) {
  const size = p.size ?? 19;
  const style = {
    // títulos (>=24px) encolhem em celular estreito; texto corrido fica no tamanho definido
    fontSize: size >= 24 ? `min(${size}px, ${(size / 4.1).toFixed(2)}vw)` : `${size}px`,
    fontWeight: p.bold ? 700 : 400,
    textAlign: p.align ?? "left",
    lineHeight: size >= 24 ? 1.15 : 1.5,
  } as const;

  return <p style={style}>{parseInline(p.markup, keyPrefix)}</p>;
}
