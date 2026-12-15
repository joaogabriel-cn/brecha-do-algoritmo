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
// menos de 2h por dia, sem investir, sem aparecer, sem gravar conteúdo.
//
// Marcação suportada no texto: **negrito**, {{red:destaque em vermelho}} e {{muted:texto apagado}}.
// Uma quebra de linha = <br>.

export const BRAND = "Brecha do Algoritmo";
export const CHECKOUT_URL = "#"; // TODO: coloque seu link de checkout aqui
export const CHECKOUT_DESCONTO_URL = "#"; // TODO: link do checkout de R$ 9,99 (só pra quem ia sair da oferta)

export type Paragraph = {
  markup: string;
  size?: number; // px — tamanho exato da fonte, como no site de referência
  bold?: boolean;
  align?: "left" | "center";
};

export type Block =
  | { type: "text"; paragraphs: Paragraph[] }
  | { type: "callout"; variant: "yellow" | "red" | "green" | "plain"; paragraphs: Paragraph[] }
  | { type: "image"; label?: string }
  | { type: "gallery"; labels: string[] } // 3 prints lado a lado
  | { type: "video"; label?: string }
  | { type: "chart"; start: string; goal: string; points: string[] } // caminho até a meta, sem números inventados
  | { type: "options"; id: AnswerId; options: string[] };

// Em qualquer markup, {{ans:<id>}} vira o eco da opção que a pessoa escolheu (ver answerEcho).
export type AnswerId = "renda" | "historico" | "tempo" | "conta" | "meta" | "trava";

// Frase curta por opção, na mesma ordem das opções de cada pergunta. Usada no diagnóstico.
export const answerEcho: Record<AnswerId, string[]> = {
  renda: ["nunca tentou ganhar dinheiro na internet", "já tentou, mas ainda não ganhou quase nada", "já ganha algo online, mas quer mais"],
  historico: [], // pergunta ramificada: não aparece no diagnóstico
  tempo: ["menos de 1h livre por dia", "entre 1h e 2h livres por dia", "mais de 2h livres por dia"],
  conta: ["usa o Instagram todo dia", "quase não usa o Instagram", "quase nunca usa o Instagram"],
  meta: ["R$ 500 por mês", "R$ 1.500 por mês", "R$ 3.000 ou mais por mês"],
  trava: ["não saber por onde começar", "não ter tempo de gravar conteúdo", "não querer aparecer", "medo de não dar conta por nunca ter feito nada parecido"],
};

export type Step = {
  blocks: Block[];
  branchBy?: AnswerId; // pergunta ramificada: mostra branches[resposta] no lugar de blocks
  branches?: Block[][];
  cta?: string; // se ausente, a etapa avança ao clicar numa opção (último bloco "options")
};

export type CoverPhoto = { caption: string };

export const cover = {
  photos: [
    { caption: "SEM ROSTO" },
    { caption: "SEM ANÚNCIO" },
    { caption: "SÓ O CELULAR" },
  ] as CoverPhoto[],
  blocks: [
    {
      type: "text",
      paragraphs: [
        { markup: `{{red:**GANHE DINHEIRO PELO INSTAGRAM EM MENOS DE 2H POR DIA**}} **COM A BRECHA DO ALGORITMO**`, size: 28, bold: true, align: "center" },
      ],
    },
    {
      type: "text",
      paragraphs: [
        { markup: "Você viu nos stories. Aqui você recebe o seu diagnóstico e descobre se a brecha serve pra você. **Mesmo que você nunca tenha feito nada na internet.**", size: 17, bold: false, align: "center" },
      ],
    },
  ] as Block[],
  cta: "RECEBER MEU DIAGNÓSTICO",
  scarcity: "",
};

// Quem aperta "voltar" na capa (ia sair do quiz) cai aqui antes de sair.
export const exitIntent = {
  blocks: [
    { type: "text", paragraphs: [
      { markup: `**Espera! {{red:O seu diagnóstico leva menos de 2 minutos.}}**`, size: 26, bold: false, align: "left" },
      { markup: `Quem sai agora continua vendo as views passarem pela tela sem ganhar nada com elas.`, size: 17, bold: false, align: "left" },
      { markup: `{{todo:[INSERIR: se quiser, uma condição só pra quem ia sair]}}`, size: 17, bold: false, align: "left" },
    ] },
  ] as Block[],
  cta: "QUERO MEU DIAGNÓSTICO",
};

// Quem aperta "voltar" na oferta cai aqui: a última chance, com preço menor.
export const offerExit = {
  blocks: [
    { type: "text", paragraphs: [
      { markup: `**Espera! {{red:Antes de sair, uma condição só pra você.}}**`, size: 26, bold: false, align: "left" },
      { markup: `Em vez de R$ 19,90, você entra hoje na Brecha do Algoritmo por **R$ 9,99**. Mesmo acesso, mesma garantia de 7 dias.`, size: 17, bold: false, align: "left" },
    ] },
  ] as Block[],
  cta: "QUERO ENTRAR POR R$ 9,99",
  back: "Voltar pra oferta",
};

export const flow: Step[] = [
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**Isso é pra {{red:dois tipos de pessoa.}}**`, size: 26, bold: false, align: "left" },
      ] },
      { type: "callout", variant: "plain", paragraphs: [
        { markup: `**Quem já tentou:** curso, dica de guru, vídeo atrás de vídeo. E no fim do mês sobrou quase nada.`, size: 17, bold: false, align: "left" },
        { markup: `**Quem nunca começou:** sempre achou que era coisa de quem entende de tecnologia ou tem dinheiro pra investir.`, size: 17, bold: false, align: "left" },
      ] },
      { type: "text", paragraphs: [
        { markup: `Os dois acreditaram na mesma mentira. **E os dois podem virar esse jogo começando hoje.**`, size: 19, bold: false, align: "left" },
      ] },
    ],
    cta: "SOU UM DESSES DOIS",
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**Então me diz: quanto você ganha hoje com a internet?**`, size: 24, bold: false, align: "left" },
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
    blocks: [],
    branchBy: "renda",
    branches: [
    [
      { type: "text", paragraphs: [
        { markup: `**O que te impediu de começar até hoje?**`, size: 24, bold: false, align: "left" },
        { markup: `Escolha a que mais tem a ver com você.`, size: 17, bold: false, align: "left" },
      ] },
      { type: "options", id: "historico", options: [
        `Achava que precisava aparecer. 🙈`,
        `Não sabia por onde começar. 🤯`,
        `Achava que precisava de dinheiro pra investir. 💸`,
      ] },
    ],
    [
      { type: "text", paragraphs: [
        { markup: `**E o que você já tentou?**`, size: 24, bold: false, align: "left" },
        { markup: `Escolha o que mais se parece com o seu caso.`, size: 17, bold: false, align: "left" },
      ] },
      { type: "options", id: "historico", options: [
        `Curso ou mentoria de guru. 🎓`,
        `Postar conteúdo e esperar crescer. ⏳`,
        `Afiliado, dropshipping ou outro modelo. 📦`,
      ] },
    ],
    [
      { type: "text", paragraphs: [
        { markup: `**De onde vem o que você ganha hoje?**`, size: 24, bold: false, align: "left" },
        { markup: `Escolha o que mais se parece com o seu caso.`, size: 17, bold: false, align: "left" },
      ] },
      { type: "options", id: "historico", options: [
        `Vendo algo pelo Instagram. 🛍️`,
        `Freela ou serviço online. 💻`,
        `Outra coisa. ✨`,
      ] },
    ],
    ],
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**Você já está vendo {{red:isso funcionar.}}**`, size: 26, bold: false, align: "left" },
        { markup: `Pensa na página onde você me encontrou.`, size: 19, bold: false, align: "left" },
      ] },
      { type: "callout", variant: "plain", paragraphs: [
        { markup: `**Milhões de views** todo mês.`, size: 17, bold: false, align: "left" },
        { markup: `**Ninguém sabe quem está por trás.**`, size: 17, bold: false, align: "left" },
        { markup: `E ela não existe só pra te fazer rir. **Ela paga as minhas contas.**`, size: 17, bold: false, align: "left" },
      ] },
      { type: "image", label: "[INSERIR: print do Insights da página]" },
    ],
    cta: "COMO ISSO É POSSÍVEL?",
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**Antes de eu te revelar, quanto você usa o Instagram hoje?**`, size: 24, bold: false, align: "left" },
        { markup: `Você não vai usar o seu perfil pessoal: a página é nova e separada. **Ninguém precisa saber que é você.**`, size: 17, bold: false, align: "left" },
      ] },
      { type: "options", id: "conta", options: [
        `Uso todo dia, mas só pra ver os outros. 📱`,
        `Às vezes, mas quase não uso. 💤`,
        `Quase nunca. Mal sei usar. 🆕`,
      ] },
    ],
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**Quem já está aplicando {{red:a brecha.}}**`, size: 26, bold: false, align: "left" },
        { markup: `Gente que começou do mesmo lugar que você.`, size: 17, bold: false, align: "left" },
      ] },
      { type: "gallery", labels: ["[INSERIR: print de depoimento real 1]", "[INSERIR: print de depoimento real 2]", "[INSERIR: print de depoimento real 3]"] },
    ],
    cta: "QUERO SER O PRÓXIMO",
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**Pra isso funcionar pra você, só falta largar {{red:3 mentiras.}}**`, size: 24, bold: false, align: "left" },
      ] },
      { type: "callout", variant: "red", paragraphs: [
        { markup: `❌ **Mentira 1:** precisa gravar conteúdo toda hora.`, size: 15, bold: false, align: "left" },
      ] },
      { type: "callout", variant: "red", paragraphs: [
        { markup: `❌ **Mentira 2:** precisa aparecer ou ter seguidor.`, size: 15, bold: false, align: "left" },
      ] },
      { type: "callout", variant: "red", paragraphs: [
        { markup: `❌ **Mentira 3:** precisa investir em anúncio.`, size: 15, bold: false, align: "left" },
      ] },
      { type: "text", paragraphs: [
        { markup: `**As minhas páginas desmentem as três. {{red:Todo dia.}}**`, size: 18, bold: false, align: "left" },
      ] },
      { type: "gallery", labels: ["[INSERIR: print da página 1]", "[INSERIR: print da página 2]", "[INSERIR: print da página 3]"] },
    ],
    cta: "QUERO LARGAR ESSAS MENTIRAS",
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**Pra largar de vez, me diz: quanto tempo livre você tem por dia?**`, size: 24, bold: false, align: "left" },
        { markup: `O processo leva {{red:**menos de 2h por dia**}}. E pode ser picado: manhã, almoço, noite.`, size: 17, bold: false, align: "left" },
      ] },
      { type: "options", id: "tempo", options: [
        `Menos de 1h por dia. ⏱️`,
        `Entre 1h e 2h. ✅`,
        `Mais de 2h. Tenho tempo, só falta o caminho. 🚀`,
      ] },
    ],
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**Assista antes de {{red:continuar.}}**`, size: 26, bold: false, align: "left" },
        { markup: `Em 2 minutos você entende por que as suas respostas viram um diagnóstico só seu.`, size: 17, bold: false, align: "left" },
      ] },
      { type: "video", label: "[INSERIR: mini VSL 1 · 1 a 2 min · o que é a brecha e por que o diagnóstico é só seu · sem rosto]" },
    ],
    cta: "JÁ ASSISTI, QUERO CONTINUAR",
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**A brecha estava em cada post que você curtiu.**`, size: 26, bold: false, align: "left" },
        { markup: `{{red:**Você só não sabia pra que servia.**}}`, size: 22, bold: false, align: "left" },
      ] },
      { type: "text", paragraphs: [
        { markup: `O algoritmo do Instagram tem uma falha que quase ninguém percebe. Quem conhece, viraliza. Mas **viralizar sozinho não paga conta.**`, size: 17, bold: false, align: "left" },
        { markup: `**Ter uma página que viraliza sem mostrar o rosto é o jeito mais fácil de ganhar dinheiro pelo Instagram.**`, size: 18, bold: false, align: "left" },
        { markup: `Dá pra tentar sozinho: postar vídeo atrás de vídeo e torcer pra ter a sorte de um viralizar. **Ou cortar caminho com {{red:a Brecha do Algoritmo.}}**`, size: 17, bold: false, align: "left" },
      ] },
    ],
    cta: "QUERO DESCOBRIR COMO",
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**Cada view que passa pela sua tela {{red:é dinheiro.}}**`, size: 26, bold: false, align: "left" },
        { markup: `A maioria das contas deixa esse dinheiro escapar.`, size: 19, bold: false, align: "left" },
      ] },
      { type: "callout", variant: "plain", paragraphs: [
        { markup: `Você não vai criar mais um perfil. **Vai criar um ativo:** uma conta que trabalha enquanto você dorme e te paga de mais de uma forma.`, size: 17, bold: false, align: "left" },
      ] },
      { type: "text", paragraphs: [
        { markup: `Primeiro, ela cresce. Depois, ela paga. **E quando você pegar o jeito, dá pra multiplicar, E MUITO.**`, size: 19, bold: false, align: "left" },
      ] },
    ],
    cta: "QUERO UM ATIVO ASSIM",
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**Pra montar o seu, me diz: quanto você quer que ele te pague por mês?**`, size: 24, bold: false, align: "left" },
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
        { markup: `**O que mais te trava hoje?**`, size: 24, bold: false, align: "left" },
        { markup: `Escolha uma opção para avançar`, size: 17, bold: false, align: "left" },
      ] },
      { type: "options", id: "trava", options: [
        `Não sei nem por onde começar. 🤯`,
        `Não tenho tempo nem paciência pra ficar gravando conteúdo toda hora. 🎥⛔`,
        `Tenho vergonha ou não quero aparecer, e a maioria dos métodos exige isso. 🙈`,
        `Nunca fiz nada parecido e tenho medo de não dar conta. 😰`,
      ] },
    ],
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**Seu {{red:diagnóstico está pronto.}}**`, size: 24, bold: false, align: "center" },
      ] },
      { type: "callout", variant: "plain", paragraphs: [
        { markup: `📍 **Hoje:** você {{ans:renda}}.`, size: 17, bold: false, align: "left" },
        { markup: `⏱️ **Tempo:** {{ans:tempo}}.`, size: 17, bold: false, align: "left" },
        { markup: `📱 **Instagram:** você {{ans:conta}}.`, size: 17, bold: false, align: "left" },
        { markup: `🎯 **Meta:** {{ans:meta}}.`, size: 17, bold: false, align: "left" },
      ] },
      { type: "chart", start: "Hoje", goal: "Sua meta: {{ans:meta}}", points: ["Página criada", "Primeiros virais", "Primeiros ganhos"] },
      { type: "callout", variant: "red", paragraphs: [
        { markup: `**Resultado: o seu caso é compatível com a Brecha do Algoritmo.**`, size: 17, bold: false, align: "left" },
        { markup: `A sua maior trava (**{{ans:trava}}**) é justamente o que o passo a passo resolve.`, size: 15, bold: false, align: "left" },
      ] },
    ],
    cta: "VER COMO FUNCIONA NA PRÁTICA",
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**Você pode sair daqui {{red:de dois jeitos.}}**`, size: 26, bold: false, align: "left" },
      ] },
      { type: "callout", variant: "plain", paragraphs: [
        { markup: `**Sem a brecha:** continua vendo os outros ganharem com as views enquanto você fica de fora.`, size: 17, bold: false, align: "left" },
      ] },
      { type: "callout", variant: "green", paragraphs: [
        { markup: `**Com a brecha:** a sua página começa a trabalhar por você, e cada view vira uma chance de ganhar.`, size: 17, bold: false, align: "left" },
      ] },
    ],
    cta: "QUERO O SEGUNDO CAMINHO",
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**{{red:É assim que funciona}} depois que você entra.**`, size: 26, bold: false, align: "left" },
      ] },
      { type: "callout", variant: "green", paragraphs: [
        { markup: `**1. Você recebe o acesso ao material na hora.**`, size: 17, bold: false, align: "left" },
        { markup: `Direto no celular, sem precisar de experiência.`, size: 16, bold: false, align: "left" },
      ] },
      { type: "callout", variant: "green", paragraphs: [
        { markup: `**2. Você cria a sua página do jeito certo.**`, size: 17, bold: false, align: "left" },
        { markup: `Uma página nova, separada do seu perfil pessoal.`, size: 16, bold: false, align: "left" },
      ] },
      { type: "callout", variant: "green", paragraphs: [
        { markup: `**3. Você aplica a brecha no seu dia a dia.**`, size: 17, bold: false, align: "left" },
        { markup: `O passo a passo do que fazer em cada post.`, size: 16, bold: false, align: "left" },
      ] },
      { type: "callout", variant: "green", paragraphs: [
        { markup: `**4. A página cresce e começa a te pagar.**`, size: 17, bold: false, align: "left" },
        { markup: `E quando ela estiver rodando, você aprende a multiplicar esse resultado.`, size: 16, bold: false, align: "left" },
      ] },
    ],
    cta: "QUERO COMEÇAR",
  },
  {
    blocks: [
      { type: "text", paragraphs: [
        { markup: `**Talvez você esteja {{red:pensando...}}**`, size: 26, bold: false, align: "left" },
      ] },
      { type: "callout", variant: "plain", paragraphs: [
        { markup: `**"Já caí em promessa de internet antes."**\nPor isso você tem 7 dias de garantia. Não gostou, devolvemos 100% do valor.`, size: 16, bold: false, align: "left" },
        { markup: `**"Por que quem tá por trás não aparece?"**\nPorque o método é esse: ganhar sem mostrar o rosto. A página que você segue é a prova.`, size: 16, bold: false, align: "left" },
        { markup: `**"Nunca fiz nada na internet."**\nMelhor ainda: você não carrega vício de método errado. O passo a passo começa do zero.`, size: 16, bold: false, align: "left" },
        { markup: `**"Não entendo de tecnologia."**\nSe você sabe ver stories no Instagram, já sabe o suficiente.`, size: 16, bold: false, align: "left" },
        { markup: `**"Não tenho seguidor."**\nNão precisa. Você começa com uma página nova, do zero.`, size: 16, bold: false, align: "left" },
        { markup: `**"Não tenho tempo."**\nLeva menos de 2h por dia, e dá pra dividir entre manhã, almoço e noite.`, size: 16, bold: false, align: "left" },
        { markup: `**"Vou ter que gastar mais depois?"**\nO método não usa anúncio pago. Você paga só o acesso.`, size: 16, bold: false, align: "left" },
        { markup: `**"Por que tão barato? Deve ser fraco."**\nEsse é o preço de quem veio dos stories. O conteúdo é o mesmo, e você tem 7 dias pra conferir.`, size: 16, bold: false, align: "left" },
        { markup: `**"Em quanto tempo eu vejo o primeiro dinheiro?"**\n{{todo:[INSERIR: prazo real, sem prometer o que não acontece com todo mundo]}}`, size: 16, bold: false, align: "left" },
        { markup: `**"Posso postar meme e vídeo dos outros?"**\n{{todo:[INSERIR: sua resposta verdadeira sobre direitos de imagem e conteúdo]}}`, size: 16, bold: false, align: "left" },
        { markup: `**"E se a página for bloqueada?"**\n{{todo:[INSERIR: sua resposta verdadeira, ou apague esta objeção]}}`, size: 16, bold: false, align: "left" },
      ] },
    ],
    cta: "FICOU CLARO. QUERO CONTINUAR",
  },
];

export const offer = {
  eyebrow: "**Você chegou até aqui porque acompanha a página.**",
  headline: "Por isso, quem veio dos stories entra na Brecha do Algoritmo por um preço que nem paga um lanche.",
  subheading: "Sem aparecer, sem gravar e sem gastar com anúncio: **em menos de 2h por dia, direto do celular.**",
  deadlineLabel: "Oferta válida até hoje", // + data atual, calculada em runtime
  includes: {
    title: "Você recebe:",
    items: [
      "Acesso completo à Brecha do Algoritmo, direto no celular",
      "Passo a passo pra subir a página sem mostrar o rosto",
      "Como transformar views em dinheiro",
    ],
  },
  bonuses: {
    // TODO: EXEMPLO — troque pelos bônus reais que você vai entregar, ou remova o bloco inteiro
    title: "Bônus inclusos:",
    items: [
      { name: "Comunidade no WhatsApp com quem já está aplicando", was: 47 },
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
  cta: "QUERO MINHA BRECHA AGORA",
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
      "Comecei com uma página de memes, sem mostrar o rosto. Ela até viralizava, mas viralizar não pagava conta nenhuma.\n\nAté que entendi o problema: a página tinha alcance, mas nenhum caminho até o dinheiro. Montei esse caminho, e cada view passou a ter um destino. A página continuou chegando a milhões de pessoas, só que agora me pagando todo mês.\n\nHoje **ensino outras pessoas a fazerem o mesmo**, do zero.\n\n" +
      `A **${BRAND}** nasceu dessa descoberta. Agora pode funcionar pro seu bolso também.`,
  },
  faq: [
    { q: "Nunca ganhei dinheiro na internet. Serve pra mim?", a: "Serve. O passo a passo começa do zero e não exige experiência, seguidores nem conhecimento de tecnologia. Se você usa o Instagram no celular, consegue aplicar." },
    { q: "Preciso ter seguidores ou uma conta grande?", a: "Não. Você começa com uma página nova, separada do seu perfil pessoal." },
    { q: "O que eu recebo ao comprar?", a: "Acesso completo à Brecha do Algoritmo, com o passo a passo pra aplicar, além dos bônus inclusos na oferta." },
    { q: "Quando recebo o acesso?", a: "Imediatamente após a confirmação do pagamento. Você recebe as instruções no e-mail cadastrado." },
    { q: "Preciso aparecer ou gravar vídeo pra aplicar isso?", a: "Não. Todo o processo é feito só com o celular, sem precisar aparecer ou gravar nenhum conteúdo." },
    { q: "Quanto tempo por dia eu preciso dedicar?", a: "Menos de 2 horas por dia, e dá pra dividir ao longo do dia." },
    { q: "Preciso investir em anúncio pra funcionar?", a: "Não. A brecha funciona com alcance orgânico, sem gastar com tráfego pago." },
    { q: "E se eu não gostar?", a: "Você tem 7 dias de garantia incondicional. Se não ficar satisfeito(a) por qualquer motivo, devolvemos 100% do seu investimento." },
  ],
};
