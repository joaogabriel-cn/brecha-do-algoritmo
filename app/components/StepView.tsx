import { answerEcho, type AnswerId, type Block, type Step } from "../content";
import { BlockView } from "./BlockView";
import { ImagePlaceholder } from "./ImagePlaceholder";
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
    <div className="flex min-h-[100svh] flex-col px-5">
      <div className="sticky top-0 z-10 bg-black pt-4 pb-3">
        <ProgressBar progress={progress} />
      </div>
      {/* conteúdo curto fica centralizado; conteúdo longo rola com o botão preso no rodapé */}
      <div className="flex flex-1 flex-col justify-center gap-5 py-3">
        {step.blocks.map((block, i) => {
          if (block.type === "image") {
            if (step.blocks[i - 1]?.type === "image") return null; // já entrou na galeria
            let n = 1;
            while (step.blocks[i + n]?.type === "image") n++;
            if (n === 1) return <ImagePlaceholder key={i} label={block.label} />;
            return (
              <div key={i} className="grid gap-2" style={{ gridTemplateColumns: `repeat(${n}, 1fr)` }}>
                {Array.from({ length: n }, (_, k) => (
                  <ImagePlaceholder key={k} aspect="aspect-[9/16]" />
                ))}
              </div>
            );
          }
          if (block.type === "options")
            return (
              <div key={i} className="space-y-2.5">
                {block.options.map((opt, o) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => onAnswer(block.id, o)}
                    className="flex min-h-14 w-full items-center gap-3 rounded-xl border border-zinc-800 bg-zinc-900/70 px-4 py-3 text-left text-[15px] leading-snug text-zinc-100 transition-colors hover:border-red-600 active:border-red-500 active:bg-red-500/10 cursor-pointer"
                  >
                    <span className="h-4 w-4 shrink-0 rounded-full border border-zinc-500" />
                    {opt}
                  </button>
                ))}
              </div>
            );
          return <BlockView key={i} block={fillAnswers(block, answers)} />;
        })}
      </div>
      {step.cta && !optionsBlock && (
        <div className="sticky bottom-0 -mx-5 bg-black px-5 pt-3 pb-5">
          <CtaButton onClick={() => onNext()}>{step.cta}</CtaButton>
        </div>
      )}
    </div>
  );
}
