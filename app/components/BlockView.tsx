import type { Block } from "../content";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { ParagraphView } from "./ParagraphView";
import { VideoPlaceholder } from "./VideoPlaceholder";

const calloutStyles: Record<"yellow" | "red" | "plain", string> = {
  yellow: "border border-red-500/40 bg-red-500/[0.06]",
  red: "border border-zinc-800 border-l-[3px] border-l-red-500 bg-zinc-900/70",
  plain: "border border-zinc-800 bg-zinc-900/70",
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
        <div className={`space-y-2 rounded-xl p-4 ${calloutStyles[block.variant]} [&_strong]:font-bold`}>
          {block.paragraphs.map((p, i) => (
            <ParagraphView key={i} p={p} keyPrefix={`c${i}`} />
          ))}
        </div>
      );
    case "image":
      return <ImagePlaceholder label={block.label} />;
    case "video":
      return <VideoPlaceholder />;
    case "options":
      return null; // tratado em StepView (precisa do callback onSelect)
  }
}
