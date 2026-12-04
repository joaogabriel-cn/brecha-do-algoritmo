import type { Block } from "../content";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { ParagraphView } from "./ParagraphView";
import { VideoPlaceholder } from "./VideoPlaceholder";

const calloutStyles: Record<"yellow" | "red" | "plain", string> = {
  yellow: "bg-amber-400 text-zinc-900",
  red: "border border-red-500/70 bg-red-500/[0.04] text-zinc-100",
  plain: "bg-zinc-900/70 border border-zinc-800 text-zinc-100",
};

export function BlockView({ block }: { block: Block }) {
  switch (block.type) {
    case "text":
      return (
        <div className="space-y-3 text-white [&_strong]:font-bold">
          {block.paragraphs.map((p, i) => (
            <ParagraphView key={i} p={p} keyPrefix={`t${i}`} />
          ))}
        </div>
      );
    case "callout":
      return (
        <div className={`space-y-3 rounded-2xl p-5 ${calloutStyles[block.variant]} [&_strong]:font-bold`}>
          {block.paragraphs.map((p, i) => (
            <ParagraphView key={i} p={p} keyPrefix={`c${i}`} />
          ))}
        </div>
      );
    case "image":
      return <ImagePlaceholder />;
    case "video":
      return <VideoPlaceholder />;
    case "options":
      return null; // tratado em StepView (precisa do callback onSelect)
  }
}
