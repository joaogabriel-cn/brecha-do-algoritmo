// Conteúdo do quiz — TROQUE AQUI antes de publicar publicamente.
// Pontos de atenção antes de divulgar o link (marcados como TODO abaixo também):
//  - CHECKOUT_URL: aponta pra nenhum lugar ainda, plugue seu link de pagamento
//  - offer.bonuses: são EXEMPLO — troque pelos bônus reais que você vai entregar (ou remova o bloco)
//  - offer.pricing: R$19,90 é o ticket já definido; confirme se o order bump (R$9,90, acesso vitalício)
//    aparece na própria página de checkout (fora deste app) — aqui só ancoro o preço, não cobro o bump
//  - offer.socialProof: número de usuários é placeholder, troque por um real (ou remova a linha)
//  - offer.founderStory: mantive sem nome/identidade, coerente com a regra de nunca aparecer —
//    ajuste o texto conforme sua própria história, mas sem revelar rosto/identidade
//  - Blocos "video"/"image" nas etapas 3, 8 e 12: como você nunca aparece, use gravação de tela
//    (Insights, notificação de Pix, etc.) em vez de vídeo de rosto
//  - O MECANISMO REAL (a legenda) nunca é nomeado em lugar nenhum deste arquivo — só "a brecha do
//    algoritmo". Não adicione detalhes específicos do mecanismo ao editar este conteúdo.
//
// REGRA DE POSICIONAMENTO (corrigida 2026-09-15): o gancho abre em GANHAR DINHEIRO usando o
// Instagram — nunca em "crescer sua conta". Crescimento de conta é o "como" (o mecanismo), só
// entra a partir da revelação da brecha (~38%). Os 4 pilares da promessa, sempre juntos:
// ~2h por dia, sem investir, sem aparecer, sem gravar conteúdo.
//
// Marcação suportada no texto: **negrito**, {{red:destaque em vermelho}} e {{muted:texto apagado}}.
// Uma quebra de linha = <br>.

export const BRAND = "Brecha do Algoritmo";
export const CHECKOUT_URL = "#"; // TODO: coloque seu link de checkout aqui

export type Paragraph = {
  markup: string;
  size?: number; // px — tamanho exato da fonte, como no site de referência
  bold?: boolean;
  align?: "left" | "center";
};

export type Block =
  | { type: "text"; paragraphs: Paragraph[] }
  | { type: "callout"; variant: "yellow" | "red" | "plain"; paragraphs: Paragraph[] }
  | { type: "image" }
  | { type: "video" }
  | { type: "options"; id: AnswerId; options: string[] };

// Em qualquer markup, {{ans:<id>}} vira o eco da opção que a pessoa escolheu (ver answerEcho).
export type AnswerId = "renda" | "tempo" | "conta" | "meta" | "objetivo" | "trava";

// Frase curta por opção, na mesma ordem das opções de cada pergunta. Usada no diagnóstico.
export const answerEcho: Record<AnswerId, string[]> = {
  renda: ["nunca tentou ganhar dinheiro na internet", "já tentou, mas ainda não ganhou quase nada", "já ganha algo online, mas quer mais"],
  tempo: ["menos de 1h livre hoje (dá pra reorganizar 2h)", "cerca de 2h livres por dia", "mais de 3h livres por dia"],
  conta: ["usa o Instagram todo dia", "tem conta, mas quase não usa", "vai começar do zero"],
  meta: ["R$ 500 por mês", "R$ 1.500 por mês", "R$ 3.000 ou mais por mês"],
  objetivo: ["renda extra sem aparecer", "dinheiro com só 2h por dia", "provar que dá sem investir"],
  trava: ["não saber por onde começar", "não ter tempo de gravar conteúdo", "não querer aparecer", "medo de não dar conta por nunca ter feito nada parecido"],
};

export type Step = {
  blocks: Block[];
  cta?: string; // se ausente, a etapa avança ao clicar numa opção (último bloco "options")
};

export type CoverPhoto = { caption: string };

export const cover = {
  photos: [
    { caption: "0 REAIS INVESTIDOS" },
    { caption: "2H POR DIA" },
    { caption: "SEM GRAVAR NADA" },
  ] as CoverPhoto[],
  blocks: [
    {
      type: "text",
      paragraphs: [
        { markup: `{{red:**GANHE DINHEIRO PELO INSTAGRAM**}}`, size: 28, bold: true, align: "center" },
        { markup: `{{red:**TRABALHANDO SÓ 2H POR DIA.**}}`, size: 28, bold: true, align: "center" },
      ],
    },
    { type: "text", paragraphs: [{ markup: "**SEM GRAVAR NENHUM CONTEÚDO.**", size: 24, bold: true, align: "center" }] },
    { type: "text", paragraphs: [{ markup: "**SEM GASTAR 1 REAL EM ANÚNCIO.**", size: 24, bold: true, align: "center" }] },
    {
      type: "text",
      paragraphs: [
        {
          markup:
            "Renda extra usando só o celular, sem aparecer, gravar vídeo ou investir nada. **Mesmo que você nunca tenha feito nada na internet.** {{muted:Só um app que você já usa, do jeito certo.}}",
          size: 16,
          bold: false,
          align: "center",
        },
      ],
    },
  ] as Block[],
  cta: "QUERO GANHAR DINHEIRO ASSIM",
};

export const flow: Step[] = [
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `{{red:**JÁ TENTOU GANHAR DINHEIRO NA INTERNET...**}}`, size: 42, bold: true, align: "center" },
        { markup: `**...ou nunca nem soube por onde começar?**`, size: 19, bold: true, align: "center" },
      ] },
      { type: "text", paragraphs: [
        { markup: `**Se você já tentou:** curso, dica de guru, vídeo atrás de vídeo... e no fim do mês sobrou quase nada.`, size: 19, bold: false, align: "left" },
        { markup: `**Se você nunca tentou:** sempre pareceu coisa de quem entende de tecnologia, tem seguidor ou dinheiro pra investir.`, size: 19, bold: false, align: "left" },
        { markup: `**Nos dois casos, te venderam a mesma ideia:** que só quem aparece, investe ou já tem público consegue.`, size: 19, bold: true, align: "left" },
        { markup: `{{red:**A verdade?**}} Ninguém te contou que dá pra fazer isso em 2 horas por dia, sem gravar nada.`, size: 19, bold: true, align: "left" },
      ] },
      { type: "image" },
      { type: "text", paragraphs: [
        { markup: `**Daqui a alguns meses, o que vai doer mais:** continuar no mesmo lugar ou ter começado pela coisa certa?`, size: 19, bold: true, align: "left" },
      ] },
    ],
    cta: "EU QUERO TENTAR A COISA CERTA",
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**Hoje, quanto você ganha por mês com a internet?**`, size: 24, bold: true, align: "left" },
        { markup: `Responda com sinceridade. Ninguém vê isso além de você.`, size: 17, bold: false, align: "left" },
      ] },
      { type: "options", id: "renda", options: [
        `Nunca tentei. Seria a minha primeira vez. 🌱`,
        `Já tentei, mas não ganhei nada (ou quase nada). 😮‍💨`,
        `Já ganho algo, mas quero ganhar mais com menos esforço. 📈`,
      ] },
    ],
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**Acha que precisa entender de internet ou gravar conteúdo...**`, size: 26, bold: true, align: "left" },
        { markup: `{{red:**Mas o jogo é bem mais simples do que fazem parecer.**}}`, size: 26, bold: true, align: "left" },
      ] },
      { type: "text", paragraphs: [
        { markup: `**Poucas pessoas sabem: dá pra ganhar dinheiro pelo Instagram sem nunca ligar a câmera, sem aparecer e sem gastar 1 real com anúncio.**`, size: 19, bold: true, align: "left" },
      ] },
      { type: "image" },
      { type: "text", paragraphs: [
        { markup: `**Você acha mesmo que quem já faz isso tem algum talento que você não tem?**`, size: 19, bold: true, align: "left" },
        { markup: `**{{red:→ Não é talento.\n→ Não é sorte.\n→ É uma brecha que poucos usam.}}**`, size: 19, bold: true, align: "left" },
        { markup: `**E funciona. Funciona tão bem que quem descobre isso não costuma contar pra ninguém.**`, size: 19, bold: false, align: "left" },
      ] },
    ],
    cta: "QUERO SABER QUAL É A BRECHA",
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**A SAÍDA EXISTE.**`, size: 26, bold: true, align: "left" },
        { markup: `{{red:**Mas só funciona se você parar de acreditar em 3 mentiras.**}}`, size: 24, bold: true, align: "left" },
      ] },
      { type: "text", paragraphs: [
        { markup: `**Calma.** Não estou falando de gastar mais tempo, mais dinheiro, ou de aparecer.`, size: 17, bold: true, align: "left" },
        { markup: `**Estou falando de PARAR com 3 crenças.**`, size: 24, bold: true, align: "left" },
      ] },
      { type: "callout", variant: "red", paragraphs: [
        { markup: `❌ **Que precisa gravar conteúdo toda hora** pra ganhar dinheiro pelo Instagram.`, size: 17, bold: false, align: "left" },
        { markup: `❌ **Que precisa aparecer ou ter seguidor** pra isso funcionar.`, size: 17, bold: false, align: "left" },
        { markup: `❌ **Que precisa investir em anúncio** pra ver o primeiro resultado.`, size: 17, bold: false, align: "left" },
      ] },
      { type: "text", paragraphs: [
        { markup: `**Eu também precisei descobrir isso do jeito difícil.** Em poucas semanas, **os números mudaram**. E eu não gravei um vídeo sequer pra isso acontecer.`, size: 19, bold: false, align: "left" },
        { markup: `Isso só foi possível depois que **descobri a brecha do algoritmo.**`, size: 19, bold: true, align: "left" },
      ] },
      { type: "image" },
      { type: "text", paragraphs: [
        { markup: `{{red:**A pergunta é:**}} você tá disposto(a) a parar de acreditar nessas 3 mentiras?`, size: 19, bold: false, align: "left" },
      ] },
    ],
    cta: "SIM. QUERO FAZER DIFERENTE",
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**Quanto tempo livre você tem por dia?**`, size: 24, bold: true, align: "left" },
        { markup: `O processo pede {{red:**cerca de 2h por dia**}}. Pode ser picado: manhã, almoço, noite.`, size: 17, bold: false, align: "left" },
      ] },
      { type: "options", id: "tempo", options: [
        `Menos de 1h, mas consigo reorganizar pra ter 2h. ⏱️`,
        `Umas 2h, certinho. ✅`,
        `Mais de 3h. Tenho tempo, só falta o caminho. 🚀`,
      ] },
    ],
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**ANTES DE CONTINUAR,**`, size: 30, bold: true, align: "center" },
        { markup: `**LEIA COM ATENÇÃO**`, size: 30, bold: true, align: "center" },
      ] },
      { type: "callout", variant: "yellow", paragraphs: [
        { markup: `**Isso aqui não é mágica.** São 2 horas do seu dia, aplicadas do jeito certo — não pra quem só quer salvar o post pra "ver depois".`, size: 16, bold: true, align: "left" },
        { markup: `**É pra quem tá dispost@ a testar algo novo**
mesmo sem ter certeza absoluta antes.`, size: 16, bold: false, align: "left" },
        { markup: `Se você já cansou de tentar sozinho, ou nunca começou por não saber como...`, size: 16, bold: false, align: "left" },
        { markup: `**talvez isso seja pra você.**`, size: 16, bold: true, align: "left" },
        { markup: `Se você só quer continuar reclamando que "não tem jeito fácil"...`, size: 16, bold: false, align: "left" },
        { markup: `**NÃO PERCA SEU TEMPO. FECHE ESSA PÁGINA AGORA E NÃO VOLTE MAIS!**`, size: 16, bold: true, align: "left" },
      ] },
    ],
    cta: "EU QUERO CONTINUAR",
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `{{red:**A Brecha do Algoritmo não é mais um curso**}}`, size: 24, bold: true, align: "left" },
        { markup: `**te ensinando a gravar Reels ou aparecer melhor.**`, size: 24, bold: true, align: "left" },
      ] },
      { type: "text", paragraphs: [
        { markup: `**É UMA FALHA QUE POUCOS PERCEBERAM.**`, size: 19, bold: true, align: "left" },
      ] },
      { type: "text", paragraphs: [
        { markup: `Uma característica de como o algoritmo decide o que mostrar pra mais gente — que a maioria nunca usa a seu favor.`, size: 16, bold: true, align: "left" },
      ] },
      { type: "callout", variant: "red", paragraphs: [
        { markup: `Todo sistema automático tem brechas assim — é só uma questão de quem percebe primeiro e quem continua ignorando.`, size: 14, bold: false, align: "left" },
        { markup: `E o melhor: **o veículo disso é uma conta no Instagram que trabalha por você** — sem você precisar gravar um segundo de conteúdo.`, size: 13, bold: false, align: "left" },
      ] },
    ],
    cta: "SIM, TÁ FAZENDO SENTIDO!",
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**Como está o seu Instagram hoje?**`, size: 24, bold: true, align: "left" },
        { markup: `Não importa quantos seguidores você tem. A brecha funciona em qualquer um desses casos.`, size: 17, bold: false, align: "left" },
      ] },
      { type: "options", id: "conta", options: [
        `Uso todo dia, mas só pra ver os outros. 📱`,
        `Tenho conta, mas quase não uso. 💤`,
        `Não tenho, ou quero começar uma do zero. 🆕`,
      ] },
    ],
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**E se isso te desse só R$ 50 por dia?**`, size: 22, bold: true, align: "left" },
      ] },
      { type: "text", paragraphs: [
        { markup: `Já são **R$ 1.500 por mês** — trabalhando só 2 horas do seu dia, sem gravar nada.`, size: 17, bold: true, align: "left" },
      ] },
      { type: "text", paragraphs: [
        { markup: `E isso é o cenário conservador. Quando você entende a brecha, não precisa de meses testando às cegas.`, size: 17, bold: false, align: "left" },
      ] },
      { type: "text", paragraphs: [
        { markup: `**A conta faz o trabalho pesado. Você só aplica a brecha certa nela.**`, size: 17, bold: true, align: "left" },
      ] },
      { type: "image" },
      { type: "text", paragraphs: [
        { markup: `Isso não é sobre sorte. **É sobre finalmente fazer o que o algoritmo realmente recompensa** — em vez do que todo mundo ensina.`, size: 18, bold: false, align: "left" },
      ] },
    ],
    cta: "SIM, EU QUERO ISSO!",
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**Quanto você gostaria de ganhar por mês com isso?**`, size: 24, bold: true, align: "left" },
        { markup: `Escolha a meta que mudaria o seu mês.`, size: 17, bold: false, align: "left" },
      ] },
      { type: "options", id: "meta", options: [
        `R$ 500 por mês já faria muita diferença. 💵`,
        `R$ 1.500 por mês, tipo um segundo salário. 💰`,
        `R$ 3.000 ou mais. Quero mudar de vida. 🔥`,
      ] },
    ],
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `{{red:**Toda semana que passa**}}`, size: 30, bold: true, align: "left" },
        { markup: `**é uma semana a menos ganhando dinheiro com 2h por dia.**`, size: 30, bold: true, align: "left" },
      ] },
      { type: "text", paragraphs: [
        { markup: `**Enquanto isso...** tem gente comum, sem nada de especial, faturando com o Instagram sem gravar um vídeo sequer.`, size: undefined, bold: true, align: "left" },
      ] },
      { type: "text", paragraphs: [
        { markup: `{{red:**Eu sei como é essa sensação de ficar pra trás.**}}`, size: undefined, bold: true, align: "left" },
        { markup: `**A diferença não é sorte, nem talento. É saber a brecha — e usar ela.**`, size: undefined, bold: true, align: "left" },
      ] },
    ],
    cta: "SIM. ESTOU DECIDIDO(A)",
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `{{red:**Gente comum ganhando dinheiro assim.**}}`, size: 17, bold: true, align: "center" },
        { markup: `Sem aparecer. Sem gravar nada. Sem gastar com anúncio.`, size: 14, bold: false, align: "center" },
      ] },
      { type: "image" },
      { type: "text", paragraphs: [
        { markup: `**Cada vez mais gente descobrindo que dá pra ganhar dinheiro pelo Instagram em só 2h por dia.**`, size: 22, bold: true, align: "center" },
      ] },
      { type: "image" },
      { type: "image" },
    ],
    cta: "SIM. ESTOU DECIDIDO(A)",
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**Qual é o seu objetivo com isso?**`, size: 24, bold: true, align: "left" },
      ] },
      { type: "text", paragraphs: [
        { markup: `Escolha uma opção para avançar`, size: 19, bold: false, align: "left" },
      ] },
      { type: "options", id: "objetivo", options: [
        `Ganhar uma renda extra sem precisar aparecer ou gravar conteúdo 💰`,
        `Ter uma fonte de dinheiro que funciona com só 2h do meu dia 📈`,
        `Provar que dá pra ganhar dinheiro online sem precisar investir 🔓`,
      ] },
    ],
    cta: undefined,
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**O que mais te trava hoje?**`, size: 24, bold: true, align: "left" },
      ] },
      { type: "text", paragraphs: [
        { markup: `Escolha uma opção para avançar`, size: 19, bold: false, align: "left" },
      ] },
      { type: "options", id: "trava", options: [
        `Não sei nem por onde começar. 🤯`,
        `Não tenho tempo nem paciência pra ficar gravando conteúdo toda hora. 🎥⛔`,
        `Tenho vergonha ou não quero aparecer, e a maioria dos métodos exige isso. 🙈`,
        `Nunca fiz nada parecido e tenho medo de não dar conta. 😰`,
      ] },
    ],
    cta: undefined,
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `{{red:**SEU DIAGNÓSTICO ESTÁ PRONTO**}}`, size: 26, bold: true, align: "center" },
        { markup: `Com base nas suas respostas:`, size: 17, bold: false, align: "center" },
      ] },
      { type: "callout", variant: "plain", paragraphs: [
        { markup: `📍 **Hoje:** você {{ans:renda}}.`, size: 17, bold: false, align: "left" },
        { markup: `⏱️ **Tempo:** {{ans:tempo}}.`, size: 17, bold: false, align: "left" },
        { markup: `📱 **Instagram:** você {{ans:conta}}.`, size: 17, bold: false, align: "left" },
        { markup: `🎯 **Meta:** {{ans:meta}}, com foco em {{ans:objetivo}}.`, size: 17, bold: false, align: "left" },
        { markup: `🚧 **Maior trava:** {{ans:trava}}.`, size: 17, bold: false, align: "left" },
      ] },
      { type: "callout", variant: "red", paragraphs: [
        { markup: `**Resultado: seu perfil é compatível com a Brecha do Algoritmo.**`, size: 19, bold: true, align: "left" },
        { markup: `A sua maior trava (**{{ans:trava}}**) é exatamente o que a brecha elimina: passo a passo pronto, sem gravar, sem aparecer e sem investir em anúncio.`, size: 17, bold: false, align: "left" },
      ] },
    ],
    cta: "VER COMO FUNCIONA NA PRÁTICA",
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**{{red:É assim que você vai ganhar dinheiro}} aplicando a brecha do algoritmo.**`, size: 24, bold: true, align: "left" },
        { markup: `Não é sorte. É um processo que você segue, em 2h por dia, passo a passo.`, size: 15, bold: false, align: "left" },
      ] },
      { type: "callout", variant: "red", paragraphs: [
        { markup: `1. Você recebe o acesso completo assim que confirmar sua entrada.`, size: 18, bold: true, align: "left" },
        { markup: `Direto no seu celular, sem instalar nada e sem precisar de experiência.`, size: 18, bold: false, align: "left" },
      ] },
      { type: "callout", variant: "red", paragraphs: [
        { markup: `2. Entenda por que o caminho que todo mundo ensina não funciona`, size: 18, bold: true, align: "left" },
        { markup: `Você entende o motivo real — e por que ninguém te contou isso antes.`, size: 18, bold: false, align: "left" },
      ] },
      { type: "callout", variant: "red", paragraphs: [
        { markup: `3. Aplique a brecha, sem gravar nenhum conteúdo`, size: 18, bold: true, align: "left" },
        { markup: `Passo a passo direto, sem precisar aparecer ou filmar nada em nenhum momento.`, size: 18, bold: false, align: "left" },
      ] },
      { type: "callout", variant: "red", paragraphs: [
        { markup: `4. Dedique só 2h do seu dia e acompanhe o algoritmo reagir`, size: 18, bold: true, align: "left" },
        { markup: `Nas primeiras horas você já consegue ver a diferença.`, size: 18, bold: false, align: "left" },
      ] },
      { type: "callout", variant: "red", paragraphs: [
        { markup: `5. Replique o padrão nos próximos dias`, size: 18, bold: true, align: "left" },
        { markup: `Uma vez que funciona, é só repetir — sempre nas mesmas 2h.`, size: 18, bold: false, align: "left" },
      ] },
      { type: "callout", variant: "red", paragraphs: [
        { markup: `6. Acompanhe o dinheiro entrando sem precisar aparecer`, size: 18, bold: true, align: "left" },
        { markup: `Tudo isso do jeito que você já viu funcionando nos exemplos anteriores.`, size: 18, bold: false, align: "left" },
      ] },
      { type: "callout", variant: "red", paragraphs: [
        { markup: `7. Termine com uma fonte de renda que roda praticamente sozinha`, size: 18, bold: true, align: "left" },
        { markup: `Sem depender de gravar conteúdo novo toda semana.`, size: 18, bold: false, align: "left" },
      ] },
    ],
    cta: "EU QUERO ACESSAR AGORA!",
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `{{red:**Talvez você esteja pensando...**}}`, size: 26, bold: true, align: "left" },
      ] },
      { type: "callout", variant: "plain", paragraphs: [
        { markup: `**"Nunca fiz nada na internet."**\nMelhor ainda: você não carrega vício de método errado. O passo a passo começa do zero.`, size: 16, bold: false, align: "left" },
        { markup: `**"Não entendo de tecnologia."**\nSe você sabe ver stories no Instagram, já sabe o suficiente.`, size: 16, bold: false, align: "left" },
        { markup: `**"Não tenho seguidor."**\nNão precisa. Dá pra começar até com uma conta nova.`, size: 16, bold: false, align: "left" },
        { markup: `**"Não tenho tempo."**\nSão cerca de 2h por dia, e dá pra dividir entre manhã, almoço e noite.`, size: 16, bold: false, align: "left" },
        { markup: `**"Vou ter que gastar mais depois?"**\nO método não usa anúncio pago. Você paga só o acesso.`, size: 16, bold: false, align: "left" },
        { markup: `**"Já caí em promessa de internet antes."**\nPor isso você tem 7 dias de garantia. Não gostou, devolvemos 100% do valor.`, size: 16, bold: false, align: "left" },
      ] },
    ],
    cta: "FICOU CLARO. QUERO CONTINUAR",
  },
  {
    blocks: [
      { type: "image" },
      { type: "callout", variant: "plain", paragraphs: [
        { markup: `**Depois de aplicar a brecha,
sua rotina não será mais a mesma.**`, size: 24, bold: true, align: "left" },
        { markup: `{{red:**E o dinheiro extra também não.**}}`, size: 24, bold: true, align: "left" },
        { markup: `✅ Vai **ganhar dinheiro pelo Instagram** sem gravar um segundo de conteúdo.`, size: 18, bold: true, align: "left" },
        { markup: `✅ Vai fazer isso em **só 2h por dia**, sem abrir mão do resto da sua rotina.`, size: 18, bold: true, align: "left" },
        { markup: `✅ Vai parar de **depender de sorte** — porque agora você sabe exatamente o que fazer.`, size: 18, bold: true, align: "left" },
        { markup: `✅ Vai fazer tudo isso **do celular, sem aparecer** em nenhum momento.`, size: 18, bold: true, align: "left" },
        { markup: `✅ Vai poder **repetir o processo** sempre que quiser, sem gastar 1 real com anúncio.`, size: 18, bold: true, align: "left" },
      ] },
    ],
    cta: "EU QUERO ESSA BRECHA!",
  },
];

export const offer = {
  eyebrow: "**Você caiu no lugar certo, na hora certa.**",
  headline: "Hoje o acesso à Brecha do Algoritmo sai por um preço que nem cobre um lanche.",
  subheading: "E ela continua **funcionando enquanto o algoritmo não mudar** — é por isso que quem entra agora sai na frente.",
  deadlineLabel: "Oferta válida até hoje", // + data atual, calculada em runtime
  includes: {
    title: "Você recebe:",
    items: [
      "Acesso completo à Brecha do Algoritmo",
      "Passo a passo pra aplicar em só 2h por dia, sem gravar conteúdo",
      "Atualizações enquanto a brecha continuar funcionando", // TODO: confirme se isso é real ou só no plano vitalício (order bump)
    ],
  },
  bonuses: {
    // TODO: EXEMPLO — troque pelos bônus reais que você vai entregar, ou remova o bloco inteiro
    title: "Bônus inclusos:",
    items: [
      { name: "Checklist rápido de aplicação", was: 37 },
      { name: "Grupo de suporte com quem já aplicou", was: 47 },
    ],
  },
  pricing: {
    fromLabel: "De",
    fromPrice: "R$ 97", // TODO: ancoragem — ajuste se quiser outro valor de referência
    perLabel: "por apenas...",
    installments: "", // ticket muito baixo pra parcelar — deixei vazio de propósito
    installmentPrice: "",
    pixLabel: "",
    pixPrice: "R$ 19,90",
    pixSuffix: "hoje", // TODO: o order bump (R$9,90, acesso vitalício) entra na página de checkout, fora deste app
  },
  cta: "GARANTIR MINHA BRECHA AGORA",
  socialProof: "", // TODO: número real de pessoas, ou remova a linha até ter um
  guarantee: {
    title: "Garantia Incondicional de 7 Dias", // TODO: confirme se é essa a duração que você quer oferecer
    markup: `Acreditamos tanto no que a **${BRAND}** pode fazer pelo seu bolso, que **você tem 7 dias pra testar sem nenhum risco.**\n\n**Aplicou e viu que não é pra você?** Basta um clique que devolvemos 100% do seu investimento.\n\n**Ou funciona, ou seu dinheiro volta.**\n\nCom essa garantia, o risco é zero e a decisão tá totalmente nas suas mãos.`,
  },
  // TODO: ajuste esse texto pra sua própria voz — mantive sem nome/identidade de propósito,
  // coerente com a regra de nunca aparecer. Não é uma biografia real, é um placeholder de estrutura.
  founderStory: {
    name: "", // deliberadamente vazio — sem identidade revelada
    markup:
      "Há um tempo, eu também vivia tentando ganhar uma grana online e não saía do lugar. Gravava conteúdo, seguia toda dica que via por aí, e mesmo assim sobrava pouco no fim do mês.\n\nAté que percebi uma coisa que ninguém tinha me contado sobre como o algoritmo realmente decide o que mostrar pra mais gente. Apliquei isso, dedicando só 2h por dia, sem gravar nada, e em poucas semanas os números eram completamente diferentes.\n\nHoje **ensino outras pessoas a fazerem o mesmo** — sem precisar aparecer, sem precisar investir, sem precisar gravar conteúdo.\n\n" +
      `A **${BRAND}** nasceu dessa descoberta. Agora pode funcionar pro seu bolso também.`,
  },
  faq: [
    { q: "Nunca ganhei dinheiro na internet. Serve pra mim?", a: "Serve. O passo a passo começa do zero e não exige experiência, seguidores nem conhecimento de tecnologia. Se você usa o Instagram no celular, consegue aplicar." },
    { q: "Preciso ter seguidores ou uma conta grande?", a: "Não. Dá pra começar com a conta que você já tem ou com uma conta nova." },
    { q: "O que eu recebo ao comprar?", a: "Acesso completo à Brecha do Algoritmo, com o passo a passo pra aplicar, além dos bônus inclusos na oferta." },
    { q: "Quando recebo o acesso?", a: "Imediatamente após a confirmação do pagamento. Você recebe as instruções no e-mail cadastrado." },
    { q: "Preciso aparecer ou gravar vídeo pra aplicar isso?", a: "Não. Todo o processo é feito só com o celular, sem precisar aparecer ou gravar nenhum conteúdo." },
    { q: "Quanto tempo por dia eu preciso dedicar?", a: "Cerca de 2 horas por dia são suficientes pra aplicar o processo." },
    { q: "Preciso investir em anúncio pra funcionar?", a: "Não. A brecha funciona com alcance orgânico — você não precisa gastar com tráfego pago." },
    { q: "E se eu não gostar?", a: "Você tem 7 dias de garantia incondicional. Se não ficar satisfeito(a) por qualquer motivo, devolvemos 100% do seu investimento." },
  ],
};
