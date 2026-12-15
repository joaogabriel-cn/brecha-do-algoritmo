"use client";

import { useState } from "react";
import { answerEcho, type AnswerId, type Block, type Step } from "../content";
import { BlockView } from "./BlockView";
import { CtaButton } from "./CtaButton";
import { DiagnosisView } from "./DiagnosisView";
import { IconCheck, PostFrame, StoryHeader } from "./ig";

type Answers = Partial<Record<AnswerId, number>>;

// Troca {{ans:<id>}} pelo eco da resposta; sem resposta (pulou pelo DevNav), usa a 1ª opção.
function fillAnswers(block: Block, answers: Answers): Block {
  const fill = (m: string) => m.replace(/\{\{ans:(\w+)\}\}/g, (_, id: AnswerId) => answerEcho[id]?.[answers[id] ?? 0] ?? "");
  if (block.type === "chart") return { ...block, goal: fill(block.goal) };
  if (block.type !== "text" && block.type !== "callout") return block;
  return {
    ...block,
    paragraphs: block.paragraphs.map((p) => ({
      ...p,
      markup: p.markup.replace(/\{\{ans:(\w+)\}\}/g, (_, id: AnswerId) => answerEcho[id]?.[answers[id] ?? 0] ?? ""),
    })),
  };
}

const SELECT_DELAY_MS = 220; // tempo para a pessoa ver o que marcou antes de avançar

export function StepView({
  step,
  index,
  total,
  answers,
  onNext,
  onBack,
  onAnswer,
}: {
  step: Step;
  index: number;
  total: number;
  answers: Answers;
  onNext: () => void;
  onBack: () => void;
  onAnswer: (id: AnswerId, option: number) => void;
}) {
  const [picked, setPicked] = useState<number | null>(null);
  const optionsBlock = step.blocks.find((b) => b.type === "options");
  // a tela que ecoa as respostas ({{ans:}}) é o diagnóstico e tem um visual próprio
  const isDiagnosis = step.blocks.some((b) => (b.type === "text" || b.type === "callout") && b.paragraphs.some((p) => p.markup.includes("{{ans:")));

  const pick = (id: AnswerId, o: number) => {
    if (picked !== null) return;
    setPicked(o);
    setTimeout(() => onAnswer(id, o), SELECT_DELAY_MS);
  };

  return (
    <div className="flex min-h-[100svh] flex-col px-4">
      <div className="sticky top-0 z-10 bg-black pt-3 pb-1">
        <StoryHeader total={total} current={index} onBack={onBack} />
      </div>
      {/* conteúdo curto fica centralizado; conteúdo longo rola com o botão preso no rodapé */}
      <div className="flex flex-1 flex-col justify-center gap-4 py-3">
        {isDiagnosis ? (
          <DiagnosisView blocks={step.blocks.map((b) => fillAnswers(b, answers))} />
        ) : (
          step.blocks.map((block, i) => (
            <div key={i} className="rise" style={{ animationDelay: `${i * 80}ms` }}>{renderBlock(block, i)}</div>
          ))
        )}
      </div>
      {step.cta && !optionsBlock && (
        <div className="sticky bottom-0 -mx-4 bg-black px-4 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <CtaButton onClick={() => onNext()}>{step.cta}</CtaButton>
        </div>
      )}
    </div>
  );

  function renderBlock(block: Block, i: number) {
    if (block.type === "image") {
      if (step.blocks[i - 1]?.type === "image") return null;
      return <PostFrame label={block.label} />;
    }
    if (block.type === "options")
      return (
              <div className="space-y-2.5" role="radiogroup">
                {block.options.map((opt, o) => {
                  const on = picked === o;
                  return (
                    <button
                      key={opt}
                      type="button"
                      role="radio"
                      aria-checked={on}
                      onClick={() => pick(block.id, o)}
                      className={`relative flex min-h-14 w-full items-center gap-3 rounded-2xl border px-4 py-3 text-left text-[15px] leading-snug transition-colors duration-150 cursor-pointer ${
                        on ? "pop border-ig-blue bg-ig-blue/15 text-ig-text" : "border-ig-line bg-ig-surface text-ig-text hover:border-ig-muted/40 active:bg-white/5"
                      }`}
                    >
                      <span
                        className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 transition-colors duration-150 ${
                          on ? "border-ig-blue bg-ig-blue text-white" : "border-ig-muted/60"
                        }`}
                      >
                        {on && <IconCheck />}
                      </span>
                      {opt}
                      {on && <span className="plus-one pointer-events-none absolute right-4 top-1/2 text-[13px] font-extrabold text-ig-blue" aria-hidden>+1</span>}
                    </button>
                  );
                })}
              </div>
            );
    return <BlockView block={fillAnswers(block, answers)} />;
  }
}
