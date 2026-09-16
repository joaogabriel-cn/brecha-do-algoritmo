import type { Paragraph } from "../content";
import { parseInline } from "./inline";

export function ParagraphView({ p, keyPrefix = "p" }: { p: Paragraph; keyPrefix?: string }) {
  const style = {
    fontSize: p.size ? `${p.size}px` : "19px",
    fontWeight: p.bold ? 700 : 400,
    textAlign: p.align ?? "left",
    lineHeight: 1.4,
  } as const;

  return <p style={style}>{parseInline(p.markup, keyPrefix)}</p>;
}
