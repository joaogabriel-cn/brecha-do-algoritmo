"use client";

import { useState } from "react";
import { flow } from "../content";
import { Cover } from "./Cover";
import { DevNav } from "./DevNav";
import { Offer } from "./Offer";
import { StepView } from "./StepView";

// -1 = capa, 0..flow.length-1 = etapas, flow.length = oferta final
const LAST_INDEX = flow.length;

export function QuizFlow() {
  const [index, setIndex] = useState(-1);

  const next = () => setIndex((i) => Math.min(i + 1, LAST_INDEX));
  const prev = () => setIndex((i) => Math.max(i - 1, -1));

  const label = index === -1 ? "Capa" : index >= flow.length ? "Oferta" : `Etapa ${index + 1} de ${flow.length}`;

  let body: React.ReactNode;
  if (index === -1) {
    body = <Cover onStart={next} />;
  } else if (index >= flow.length) {
    body = <Offer />;
  } else {
    body = <StepView step={flow[index]} onNext={next} />;
  }

  return (
    <div>
      <DevNav label={label} onPrev={prev} onNext={next} canPrev={index > -1} canNext={index < LAST_INDEX} />
      {body}
    </div>
  );
}
