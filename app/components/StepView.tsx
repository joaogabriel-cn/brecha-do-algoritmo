import type { Step } from "../content";
import { BlockView } from "./BlockView";
import { CtaButton } from "./CtaButton";
import { ProgressBar } from "./ProgressBar";

export function StepView({ step, onNext }: { step: Step; onNext: (option?: string) => void }) {
  const optionsBlock = step.blocks.find((b) => b.type === "options");

  return (
    <div className="flex min-h-[calc(100svh-56px)] flex-col px-5 pt-6 pb-8">
      <ProgressBar progress={step.progress} />
      <div className="flex-1 space-y-4">
        {step.blocks.map((block, i) =>
          block.type === "options" ? (
            <div key={i} className="space-y-3">
              {block.options.map((opt) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => onNext(opt)}
                  className="flex w-full items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/60 p-4 text-left text-[15px] text-zinc-100 transition-colors hover:border-red-600 cursor-pointer"
                >
                  <span className="h-4 w-4 shrink-0 rounded-full border border-zinc-500" />
                  {opt}
                </button>
              ))}
            </div>
          ) : (
            <BlockView key={i} block={block} />
          )
        )}
      </div>
      {step.cta && !optionsBlock && (
        <div className="pt-6">
          <CtaButton onClick={() => onNext()}>{step.cta}</CtaButton>
        </div>
      )}
    </div>
  );
}
