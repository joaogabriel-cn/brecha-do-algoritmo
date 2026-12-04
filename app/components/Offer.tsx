import { BRAND, CHECKOUT_URL, offer } from "../content";
import { CtaButton } from "./CtaButton";
import { ImagePlaceholder } from "./ImagePlaceholder";
import { Rich } from "./Rich";

function formatBRL(v: number) {
  return v.toLocaleString("pt-BR", { style: "currency", currency: "BRL" });
}

const today = new Date().toLocaleDateString("pt-BR", {
  day: "2-digit",
  month: "long",
  year: "numeric",
});

export function Offer() {
  return (
    <div className="px-6 pb-10 pt-8">
      <Rich markup={offer.eyebrow} className="text-left text-red-500 [&_strong]:font-bold" style={{ fontSize: "26px", lineHeight: 1.2 }} />
      <p className="text-left font-bold text-white" style={{ fontSize: "26px", lineHeight: 1.2 }}>
        {offer.headline}
      </p>
      <Rich
        markup={offer.subheading}
        className="mt-3 text-center text-zinc-300 [&_strong]:font-bold [&_strong]:text-white"
        style={{ fontSize: "14px" }}
      />
      <p className="mt-1 text-center text-zinc-500" style={{ fontSize: "13px" }}>
        ⏳ {offer.deadlineLabel}, {today}.{" "}
        <span className="rounded bg-yellow-300 px-1 font-semibold text-black">[INSERIR: o preço vale só hoje mesmo?]</span>
      </p>

      <div className="mt-4">
        <ImagePlaceholder label="[INSERIR: imagem do produto (mockup do app ou e-book)]" />
      </div>

      <div className="mt-6 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
        <p className="font-semibold text-white">{offer.includes.title}</p>
        <ul className="mt-3 space-y-2">
          {offer.includes.items.map((item) => (
            <li key={item} className="flex gap-2 text-[15px] text-zinc-200">
              <span className="text-red-500">✓</span>
              {item}
            </li>
          ))}
        </ul>

        <p className="mt-5 font-semibold text-white">{offer.bonuses.title}</p>
        <ul className="mt-3 space-y-2">
          {offer.bonuses.items.map((item) => (
            <li key={item.name} className="flex gap-2 text-[15px] text-zinc-200">
              <span className="text-red-500">✓</span>
              {item.name}
              <span className="ml-auto shrink-0 text-xs text-zinc-500 line-through">{formatBRL(item.was)}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="mt-6 text-center">
        <p className="text-sm text-zinc-400">
          {offer.pricing.fromLabel} <span className="line-through">{offer.pricing.fromPrice}</span> {offer.pricing.perLabel}
        </p>
        {offer.pricing.installments ? (
          <>
            <p className="mt-1 text-sm text-zinc-300">{offer.pricing.installments}</p>
            <p className="text-4xl font-extrabold text-white">{offer.pricing.installmentPrice}</p>
            <p className="mt-1 text-sm text-zinc-400">
              {offer.pricing.pixLabel} <span className="font-semibold text-white">{offer.pricing.pixPrice}</span> {offer.pricing.pixSuffix}
            </p>
          </>
        ) : (
          <p className="mt-1 text-5xl font-extrabold text-white">
            {offer.pricing.pixPrice} <span className="text-lg font-semibold text-zinc-400">{offer.pricing.pixSuffix}</span>
          </p>
        )}
      </div>

      <div className="mt-5">
        <CtaButton href={CHECKOUT_URL}>{offer.cta}</CtaButton>
        {CHECKOUT_URL === "#" && (
          <p className="mt-2 text-center"><span className="rounded bg-yellow-300 px-1 text-xs font-semibold text-black">[INSERIR: link do checkout]</span></p>
        )}
        <p className="mt-2 text-center text-xs text-zinc-500">{offer.socialProof}</p>
      </div>

      <div className="mt-8 rounded-2xl border border-zinc-800 bg-zinc-900/60 p-5">
        <p className="text-center font-bold text-white" style={{ fontSize: "24px" }}>
          {offer.guarantee.title}
        </p>
        <Rich
          markup={offer.guarantee.markup}
          className="mt-3 leading-relaxed text-zinc-300 [&_strong]:font-bold [&_strong]:text-white"
          style={{ fontSize: "14px" }}
        />
      </div>

      <div className="mt-8">
        <div className="mb-4">
          <ImagePlaceholder label="[INSERIR: imagem sua sem rosto ou da página]" />
        </div>
        {offer.founderStory.name && (
          <p className="font-bold text-white" style={{ fontSize: "14px" }}>
            Meu nome é {offer.founderStory.name}.
          </p>
        )}
        <Rich
          markup={offer.founderStory.markup}
          className="mt-3 leading-relaxed text-zinc-300 [&_strong]:font-bold [&_strong]:text-white"
          style={{ fontSize: "14px" }}
        />
      </div>

      <div className="mt-8">
        <CtaButton href={CHECKOUT_URL}>{offer.cta}</CtaButton>
        <p className="mt-2 text-center text-xs text-zinc-500">{offer.socialProof}</p>
      </div>

      <div className="mt-10">
        <p className="text-center font-bold text-white" style={{ fontSize: "22px" }}>
          Perguntas frequentes
        </p>
        <div className="mt-3 space-y-3">
          {offer.faq.map((item) => (
            <details key={item.q} className="rounded-xl border border-zinc-800 bg-zinc-900/60 p-4">
              <summary className="cursor-pointer text-[15px] font-medium text-zinc-100">{item.q}</summary>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{item.a}</p>
            </details>
          ))}
        </div>
      </div>

      <p className="mt-10 text-center text-[11px] text-zinc-600">
        © {new Date().getFullYear()} {BRAND}. Todos os direitos reservados.
      </p>
    </div>
  );
}
