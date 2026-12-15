import { BRAND, CHECKOUT_URL, offer } from "../content";
import { CtaButton } from "./CtaButton";
import { Avatar, Handle, IconCheck, PostFrame } from "./ig";
import { VideoPlaceholder } from "./VideoPlaceholder";
import { Rich } from "./Rich";

function formatBRL(v: number) {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

const today = new Date().toLocaleDateString("pt-BR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

function Todo({ children }: { children: React.ReactNode }) {
  return <span className="rounded bg-yellow-300 px-1 text-xs font-semibold text-black">{children}</span>;
}

function CheckItem({ children, aside }: { children: React.ReactNode; aside?: React.ReactNode }) {
  return (
    <li className="flex items-start gap-3 text-[15px] leading-snug text-ig-text">
      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-ig-blue text-white">
        <IconCheck className="h-3 w-3" />
      </span>
      <span className="flex-1">{children}</span>
      {aside}
    </li>
  );
}

const card = "rounded-2xl border border-ig-line bg-ig-surface p-5";

export function Offer() {
  return (
    <div className="pb-28">
      <div className="flex items-center gap-2.5 px-4 pt-4 pb-2">
        <Avatar size={32} />
        <Handle className="text-[14px]" />
      </div>

      <div className="space-y-6 px-4 pt-4">
        {/* fim da "fase": o cadeado abre ao chegar na oferta */}
        <div className="rise flex h-14 w-14 items-center justify-center rounded-full story-ring p-[2px]" aria-hidden>
          <span className="flex h-full w-full items-center justify-center rounded-full bg-black text-ig-text">
            <svg viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth={2.25} strokeLinecap="round">
              <rect x="4.5" y="10.5" width="15" height="11" rx="3" />
              <path className="unlock" d="M8 11V7.5a4 4 0 0 1 7.6-1.7" />
            </svg>
          </span>
        </div>
        <header className="space-y-3">
          <Rich markup={offer.eyebrow} className="text-[22px] leading-tight text-ig-red [&_strong]:font-bold" />
          <p className="text-[26px] font-extrabold leading-[1.15] tracking-[-0.02em] text-ig-text [text-wrap:balance]">{offer.headline}</p>
          <Rich markup={offer.subheading} className="text-[15px] leading-relaxed text-ig-text/85 [&_strong]:font-semibold [&_strong]:text-ig-text" />
          <p className="text-[13px] text-ig-muted">
            {offer.deadlineLabel}, {today}. <Todo>[INSERIR: o preço vale só hoje mesmo?]</Todo>
          </p>
        </header>

        <VideoPlaceholder label="[INSERIR: mini VSL 2 · 1 a 2 min · só a oferta: pra quem é, o que recebe, preço e urgência · sem rosto]" />

        <section className={card}>
          <p className="text-[15px] font-semibold text-ig-text">{offer.includes.title}</p>
          <ul className="mt-3 space-y-3">
            {offer.includes.items.map((item) => (
              <CheckItem key={item}>{item}</CheckItem>
            ))}
          </ul>
          <p className="mt-6 text-[15px] font-semibold text-ig-text">{offer.bonuses.title}</p>
          <ul className="mt-3 space-y-3">
            {offer.bonuses.items.map((item) => (
              <CheckItem key={item.name} aside={<span className="shrink-0 text-[13px] text-ig-muted line-through">{formatBRL(item.was)}</span>}>
                {item.name}
              </CheckItem>
            ))}
          </ul>
        </section>

        <section className="text-center">
          <p className="text-[14px] text-ig-muted">
            {offer.pricing.fromLabel} <span className="line-through">{offer.pricing.fromPrice}</span> {offer.pricing.perLabel}
          </p>
          <p className="mt-1 text-[52px] font-extrabold leading-none tracking-[-0.03em] text-ig-text tabular-nums">
            {offer.pricing.pixPrice} <span className="text-[18px] font-semibold tracking-normal text-ig-muted">{offer.pricing.pixSuffix}</span>
          </p>
          <div className="mt-5">
            <CtaButton href={CHECKOUT_URL}>{offer.cta}</CtaButton>
          </div>
          {CHECKOUT_URL === "#" && (
            <p className="mt-2">
              <Todo>[INSERIR: link do checkout]</Todo>
            </p>
          )}
          {offer.socialProof && <p className="mt-2 text-[13px] text-ig-muted">{offer.socialProof}</p>}
        </section>

        <section className={card}>
          <p className="text-[20px] font-bold leading-tight text-ig-text">{offer.guarantee.title}</p>
          <Rich markup={offer.guarantee.markup} className="mt-3 text-[15px] leading-relaxed text-ig-text/85 [&_strong]:font-semibold [&_strong]:text-ig-text" />
        </section>

        <section className="space-y-4">
          <PostFrame label="[INSERIR: imagem da página ou de bastidor, sem rosto]" />
          {offer.founderStory.name && <p className="text-[15px] font-bold text-ig-text">Meu nome é {offer.founderStory.name}.</p>}
          <Rich markup={offer.founderStory.markup} className="text-[15px] leading-relaxed text-ig-text/85 [&_strong]:font-semibold [&_strong]:text-ig-text" />
        </section>

        <section>
          <p className="text-[20px] font-bold text-ig-text">Perguntas frequentes</p>
          <div className="mt-3 divide-y divide-ig-line overflow-hidden rounded-2xl border border-ig-line bg-ig-surface">
            {offer.faq.map((item) => (
              <details key={item.q} className="group px-4 py-4">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[15px] font-medium text-ig-text">
                  {item.q}
                  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0 text-ig-muted transition-transform group-open:rotate-180" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden>
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </summary>
                <p className="mt-2 text-[14px] leading-relaxed text-ig-muted">{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <div className="pt-2">
          <CtaButton href={CHECKOUT_URL}>{offer.cta}</CtaButton>
        </div>

        <p className="pb-2 text-center text-[12px] text-ig-muted">
          © {new Date().getFullYear()} {BRAND}. Todos os direitos reservados.
        </p>
      </div>

      {/* barra de compra fixa: preço e botão sempre ao alcance do polegar */}
      <div className="fixed inset-x-0 bottom-0 z-20 border-t border-ig-line bg-black/95 backdrop-blur">
        <div className="mx-auto flex max-w-md items-center gap-3 px-4 pt-3 pb-[max(1rem,env(safe-area-inset-bottom))]">
          <p className="shrink-0 text-[22px] font-extrabold leading-none tracking-[-0.02em] text-ig-text tabular-nums">{offer.pricing.pixPrice}</p>
          <div className="min-w-0 flex-1">
            <CtaButton href={CHECKOUT_URL} compact>
              {offer.cta}
            </CtaButton>
          </div>
        </div>
      </div>
    </div>
  );
}
