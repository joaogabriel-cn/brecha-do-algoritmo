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

  const next = () => setIndex((i) => Math.min(i + 1, LAST_INDEX));
  const prev = () => setIndex((i) => Math.max(i - 1, -1));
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
