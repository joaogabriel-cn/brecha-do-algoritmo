import type { Block } from "../content";
import { PostFrame } from "./ig";
import { ExampleTag, Mockup } from "./mockups";
import { ParagraphView } from "./ParagraphView";
import { VideoPlaceholder } from "./VideoPlaceholder";
import { parseInline } from "./inline";

// Caminho de "hoje" até a meta da pessoa: só etapas, sem prazo nem valor inventado.
function GoalChart({ block }: { block: Extract<Block, { type: "chart" }> }) {
  const steps = [block.start, ...block.points, block.goal];
  const n = steps.length - 1;
  const pts = steps.map((_, i) => [8 + (i * 284) / n, 92 - Math.pow(i / n, 1.6) * 78]);
  const d = pts.map(([x, y], i) => `${i ? "L" : "M"}${x},${y}`).join(" ");
  return (
    <div className="rounded-2xl border border-ig-line bg-ig-surface px-4 py-3">
      <p className="mb-1 text-[13px] font-semibold text-ig-text">O seu caminho com a brecha</p>
      <svg viewBox="0 0 300 100" preserveAspectRatio="none" className="h-14 w-full" aria-hidden>
        <path d={`${d} L292,100 L8,100 Z`} fill="url(#area)" opacity="0.35" />
        <path d={d} fill="none" stroke="var(--ig-green)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" className="ring-fill" />
        {pts.map(([x, y], i) => <circle key={i} cx={x} cy={y} r={i === n ? 6 : 4} fill={i === n ? "var(--ig-green)" : "#fff"} />)}
        <defs><linearGradient id="area" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--ig-green)" /><stop offset="1" stopColor="var(--ig-green)" stopOpacity="0" /></linearGradient></defs>
      </svg>
      <div className="mt-1 flex justify-between gap-1 text-[10px] leading-tight text-ig-muted">
        {steps.map((t, i) => <span key={i} className={`w-0 flex-1 ${i === 0 ? "text-left" : i === n ? "text-right font-bold text-ig-green" : "text-center"}`}>{parseInline(t, `g${i}`)}</span>)}
      </div>
    </div>
  );
}

const calloutStyles: Record<"yellow" | "red" | "green" | "plain", string> = {
  yellow: "border border-ig-red/35 bg-ig-red/[0.07]",
  red: "border border-ig-red/35 bg-ig-red/[0.07]",
  green: "border border-ig-green/40 bg-ig-green/[0.12]",
  plain: "border border-ig-line bg-ig-surface",
};

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "text":
      return (
        <div className="space-y-3 [&_strong]:font-bold">
          {block.paragraphs.map((p, i) => (
            <ParagraphView key={i} p={p} keyPrefix={`t${i}`} />
          ))}
        </div>
      );
    case "callout":
      return (
        <div className={`space-y-2.5 rounded-2xl p-4 ${calloutStyles[block.variant]} [&_strong]:font-bold`}>
          {block.paragraphs.map((p, i) => (
            <ParagraphView key={i} p={p} keyPrefix={`c${i}`} />
          ))}
        </div>
      );
    case "image":
      return <PostFrame label={block.label} ratio="aspect-[2/1]" />;
    case "gallery":
      return (
        <div className="grid grid-cols-3 gap-2">
          {block.labels.map((label, i) => (
            <figure key={i} className="relative aspect-square overflow-hidden rounded-xl border border-ig-line bg-ig-surface">
              <ExampleTag label={label} />
              <Mockup label={label} />
            </figure>
          ))}
        </div>
      );
    case "chart":
      return <GoalChart block={block} />;
    case "video":
      return <VideoPlaceholder label={block.label} />;
    case "options":
      return null; // tratado em StepView (precisa do callback onSelect)
  }
}
