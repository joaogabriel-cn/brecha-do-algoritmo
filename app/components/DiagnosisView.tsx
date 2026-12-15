"use client";

import { useEffect, useState } from "react";
import type { Block } from "../content";
import { BlockView } from "./BlockView";
import { IconCheck } from "./ig";
import { ParagraphView } from "./ParagraphView";

const SCAN_MS = 1500; // a "análise" das respostas: curta o bastante para não irritar, longa o bastante para criar expectativa

// Tela do diagnóstico: os mesmos blocos do conteúdo, mas com uma análise animada,
// cada resposta revelada em sequência e o resultado num cartão verde.
export function DiagnosisView({ blocks }: { blocks: Block[] }) {
  const [revealed, setRevealed] = useState(false);
  useEffect(() => {
    const quick = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setRevealed(true), quick ? 0 : SCAN_MS);
    return () => clearTimeout(t);
  }, []);

  const title = blocks[0];
  const answers = blocks.find((b) => b.type === "callout" && b.variant === "plain");
  const chart = blocks.find((b) => b.type === "chart");
  const result = blocks.find((b) => b.type === "callout" && b.variant !== "plain");

  return (
    <>
      <div className="rise">
        <BlockView block={title} />
      </div>

      {!revealed && (
        <div className="rise flex flex-col items-center gap-4 py-6" role="status" aria-live="polite">
          <span className="story-ring spin h-16 w-16 rounded-full p-[3px]">
            <span className="block h-full w-full rounded-full bg-black" />
          </span>
          <p className="text-[14px] text-ig-muted">Analisando as suas respostas</p>
        </div>
      )}

      {revealed && answers?.type === "callout" && (
        <ul className="divide-y divide-ig-line overflow-hidden rounded-2xl border border-ig-line bg-ig-surface">
          {answers.paragraphs.map((p, i) => (
            <li key={i} className="rise flex items-start gap-3 px-4 py-1.5" style={{ animationDelay: `${i * 140}ms` }}>
              <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ig-blue text-white">
                <IconCheck className="h-3 w-3" />
              </span>
              <ParagraphView p={{ ...p, size: 15 }} keyPrefix={`d${i}`} />
            </li>
          ))}
        </ul>
      )}

      {revealed && chart && (
        <div className="rise" style={{ animationDelay: `${answers?.type === "callout" ? answers.paragraphs.length * 140 : 0}ms` }}>
          <BlockView block={chart} />
        </div>
      )}

      {revealed && result?.type === "callout" && (
        <div
          className="rise relative overflow-hidden rounded-2xl border border-ig-green/40 bg-ig-green/[0.12] px-4 py-3"
          style={{ animationDelay: `${answers?.type === "callout" ? answers.paragraphs.length * 140 + 200 : 0}ms` }}
        >
          <span className="story-ring absolute -right-10 -top-10 h-32 w-32 rounded-full opacity-20 blur-2xl" aria-hidden />
          <div className="flex items-start gap-3">
          <span className="pop flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-ig-green text-black" aria-hidden>
            <IconCheck className="h-5 w-5" />
          </span>
          <div className="space-y-1.5 [&_strong]:font-bold [&_.text-ig-muted]:text-ig-text/85">
            {result.paragraphs.map((p, i) => (
              <ParagraphView key={i} p={p} keyPrefix={`r${i}`} />
            ))}
          </div>
          </div>
        </div>
      )}
    </>
  );
}
