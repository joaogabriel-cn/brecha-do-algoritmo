import { answerEcho, type AnswerId, type Block, type Step } from "../content";
import { BlockView } from "./BlockView";
import { CtaButton } from "./CtaButton";
import { ProgressBar } from "./ProgressBar";

type Answers = Partial<Record<AnswerId, number>>;

// Troca {{ans:<id>}} pelo eco da resposta; sem resposta (pulou pelo DevNav), usa a 1ª opção.
function fillAnswers(block: Block, answers: Answers): Block {
  if (block.type !== "text" && block.type !== "callout") return block;
  return {
    ...block,
    paragraphs: block.paragraphs.map((p) => ({
      ...p,
      markup: p.markup.replace(/\{\{ans:(\w+)\}\}/g, (_, id: AnswerId) => answerEcho[id]?.[answers[id] ?? 0] ?? ""),
    })),
  };
}

export function StepView({
  step,
  progress,
  answers,
  onNext,
  onAnswer,
}: {
  step: Step;
  progress: number;
  answers: Answers;
  onNext: () => void;
  onAnswer: (id: AnswerId, option: number) => void;
}) {
  const optionsBlock = step.blocks.find((b) => b.type === "options");

  return (
    <div className="flex min-h-[100svh] flex-col px-6 pt-6 pb-6">
      <ProgressBar progress={progress} />
      <div className="flex-1 space-y-6">
        {step.blocks.map((block, i) =>
          block.type === "options" ? (
            <div key={i} className="space-y-3">
              {block.options.map((opt, o) => (
                <button
                  key={opt}
                  type="button"
                  onClick={() => onAnswer(block.id, o)}
                  className="flex w-full items-center gap-3 rounded-2xl border border-zinc-800 bg-zinc-900/60 px-4 py-4 text-left text-base leading-snug text-zinc-100 transition-colors hover:border-red-600 active:scale-[0.99] active:border-red-500 active:bg-red-500/10 cursor-pointer"
                >
                  <span className="h-4 w-4 shrink-0 rounded-full border border-zinc-500" />
                  {opt}
                </button>
              ))}
            </div>
          ) : (
            <BlockView key={i} block={fillAnswers(block, answers)} />
          )
        )}
      </div>
      {step.cta && !optionsBlock && (
        <div className="sticky bottom-0 -mx-6 mt-8 bg-gradient-to-t from-black via-black/95 to-transparent px-6 pt-6 pb-4">
          <CtaButton onClick={() => onNext()}>{step.cta}</CtaButton>
        </div>
      )}
    </div>
  );
}
