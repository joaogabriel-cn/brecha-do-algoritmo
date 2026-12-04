"use client";

import { useEffect, useState } from "react";
import { flow, type AnswerId } from "../content";
import { Cover } from "./Cover";
import { DevNav } from "./DevNav";
import { Offer } from "./Offer";
import { StepView } from "./StepView";

// -1 = capa, 0..flow.length-1 = etapas, flow.length = oferta final
const LAST_INDEX = flow.length;

export function QuizFlow() {
  const [index, setIndex] = useState(-1);
  const [answers, setAnswers] = useState<Partial<Record<AnswerId, number>>>({});

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [index]);

  // Cada etapa vira uma entrada no histórico: o "voltar" do navegador/celular volta uma etapa.
  useEffect(() => {
    history.replaceState({ ...history.state, step: -1 }, ""); // mantém o estado interno do Next, senão ele recarrega a página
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
    setAnswers((a) => ({ ...a, [id]: option }));
    next();
  };

  const label = index === -1 ? "Capa" : index >= flow.length ? "Oferta" : `Etapa ${index + 1} de ${flow.length}`;

  let body: React.ReactNode;
  if (index === -1) {
    body = <Cover onStart={next} />;
  } else if (index >= flow.length) {
    body = <Offer />;
  } else {
    const progress = Math.round(((index + 1) / (flow.length + 1)) * 100);
    body = <StepView step={flow[index]} progress={progress} answers={answers} onNext={next} onAnswer={answer} />;
  }

  return (
    <div>
      {process.env.NODE_ENV === "development" && <DevNav label={label} onPrev={prev} onNext={next} canPrev={index > -1} canNext={index < LAST_INDEX} />}
      {body}
    </div>
  );
}
