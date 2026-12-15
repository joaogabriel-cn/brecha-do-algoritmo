import type { Block } from "../content";
import { PostFrame } from "./ig";
import { ExampleTag, Mockup } from "./mockups";
import { ParagraphView } from "./ParagraphView";
import { VideoPlaceholder } from "./VideoPlaceholder";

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
            <figure key={i} className="relative aspect-[9/16] overflow-hidden rounded-xl border border-ig-line bg-ig-surface">
              <ExampleTag label={label} />
              <Mockup label={label} />
            </figure>
          ))}
        </div>
      );
    case "video":
      return <VideoPlaceholder />;
    case "options":
      return null; // tratado em StepView (precisa do callback onSelect)
  }
}
