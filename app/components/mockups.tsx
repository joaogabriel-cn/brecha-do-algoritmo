// Ilustrações de exemplo para visualizar o resultado final.
// shortcut: são desenhos, não provas reais; trocar pelas imagens do dono antes de rodar tráfego.
import { Avatar } from "./ig";

// Etiqueta que lembra o que trocar, sem esconder a imagem.
export function ExampleTag({ label }: { label?: string }) {
  if (!label) return null;
  const text = label.replace("[INSERIR:", "[EXEMPLO · trocar por:");
  return (
    <span className="absolute left-2 top-2 z-10 max-w-[85%] rounded bg-yellow-300/95 px-1.5 py-0.5 text-[10px] font-semibold leading-tight text-black">
      {text}
    </span>
  );
}

function Insights() {
  const bars = [28, 35, 31, 48, 44, 62, 58, 71, 66, 84, 79, 96];
  return (
    <div className="flex h-full w-full flex-col justify-end gap-3 bg-[#0b0b0b] p-4 pt-10">
      <p className="text-[11px] font-medium text-ig-muted">Últimos 30 dias</p>
      <div className="flex items-end justify-between">
        <div>
          <p className="text-[30px] font-extrabold leading-none tracking-[-0.02em] text-ig-text tabular-nums">3,4 mi</p>
          <p className="mt-1 text-[12px] text-ig-muted">Contas alcançadas</p>
        </div>
        <span className="rounded-full bg-[#1f8f4e]/20 px-2 py-0.5 text-[12px] font-semibold text-[#3ddc84]">+212%</span>
      </div>
      <div className="flex h-20 items-end gap-1.5">
        {bars.map((h, i) => (
          <span key={i} className="bar-grow flex-1 rounded-t-sm bg-gradient-to-t from-[#4f5bd5] to-[#d62976]" style={{ height: `${h}%`, animationDelay: `${i * 40}ms` }} />
        ))}
      </div>
    </div>
  );
}

function Product() {
  return (
    <div className="flex h-full w-full items-center justify-center gap-5 bg-[radial-gradient(circle_at_30%_20%,#962fbf55,transparent_60%),radial-gradient(circle_at_80%_90%,#fa7e1e44,transparent_55%)] bg-[#0b0b0b] p-4">
      <div className="relative h-[86%] aspect-[9/19] rounded-[22px] border-[3px] border-[#2a2a2a] bg-black p-1.5 shadow-[0_18px_40px_rgba(0,0,0,0.6)]">
        <div className="flex h-full flex-col items-center justify-center gap-2 rounded-[16px] bg-gradient-to-b from-[#1b1b1b] to-black px-2 text-center">
          <Avatar size={34} />
          <p className="text-[11px] font-extrabold leading-tight text-ig-text">A Brecha do Algoritmo</p>
          <span className="h-1 w-10 rounded-full bg-ig-blue" />
          <span className="h-1 w-14 rounded-full bg-white/15" />
          <span className="h-1 w-12 rounded-full bg-white/15" />
        </div>
      </div>
      <div className="flex h-[70%] aspect-[3/4] -rotate-3 flex-col justify-between rounded-md bg-gradient-to-br from-[#d62976] via-[#962fbf] to-[#4f5bd5] p-3 shadow-[0_18px_40px_rgba(0,0,0,0.6)]">
        <p className="text-[13px] font-extrabold leading-tight text-white">A Brecha do Algoritmo</p>
        <p className="text-[9px] font-semibold uppercase tracking-wider text-white/80">e-book</p>
      </div>
    </div>
  );
}

function Backstage() {
  const views = ["2,1 mi", "870 mil", "1,4 mi", "3,2 mi", "640 mil", "1,1 mi"];
  const tints = ["#feda75", "#fa7e1e", "#d62976", "#962fbf", "#4f5bd5", "#3ddc84"];
  return (
    <div className="grid h-full w-full grid-cols-3 gap-[2px] bg-black">
      {views.map((v, i) => (
        <div key={v} className="relative flex items-center justify-center" style={{ background: `linear-gradient(160deg, ${tints[i]}33, #121212 70%)` }}>
          <span className="h-1/2 w-2/3 rounded bg-white/[0.06]" />
          <span className="absolute bottom-1 left-1.5 flex items-center gap-1 text-[11px] font-semibold text-white">
            <svg viewBox="0 0 24 24" className="h-3 w-3" fill="currentColor" aria-hidden><path d="M8 5v14l11-7z" /></svg>
            {v}
          </span>
        </div>
      ))}
    </div>
  );
}

export function Mockup({ label }: { label?: string }) {
  const l = (label ?? "").toLowerCase();
  if (l.includes("insights")) return <Insights />;
  if (l.includes("produto")) return <Product />;
  return <Backstage />;
}

// Fotos da capa: cenas de "estilo de vida" desenhadas, uma por legenda.
const coverScenes = [
  "radial-gradient(circle at 70% 25%, #feda7599, transparent 45%), linear-gradient(170deg, #fa7e1e 0%, #d62976 55%, #2b0f2e 100%)",
  "radial-gradient(circle at 25% 30%, #4f5bd599, transparent 50%), linear-gradient(170deg, #1d2b64 0%, #0f9b8e 60%, #062421 100%)",
  "radial-gradient(circle at 60% 20%, #ffffff55, transparent 40%), linear-gradient(170deg, #962fbf 0%, #4f5bd5 55%, #0d1030 100%)",
];

export function CoverScene({ i }: { i: number }) {
  return (
    <div className="absolute inset-0" style={{ background: coverScenes[i % 3] }} aria-hidden>
      {/* celular na mão, o "escritório" do produto */}
      <div className="absolute bottom-[22%] left-1/2 h-[46%] aspect-[9/18] -translate-x-1/2 rotate-[-8deg] rounded-[10px] border-2 border-black/70 bg-black/80 p-[3px] shadow-[0_10px_24px_rgba(0,0,0,0.45)]">
        <div className="flex h-full flex-col gap-[3px] rounded-[7px] bg-white/10 p-[3px]">
          <span className="h-[38%] rounded-[4px] bg-white/25" />
          <span className="h-1 w-3/4 rounded-full bg-white/40" />
          <span className="h-1 w-1/2 rounded-full bg-white/25" />
        </div>
      </div>
    </div>
  );
}
