import type { ReactNode } from "react";

function pushPlainText(nodes: ReactNode[], text: string, keyPrefix: string) {
  const lines = text.split("\n");
  lines.forEach((line, i) => {
    if (i > 0) nodes.push(<br key={`${keyPrefix}-br${i}`} />);
    if (line) nodes.push(line);
  });
}

const colorClass: Record<string, string> = {
  red: "text-red-500",
  muted: "text-white/55",
  todo: "rounded bg-yellow-300 px-1 font-semibold text-black",
};

export function parseInline(text: string, keyPrefix = "k"): ReactNode[] {
  const nodes: ReactNode[] = [];
  const regex = /\{\{(red|muted|todo):([\s\S]*?)\}\}|\*\*([\s\S]*?)\*\*/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;
  let i = 0;

  while ((match = regex.exec(text))) {
    if (match.index > lastIndex) pushPlainText(nodes, text.slice(lastIndex, match.index), `${keyPrefix}-pre${i}`);
    if (match[1] !== undefined) {
      nodes.push(
        <span key={`${keyPrefix}-${i++}`} className={colorClass[match[1]]}>
          {parseInline(match[2], `${keyPrefix}-${i}`)}
        </span>
      );
    } else if (match[3] !== undefined) {
      nodes.push(<strong key={`${keyPrefix}-${i++}`}>{parseInline(match[3], `${keyPrefix}-${i}`)}</strong>);
    }
    lastIndex = regex.lastIndex;
  }
  if (lastIndex < text.length) pushPlainText(nodes, text.slice(lastIndex), `${keyPrefix}-post`);
  return nodes;
}
