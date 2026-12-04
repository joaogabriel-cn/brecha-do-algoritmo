"use client";

import { useEffect, useState } from "react";
import { flow, type AnswerId } from "../content";
import { Cover } from "./Cover";
import { DevNav } from "./DevNav";
import { Offer } from "./Offer";
import { StepView } from "./StepView";

// -1 = capa, 0..flow.length-1 = etapas, flow.length = oferta final
const LAST_INDEX = flow.length;
const STORE = "brecha-quiz"; // respostas sobrevivem ao recarregar (o navegador do Instagram recarrega muito)

type Answers = Partial<Record<AnswerId, number>>;

export function QuizFlow() {
  const [index, setIndex] = useState(-1);
  const [answers, setAnswers] = useState<Answers>({});

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [index]);

  // Cada etapa vira uma entrada no histórico: o "voltar" do navegador/celular volta uma etapa.
  // Ao recarregar, a etapa vem do histórico e as respostas da sessão.
  useEffect(() => {
    try {
      const saved = JSON.parse(sessionStorage.getItem(STORE) ?? "{}");
      if (saved && typeof saved === "object") setAnswers(saved);
    } catch {
      /* sessão corrompida ou bloqueada: começa sem respostas */
    }
    const step = history.state?.step;
    if (typeof step === "number" && step >= -1 && step <= LAST_INDEX) setIndex(step);
    else history.replaceState({ ...history.state, step: -1 }, ""); // mantém o estado interno do Next, senão ele recarrega a página
    const onPop = (e: PopStateEvent) => setIndex(typeof e.state?.step === "number" ? e.state.step : -1);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const next = () => {
    const to = Math.min(index + 1, LAST_INDEX);
    if (to === index) return;
    history.pushState({ ...history.state, step: to }, "");
    setIndex(to);
  };
  const prev = () => {
    if (index > -1) history.back();
  };
  const answer = (id: AnswerId, option: number) => {
    setAnswers((a) => {
      const updated = { ...a, [id]: option };
      try {
        sessionStorage.setItem(STORE, JSON.stringify(updated));
      } catch {
        /* sem armazenamento (aba anônima): segue só na memória */
      }
      return updated;
    });
    next();
  };

  const label = index === -1 ? "Capa" : index >= flow.length ? "Oferta" : `Etapa ${index + 1} de ${flow.length}`;

  let body: React.ReactNode;
  if (index === -1) {
    body = <Cover onStart={next} />;
  } else if (index >= flow.length) {
    body = <Offer />;
  } else {
    body = (
      <StepView
        key={index}
        step={flow[index]}
        index={index}
        total={flow.length}
        answers={answers}
        onNext={next}
        onBack={prev}
        onAnswer={answer}
      />
    );
  }

  return (
    <div>
      {process.env.NODE_ENV === "development" && <DevNav label={label} onPrev={prev} onNext={next} canPrev={index > -1} canNext={index < LAST_INDEX} />}
      {body}
    </div>
  );
}
