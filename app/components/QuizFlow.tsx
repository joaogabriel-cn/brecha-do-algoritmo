"use client";

import { useEffect, useState } from "react";
import { CHECKOUT_DESCONTO_URL, exitIntent, flow, offerExit, type AnswerId, type Step } from "../content";
import { BlockView } from "./BlockView";
import { CtaButton } from "./CtaButton";
import { Cover } from "./Cover";
import { DevNav } from "./DevNav";
import { Offer } from "./Offer";
import { StepView } from "./StepView";

// -1 = capa, 0..flow.length-1 = etapas, flow.length = oferta final
const LAST_INDEX = flow.length;
const OFFER_EXIT = -3; // "espera!" com R$ 9,99 de quem volta a partir da oferta
const EXIT = -2; // tela de "espera!" de quem volta a partir da capa (back redirect)

// Pergunta ramificada: troca os blocos pela versão da resposta anterior.
function resolve(step: Step, answers: Answers): Step {
  if (!step.branchBy || !step.branches) return step;
  return { ...step, blocks: step.branches[answers[step.branchBy] ?? 0] ?? step.branches[0] };
}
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
    if (typeof step === "number" && step >= OFFER_EXIT && step <= LAST_INDEX) setIndex(step);
    else {
      // mantém o estado interno do Next, senão ele recarrega a página
      history.replaceState({ ...history.state, step: EXIT }, "");
      history.pushState({ ...history.state, step: -1 }, "");
    }
    const onPop = (e: PopStateEvent) => setIndex(typeof e.state?.step === "number" ? e.state.step : -1);
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  const next = () => {
    const to = Math.min(index + 1, LAST_INDEX);
    if (to === index) return;
    // a oferta ganha uma entrada antes dela: o "voltar" cai na condição de R$ 9,99
    if (to === LAST_INDEX) history.pushState({ ...history.state, step: OFFER_EXIT }, "");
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
  if (index === OFFER_EXIT) {
    body = (
      <div className="flex min-h-[100svh] flex-col px-4">
        <div className="flex flex-1 flex-col justify-center gap-4 py-6">
          {offerExit.blocks.map((b, i) => <BlockView key={i} block={b} />)}
        </div>
        <div className="sticky bottom-0 -mx-4 space-y-2 bg-black px-4 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <CtaButton href={CHECKOUT_DESCONTO_URL}>{offerExit.cta}</CtaButton>
          {CHECKOUT_DESCONTO_URL === "#" && <p className="text-center"><span className="rounded bg-yellow-300 px-1 text-xs font-semibold text-black">[INSERIR: link do checkout de R$ 9,99]</span></p>}
          <button type="button" onClick={() => history.forward()} className="w-full py-2 text-[14px] text-ig-muted underline cursor-pointer">{offerExit.back}</button>
        </div>
      </div>
    );
  } else if (index === EXIT) {
    body = (
      <div className="flex min-h-[100svh] flex-col px-4">
        <div className="flex flex-1 flex-col justify-center gap-4 py-6">
          {exitIntent.blocks.map((b, i) => <BlockView key={i} block={b} />)}
        </div>
        <div className="sticky bottom-0 -mx-4 bg-black px-4 pt-3 pb-[max(1.25rem,env(safe-area-inset-bottom))]">
          <CtaButton onClick={() => history.forward()}>{exitIntent.cta}</CtaButton>
        </div>
      </div>
    );
  } else if (index === -1) {
    body = <Cover onStart={next} />;
  } else if (index >= flow.length) {
    body = <Offer />;
  } else {
    body = (
      <StepView
        key={index}
        step={resolve(flow[index], answers)}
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
