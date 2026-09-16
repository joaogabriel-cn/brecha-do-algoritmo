import type { CSSProperties } from "react";
import { parseInline } from "./inline";

export function Rich({
  markup,
  className = "",
  style,
}: {
  markup: string;
  className?: string;
  style?: CSSProperties;
}) {
  const paragraphs = markup.split(/\n{2,}/).filter((p) => p.trim().length > 0);
  return (
    <div className={`space-y-3 ${className}`} style={style}>
      {paragraphs.map((p, i) => (
        <p key={i}>{parseInline(p, `p${i}`)}</p>
      ))}
    </div>
  );
}
