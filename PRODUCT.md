# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Seguidores de uma página de memes do Instagram com milhões de views, de perfil misto (sem faixa de idade ou renda dominante). Chegam ao quiz pelo link de uma sequência de stories no dia do pitch, quase sempre no celular. Os stories usam demanda reprimida: mostram estilo de vida e despertam interesse, mas não explicam o produto. O lead chega com desejo e curiosidade, sem saber o que é.

Dois grupos dentro desse público:
- quem já tentou ganhar dinheiro online e não conseguiu;
- quem nunca tentou nada e acha que é coisa de quem entende de tecnologia, aparece ou tem dinheiro.

O trabalho do lead no quiz: entender o que é, sentir que é para ele e comprar.

## Product Purpose

Quiz de vendas para o low ticket "A Brecha do Algoritmo" (R$ 19,90, order bump de R$ 9,90 para acesso vitalício, garantia de 7 dias). Ensina a subir uma conta no Instagram sem aparecer e transformar views em dinheiro, em menos de 2h por dia, sem gravar, sem aparecer e sem investir em anúncio. Sucesso: o lead chega ao fim do quiz e clica no checkout.

## Positioning

A prova é a própria página que o lead já segue: milhões de views, ninguém sabe quem está por trás, e ela paga as contas do dono. "Uma coisa é viralizar, outra é fazer dinheiro": o produto cobre o caminho do alcance até o dinheiro.

## Operating Context

- Funil: stories (demanda reprimida) → quiz → oferta → checkout externo (ainda sem link).
- O quiz guarda as respostas e devolve um diagnóstico personalizado.
- O botão voltar do navegador volta uma etapa.
- Hospedado na Vercel (projeto `quiz-clone`), repositório GitHub `brecha-do-algoritmo`.

## Capabilities and Constraints

- Next.js (App Router) com Tailwind; todo o texto mora em `app/content.ts`.
- Mobile-first: a maioria abre no celular, vindo do Instagram.
- O mecanismo real nunca é explicado. O nome "A Brecha do Algoritmo" pode aparecer.
- O gancho sempre abre em ganhar dinheiro, nunca em "crescer a conta".
- Escala depois da compra (plataformas de clipe como a Clipei, infoproduto) aparece só como "dá pra multiplicar", sem detalhar.
- Em aberto: formato do produto (app ou e-book), prazo do preço, resposta para "a conta pode ser bloqueada?".

## Brand Commitments

- Nome: A Brecha do Algoritmo. Identidade visual própria, separada da página de memes.
- O dono nunca aparece: sem rosto, sem nome, sem identidade revelada.
- Voz: a da copy atual. Informal e direta, segunda pessoa, frases curtas, sem travessão.
- Bônus: comunidade no WhatsApp.

## Evidence on Hand

Nenhuma prova real está no projeto ainda: não há prints, números exatos de views, depoimentos nem imagem do produto. Esses pontos estão marcados em amarelo `[INSERIR]` no quiz. Não inventar números, depoimentos ou resultados.

## Product Principles

1. A página que o lead já segue é a prova principal; tudo se apoia nela.
2. Mostrar o resultado e esconder o caminho: curiosidade sem revelar o mecanismo.
3. Falar com os dois públicos: quem já tentou e quem nunca começou.
4. Cada tela tem um motivo para existir e um botão sempre visível.
5. Nenhuma promessa maior do que o produto entrega.
