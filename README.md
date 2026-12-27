# Portfólio do Vittor Borba

Site pessoal de uma página só, feito para mostrar cinco sistemas de verdade que o Vittor
construiu fora da faculdade: quem resolveu o quê, para quem, em que pé cada sistema está
hoje, e como falar com ele. Next.js 15 (App Router), React 19, Tailwind 4, uma rota única
em `src/app/page.tsx`.

## Como rodar

```bash
npm install
npm run dev
```

O servidor de desenvolvimento sobe em `http://localhost:3002` (a porta está fixada em
`package.json`, não é a 3000 padrão do Next). Para conferir o build de produção:

```bash
npm run build
npm run start
```

`npm run start` também sobe na porta 3002. Para rodar a suíte de testes e a checagem de
tipos:

```bash
npm test
npm run typecheck
```

## Onde mora o conteúdo

Nenhum texto do site fica escrito dentro de componente. Tudo vem de `src/conteudo/`:

- `src/conteudo/vittor.ts`: quem é o Vittor e os cinco campos de contato (WhatsApp,
  e-mail, LinkedIn, GitHub, currículo).
- `src/conteudo/projetos.ts`: os cinco sistemas, um por um, com resumo, caso completo,
  tecnologias e os prints de cada um.
- `src/conteudo/historia.ts`: a frase de abertura da seção História e a linha do tempo.

Os componentes em `src/components/` só leem esses arquivos e decidem layout; nenhum
escreve fato novo. As imagens dos sistemas ficam em `public/projetos/<slug>/`.

## A regra: nada entra sem ser verdade conferida

Esta é a regra que organiza o repositório inteiro, e por isso tem teste em cima dela:

- **Contato não vira texto solto.** Cada um dos cinco campos de `VITTOR` em `vittor.ts`
  é `{ valor: string; conferidoEm: string } | null`, nunca uma `string` nua. Um campo sem
  dado fica `null`, e o componente correspondente esconde o link em vez de publicar um
  botão morto na frente de um recrutador. `conferidoEm` é a data em que uma pessoa
  conferiu aquele valor com o Vittor, nunca a data do commit. O teste em
  `src/conteudo/__tests__/links.test.ts` rejeita qualquer campo não nulo sem esse
  carimbo, com carimbo de formato inválido, ou com carimbo no futuro. Preencher um
  contato é: confirmar o dado com o Vittor, escrever `valor` e `conferidoEm` juntos, na
  mesma edição.
- **Projeto não finge estar no ar.** `src/conteudo/projetos.ts` só pode marcar um
  sistema como `rodando` quando ele está mesmo em produção numa empresa; hoje só o SGF
  está nessa situação, e `src/conteudo/__tests__/honestidade.test.ts` cobra isso.
  Nenhum texto fala no tempo presente de um sistema que ainda não foi implantado.
- **Número não é escrito à mão.** A faixa de números deriva da própria lista de
  projetos (`src/lib/projeto.ts` e `src/components/FaixaNumeros.tsx`); o dia em que
  entrar um sexto sistema, os números acompanham sozinhos.

Antes de adicionar ou alterar qualquer fato (um contato, um projeto, uma data), confira
a fonte com o próprio Vittor. Se a suíte barrar a mudança, o teste está fazendo o que
promete: não deixar publicar algo que ninguém verificou.

## `metadataBase`

`src/app/layout.tsx` não define `metadataBase` de propósito: esse endereço só existe no
dia em que o site for publicado de verdade, e o deploy não é parte deste trabalho (ver
"O que falta" abaixo). Nenhum domínio inventado foi colocado no lugar. Quando o endereço
final existir, quem publicar acrescenta uma linha no `metadata` do layout:

```ts
metadataBase: new URL('https://endereco-de-verdade.com'),
```

Até lá, a ausência de `metadataBase` não quebra nada nem produz aviso no build, porque
hoje nenhum campo de metadado usa URL relativa (não há `openGraph.images` nem
`openGraph.url` configurados).

## O que falta antes de publicar

- **Os cinco contatos** em `src/conteudo/vittor.ts` (WhatsApp, e-mail, LinkedIn, GitHub e
  currículo): todos `null` até o Vittor entregar os dados reais e alguém conferir cada
  um com ele.
- **O PDF do currículo**, hospedado fora deste repositório, para preencher o campo
  `curriculo`.
- **A foto do Vittor** para a seção História: o lugar dela já está previsto no layout
  (uma terceira coluna, ao lado do texto e da linha do tempo), só falta a imagem.
- **O endereço final do site**, para escrever em `metadataBase` (seção acima).
- **O deploy em si**, na conta Vercel do próprio Vittor: projeto novo, framework Next
  detectado sozinho, sem variável de ambiente.
