# Site pessoal do Vittor Borba: plano de implementação

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Publicar uma página única que prove, sem login e sem repositório público, que o Vittor constrói sistemas inteiros para empresas reais.

**Architecture:** Next.js 15 com App Router, uma rota só (`/`), sem back-end e sem banco. Todo texto e todo fato moram em `src/conteudo/*.ts` e os componentes só desenham: isso permite testar honestidade e links como dado, não como HTML. Os prints entram por último, trocando placeholders, para que o site esteja pronto e publicável antes do trabalho pesado de subir cinco sistemas.

**Tech Stack:** Next 15, React 19, TypeScript 5.7, Tailwind 4 (tokens em `@theme`), Vitest 5 com jsdom e Testing Library, deploy na Vercel. Mesmo conjunto do `C:\Users\vitto\projetos\barbearia-do-para-site`, que é o irmão mais próximo deste projeto e deve ser consultado como referência de estilo de código.

**Spec:** `docs/superpowers/specs/2026-12-23-portfolio-vittor-design.md`

## Global Constraints

- Idioma: português do Brasil. **Nenhum travessão** (`—` ou `–`) em texto visível nem em comentário.
- Paleta fechada: fundo `#ECEAE5`, tinta `#0A0A0A`. Sem cor de destaque.
- Só o SGF pode ser descrito como rodando na empresa. Barbearia do Pará e Ultra Imagens são "entregue, aguardando implantação". Pedidos de Compra é projeto do próprio Vittor, sem cliente, e o site diz isso com todas as letras.
- Números da faixa preta: 5 sistemas completos, 3 empresas atendidas, 60 mil linhas escritas, 0 projetos de curso. Os dois primeiros são calculados a partir de `projetos.ts`, nunca escritos à mão.
- Nenhum link pode levar a repositório privado, tela de login ou GitHub vazio.
- Nenhum print pode conter dado real de cliente: nome, telefone, CPF, placa, valor ou e-mail.
- A faculdade aparece como credencial ("enquanto curso Engenharia de Software na UCB"), nunca como origem de um projeto.
- Alvo de toque mínimo de 44 por 44 pixels em tudo que se clica.
- A página tem que funcionar em tela de 360 pixels de largura sem rolagem horizontal.
- Referência visual obrigatória, para abrir antes de desenhar: `C:\Users\vitto\OneDrive\Documentos\Ideaias\Pin on Salvamentos rápidos.jpg`.

## Review Focus

Classes de entrada que a spec implica e que nenhum teste óbvio cobriria. Cada uma ganhou teste na tarefa que é dona do código.

1. **Título display de 62 pixels em tela de 360.** A referência é feita para desktop; no celular o `SOFTWARE QUE RODA` estoura e cria rolagem horizontal. Teste na Tarefa 5.
2. **Texto que insinua uso em produção.** Qualquer palavra como "usa", "atende hoje", "em produção" colada a um projeto que não é o SGF derruba a credibilidade do site inteiro. Teste na Tarefa 3.
3. **Link que não abre.** Repositório privado, sistema com login ou PDF que ainda não existe viram 404 na frente do recrutador. Teste na Tarefa 4.
4. **Print pesado.** Cinco sistemas, até quatro prints cada, num site aberto pelo 4G a partir de link do WhatsApp. Teste de peso na Tarefa 9.
5. **Contato vazio.** O site vai ser construído com contato de mentira; publicar com `SEU_NUMERO` no lugar do WhatsApp é a falha mais provável de todas. Teste na Tarefa 4.

---

## Estrutura de arquivos

```
portfolio-vittor/
  package.json  next.config.ts  tsconfig.json  postcss.config.mjs
  vitest.config.mts  vitest.setup.ts
  public/projetos/<slug>/*.webp        prints, preto e branco
  public/curriculo.pdf                 quando o Vittor entregar
  src/app/layout.tsx                   metadados, fontes, <html lang="pt-BR">
  src/app/page.tsx                     monta as seções na ordem
  src/app/globals.css                  tokens @theme e classes de base
  src/app/__tests__/contraste.test.ts
  src/app/__tests__/largura.test.ts
  src/components/BarraTopo.tsx         faixa preta fina + nav
  src/components/Capa.tsx              o topo com a frase gigante
  src/components/FaixaNumeros.tsx
  src/components/BlocoProjeto.tsx      um projeto, com o caso que expande
  src/components/ListaProjetos.tsx
  src/components/Historia.tsx
  src/components/LinhaDoTempo.tsx
  src/components/Contato.tsx
  src/conteudo/vittor.ts               pessoa, contato, links
  src/conteudo/projetos.ts             os cinco projetos
  src/conteudo/historia.ts             arco e linha do tempo
  src/conteudo/__tests__/honestidade.test.ts
  src/conteudo/__tests__/links.test.ts
  src/lib/projeto.ts                   tipos, rótulos de situação, cálculos
  src/lib/__tests__/projeto.test.ts
```

---

### Task 1: Esqueleto que roda

**Files:**
- Create: `package.json`, `next.config.ts`, `tsconfig.json`, `postcss.config.mjs`, `vitest.config.mts`, `vitest.setup.ts`, `.gitignore`
- Create: `src/app/layout.tsx`, `src/app/page.tsx`, `src/app/globals.css`
- Test: `src/app/__tests__/pagina.test.tsx`

**Interfaces:**
- Consumes: nada.
- Produces: projeto Next que builda; `npm test`, `npm run dev` e `npm run typecheck` funcionando.

- [ ] **Step 1: Copiar a configuração do irmão.** Use `C:\Users\vitto\projetos\barbearia-do-para-site` como molde para `package.json` (mesmas versões e mesmos scripts), `vitest.config.mts`, `vitest.setup.ts`, `postcss.config.mjs` e `tsconfig.json`. Troque `name` para `portfolio-vittor`, `description` para "Site pessoal de Vittor Borba" e a porta de `dev` e `start` para 3002, porque 3000 e 3001 já são dos outros dois projetos. Adicione `.gitignore` com `node_modules`, `.next`, `out`, `.vercel`, `*.tsbuildinfo`.

- [ ] **Step 2: Escrever o teste que falha**

```tsx
// src/app/__tests__/pagina.test.tsx
it('a home mostra o nome do Vittor', () => {
  render(<Page />);
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(/software que roda/i);
});
```

- [ ] **Step 3: Rodar e ver falhar.** `npm test` → FAIL, módulo `src/app/page.tsx` não existe.

- [ ] **Step 4: Criar `layout.tsx`, `page.tsx` e `globals.css`.** O `layout.tsx` define `<html lang="pt-BR">`, importa `globals.css` e exporta `metadata` com `title` "Vittor Borba, desenvolvedor" e `description` de uma linha. O `page.tsx` renderiza só o `<h1>` por enquanto. O `globals.css` tem apenas `@import 'tailwindcss';`.

- [ ] **Step 5: Verificar.** `npm test` → PASS. `npm run build` → sucesso. `npm run typecheck` → sem erro.

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat: esqueleto do site em next e tailwind"
```

---

### Task 2: O mundo visual

**Files:**
- Modify: `src/app/globals.css`
- Test: `src/app/__tests__/contraste.test.ts`

**Interfaces:**
- Produces: tokens `--color-papel`, `--color-tinta`, `--color-tinta-suave`, `--color-fio`, `--color-apagado`, usados por todos os componentes daqui em diante.

- [ ] **Step 1: Escrever o teste de contraste.** Copie a mecânica de `C:\Users\vitto\projetos\barbearia-do-para-site\src\app\__tests__\contraste.test.ts`: o teste lê os tokens do próprio `globals.css` por regex, calcula luminância pela fórmula da WCAG 2.1 e exige 4.5:1. Os fundos deste site são dois, `papel` e `tinta`. Todo token de texto (`tinta`, `tinta-suave`, `apagado`, `papel`) precisa passar sobre o fundo em que é usado.

- [ ] **Step 2: Rodar e ver falhar.** `npx vitest run contraste` → FAIL, `--color-papel nao existe no globals.css`.

- [ ] **Step 3: Definir os tokens em `@theme`.** `--color-papel: #eceae5`, `--color-tinta: #0a0a0a`. Os demais você escolhe dentro da família, respeitando o teste. Documente em comentário, como faz o site da barbearia, por que `apagado` não pode escurecer mais.

- [ ] **Step 4: Definir as classes de base no mesmo arquivo.** Precisa existir, com nomes que os componentes vão usar: `.rotulo` (caixa alta, 9 a 11 pixels, `letter-spacing` perto de `0.2em`), `.display` (peso 800, `line-height` 0.86, `letter-spacing` negativo, tamanho fluido com `clamp`), `.fio` (linha de 1 pixel na cor `fio`). A fonte display precisa ter peso 800 ou 900 de verdade; use `next/font/google` no `layout.tsx` e uma pilha de fallback real.

- [ ] **Step 5: Verificar.** `npx vitest run contraste` → PASS.

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat: tokens de cor e tipografia com teste de contraste"
```

---

### Task 3: Os cinco projetos como dado

**Files:**
- Create: `src/lib/projeto.ts`, `src/conteudo/projetos.ts`
- Test: `src/lib/__tests__/projeto.test.ts`, `src/conteudo/__tests__/honestidade.test.ts`

**Interfaces:**
- Produces:
  - `type Situacao = 'rodando' | 'entregue' | 'proprio'`
  - `const ROTULO: Record<Situacao, string>` com exatamente `rodando: 'Rodando na empresa'`, `entregue: 'Entregue, aguardando implantação'`, `proprio: 'Projeto meu, sem cliente'`
  - `type Projeto = { slug: string; ordem: number; titulo: string; empresa: string | null; setor: string; situacao: Situacao; desde: string; resumo: string; caso: string[]; tecnologias: string[]; prints: { arquivo: string; alt: string }[] }`
  - `const PROJETOS: readonly Projeto[]`
  - `function empresasAtendidas(ps: readonly Projeto[]): number`
  - `function totalSistemas(ps: readonly Projeto[]): number`

- [ ] **Step 1: Escrever os testes que falham**

```ts
// src/lib/__tests__/projeto.test.ts
it('conta empresa só quando existe cliente', () => {
  expect(empresasAtendidas(PROJETOS)).toBe(3);
});
it('conta os cinco sistemas', () => {
  expect(totalSistemas(PROJETOS)).toBe(5);
});

// src/conteudo/__tests__/honestidade.test.ts
it('só o sgf está rodando', () => {
  const rodando = PROJETOS.filter((p) => p.situacao === 'rodando').map((p) => p.slug);
  expect(rodando).toEqual(['sgf']);
});
it('projeto sem cliente não finge ter empresa', () => {
  for (const p of PROJETOS) {
    if (p.situacao === 'proprio') expect(p.empresa).toBeNull();
    else expect(p.empresa).toBeTruthy();
  }
});
it('nenhum texto insinua uso que não existe', () => {
  const PROIBIDAS = [/\bem produção\b/i, /\busa hoje\b/i, /\busam hoje\b/i, /\bja atende\b/i, /\bjá atende\b/i, /\bclientes reais usam\b/i];
  for (const p of PROJETOS.filter((x) => x.situacao !== 'rodando')) {
    for (const texto of [p.resumo, ...p.caso]) {
      for (const proibida of PROIBIDAS) expect(texto).not.toMatch(proibida);
    }
  }
});
it('nenhum travessão no conteúdo', () => {
  for (const p of PROJETOS) {
    for (const texto of [p.titulo, p.resumo, ...p.caso]) expect(texto).not.toMatch(/[—–]/);
  }
});
```

- [ ] **Step 2: Rodar e ver falhar.** `npx vitest run projeto honestidade` → FAIL, módulos não existem.

- [ ] **Step 3: Escrever `src/lib/projeto.ts`.** Só tipos, o `ROTULO` e as duas funções de contagem. `empresasAtendidas` conta projetos com `empresa` não nula.

- [ ] **Step 4: Escrever `src/conteudo/projetos.ts` com os cinco, nesta ordem.** Abra o cabeçalho com a mesma regra do site da barbearia: nada entra sem ser verdade conferida, e a fonte de cada número é o repositório citado. Os dados fixos:

| ordem | slug | empresa | setor | situação | desde | fonte |
|---|---|---|---|---|---|---|
| 1 | `sgf` | A3 Transportes | Transportadora | `rodando` | maio de 2026 | `C:\Users\vitto\OneDrive\Documentos\sgf-sistema-fretes` |
| 2 | `barbearia-do-para` | Barbearia do Pará | Barbearia, Ceilândia DF | `entregue` | novembro de 2026 | `C:\Users\vitto\projetos\barbearia-do-para` |
| 3 | `ultra-imagens` | Ultra Imagens | Clínica, Paulistana PI | `entregue` | dezembro de 2026 | `C:\Users\vitto\Documents\ultra-imagens` |
| 4 | `pedidos-compra` | `null` | Compras e logística | `proprio` | setembro de 2026 | `C:\Users\vitto\projetos\pedidos-compra` |
| 5 | `turno-da-madrugada` | `null` | Jogo, Roblox | `proprio` | dezembro de 2026 | `C:\Users\vitto\projetos\turno-da-madrugada` |

O `resumo` é um parágrafo curto, o `caso` são de dois a quatro parágrafos. Escreva os dois lendo o `README.md` e a pasta `docs/` de cada repositório listado acima, nunca de memória. As `tecnologias` saem do `package.json` real de cada um. Em `prints`, aponte para `/projetos/<slug>/01.webp` e seguintes, com `alt` descritivo; os arquivos entram na Tarefa 9.

- [ ] **Step 5: Verificar.** `npx vitest run projeto honestidade` → PASS.

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat: os cinco projetos como dado, com teste de honestidade"
```

---

### Task 4: Pessoa, contato e história

**Files:**
- Create: `src/conteudo/vittor.ts`, `src/conteudo/historia.ts`
- Test: `src/conteudo/__tests__/links.test.ts`

**Interfaces:**
- Produces:
  - `const VITTOR = { nome, papel, credencial, whatsapp, email, linkedin, github, curriculo }` com `whatsapp: string | null` e os demais campos de contato também anuláveis
  - `function linkWhatsApp(mensagem: string): string | null`
  - `const HISTORIA = { frase: string; paragrafos: string[] }`
  - `const LINHA_DO_TEMPO: { ano: string; o_que: string }[]`

- [ ] **Step 1: Escrever o teste que falha**

```ts
// src/conteudo/__tests__/links.test.ts
// linksDeTodoOSite() mora no próprio arquivo de teste: junta os campos de
// link de VITTOR com qualquer url que apareça em PROJETOS, descartando null.
it('todo link é https e não aponta para repositório privado nem login', () => {
  for (const url of linksDeTodoOSite()) {
    expect(url).toMatch(/^https:\/\//);
    expect(url).not.toMatch(/github\.com\/[^/]+\/(sgf|ultra-imagens|pedidos-compra|barbearia)/i);
    expect(url).not.toMatch(/a3transportes/i);
  }
});
it('nenhum contato de mentira sobrou', () => {
  for (const [campo, valor] of Object.entries(VITTOR)) {
    if (valor === null) continue;
    expect(String(valor), `${campo} ainda é texto de mentira`).not.toMatch(/SEU_|EXEMPLO|xxxx|00000/i);
  }
});
it('contato ausente vira null, nunca texto inventado', () => {
  expect(VITTOR.whatsapp === null || /^\d{12,13}$/.test(VITTOR.whatsapp)).toBe(true);
});
```

- [ ] **Step 2: Rodar e ver falhar.** `npx vitest run links` → FAIL.

- [ ] **Step 3: Escrever `vittor.ts`.** Todo campo de contato que o Vittor ainda não entregou nasce `null`, nunca com texto de exemplo: é `null` que faz o componente esconder o botão em vez de publicar um link quebrado. `linkWhatsApp` devolve `null` quando `whatsapp` é `null`, e no formato `https://wa.me/55<numero>?text=<mensagem codificada>` quando existe, igual ao do site da barbearia.

- [ ] **Step 4: Escrever `historia.ts`.** A frase grande e três parágrafos, a partir do que o Vittor contou: começou a programar em 2024, na faculdade; os sistemas ele foi buscar sozinho, fora dela; o primeiro pago foi o SGF, em maio de 2026; cinco sistemas em sete meses. A linha do tempo tem cinco entradas: 2024 começo na UCB, maio de 2026 SGF, setembro de 2026 Pedidos de Compra, novembro de 2026 Barbearia do Pará, dezembro de 2026 Ultra Imagens e Turno da Madrugada.

- [ ] **Step 5: Verificar.** `npx vitest run links` → PASS.

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat: conteudo pessoal, contato anulavel e historia"
```

---

### Task 5: O topo

**Files:**
- Create: `src/components/BarraTopo.tsx`, `src/components/Capa.tsx`
- Modify: `src/app/page.tsx`
- Test: `src/app/__tests__/largura.test.ts`, `src/app/__tests__/pagina.test.tsx`

**Interfaces:**
- Consumes: `VITTOR`, `linkWhatsApp` da Tarefa 4; tokens e classes da Tarefa 2.
- Produces: `<BarraTopo />` e `<Capa />`, sem props.

- [ ] **Step 1: Escrever os testes que falham**

```ts
// largura.test.ts, no espírito do contraste.test.ts: lê o globals.css
it('todo tamanho de display é fluido, nunca fixo', () => {
  const display = regraDe('.display');
  expect(display).toMatch(/clamp\(/);
  expect(display).not.toMatch(/font-size:\s*\d+px/);
});
it('nada tem largura mínima maior que a tela de 360', () => {
  expect(CSS).not.toMatch(/min-width:\s*(3[7-9]\d|[4-9]\d{2}|\d{4,})px/);
});
```

```tsx
// pagina.test.tsx, acrescentar
it('o botão de whatsapp some quando o número ainda não existe', () => {
  render(<BarraTopo />);
  const alvo = screen.queryByRole('link', { name: /whatsapp/i });
  expect(alvo === null || alvo.getAttribute('href')?.startsWith('https://wa.me/')).toBe(true);
});
```

- [ ] **Step 2: Rodar e ver falhar.** `npx vitest run largura pagina` → FAIL.

- [ ] **Step 3: Desenhar `BarraTopo` e `Capa`.** Abra a imagem de referência antes. `BarraTopo` é a faixa preta fina com "Disponível para estágio, júnior e projetos" à esquerda e os links à direita, mais a navegação abaixo com o nome VITTOR no centro. `Capa` traz o rótulo pequeno, a frase display com o trecho em serifa itálica, a credencial no canto direito e os dois botões. Todo link ausente (`null`) simplesmente não é renderizado. Alvo de toque de 44 pixels em tudo que se clica. No celular a navegação empilha; nada de menu sanduíche, são quatro links.

- [ ] **Step 4: Verificar.** `npx vitest run` → PASS. Depois `npm run dev` e abra em 360 por 740 pelo Chrome, confirmando que não existe rolagem horizontal. Conferir a largura pelo `window.innerWidth`, porque redimensionar a janela pelo tooling mente.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: barra do topo e capa"
```

---

### Task 6: Números e projetos

**Files:**
- Create: `src/components/FaixaNumeros.tsx`, `src/components/BlocoProjeto.tsx`, `src/components/ListaProjetos.tsx`
- Modify: `src/app/page.tsx`
- Test: `src/components/__tests__/projetos.test.tsx`

**Interfaces:**
- Consumes: `PROJETOS`, `ROTULO`, `empresasAtendidas`, `totalSistemas` da Tarefa 3.
- Produces: `<FaixaNumeros />`, `<ListaProjetos />`, `<BlocoProjeto projeto={p} />`.

- [ ] **Step 1: Escrever os testes que falham**

```tsx
it('a faixa mostra os números calculados, não escritos à mão', () => {
  render(<FaixaNumeros />);
  expect(screen.getByText('3')).toBeInTheDocument();
  expect(screen.getByText('5')).toBeInTheDocument();
});
it('cada projeto mostra o rótulo da sua situação', () => {
  render(<ListaProjetos />);
  expect(screen.getByText(/entregue, aguardando implantação/i)).toBeInTheDocument();
  expect(screen.getByText(/projeto meu, sem cliente/i)).toBeInTheDocument();
});
it('o caso completo começa fechado e abre sem sair da página', async () => {
  render(<BlocoProjeto projeto={PROJETOS[0]} />);
  expect(screen.queryByText(PROJETOS[0].caso[0])).not.toBeVisible();
  await userEvent.click(screen.getByRole('button', { name: /caso completo/i }));
  expect(screen.getByText(PROJETOS[0].caso[0])).toBeVisible();
});
it('nenhum bloco oferece link de código', () => {
  render(<ListaProjetos />);
  expect(screen.queryByRole('link', { name: /c[oó]digo|github|reposit[oó]rio/i })).toBeNull();
});
```

- [ ] **Step 2: Rodar e ver falhar.** `npx vitest run projetos` → FAIL.

- [ ] **Step 3: Implementar os três componentes.** `FaixaNumeros` chama as funções da Tarefa 3 e nunca escreve 3 nem 5 literalmente; "60 mil linhas" e "0 projetos de curso" podem ser literais, com comentário dizendo de onde saíram. `BlocoProjeto` alterna o lado do print conforme `ordem` ser par ou ímpar, e o caso completo usa `<details>` com `<summary>`, que abre sem JavaScript e já vem acessível. Enquanto os prints não existem, renderize um retângulo cinza do tamanho certo com o `alt` dentro: isso mantém o layout honesto e evita que a troca da Tarefa 9 mexa no desenho.

- [ ] **Step 4: Verificar.** `npx vitest run` → PASS.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: faixa de numeros e lista de projetos"
```

---

### Task 7: História e linha do tempo

**Files:**
- Create: `src/components/Historia.tsx`, `src/components/LinhaDoTempo.tsx`
- Modify: `src/app/page.tsx`
- Test: `src/components/__tests__/historia.test.tsx`

**Interfaces:**
- Consumes: `HISTORIA`, `LINHA_DO_TEMPO` da Tarefa 4.

- [ ] **Step 1: Escrever o teste que falha**

```tsx
it('a linha do tempo começa em 2024 e termina em 2026', () => {
  render(<LinhaDoTempo />);
  expect(screen.getByText('2024')).toBeInTheDocument();
  expect(screen.getAllByText(/2026/).length).toBeGreaterThan(0);
});
it('a seção guarda o lugar da foto sem mostrar moldura vazia', () => {
  const { container } = render(<Historia />);
  expect(container.querySelector('[data-foto]')).toBeNull();
});
```

- [ ] **Step 2: Rodar e ver falhar.** `npx vitest run historia` → FAIL.

- [ ] **Step 3: Implementar.** Faixa preta de borda a borda, frase grande em serifa clara, os parágrafos à esquerda e a linha do tempo à direita, empilhando no celular. O lugar da foto existe no layout como decisão de grid, não como caixa desenhada: enquanto não houver foto, a coluna de texto ocupa o espaço inteiro.

- [ ] **Step 4: Verificar.** `npx vitest run` → PASS.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: secao da historia e linha do tempo"
```

---

### Task 8: Contato e fechamento da página

**Files:**
- Create: `src/components/Contato.tsx`
- Modify: `src/app/page.tsx`, `src/app/layout.tsx`
- Test: `src/components/__tests__/contato.test.tsx`

**Interfaces:**
- Consumes: `VITTOR`, `linkWhatsApp`.

- [ ] **Step 1: Escrever o teste que falha**

```tsx
it('só mostra o botão de um contato que existe', () => {
  render(<Contato />);
  for (const nome of [/whatsapp/i, /e-mail/i, /linkedin/i, /currículo/i]) {
    const botao = screen.queryByRole('link', { name: nome });
    if (botao) expect(botao.getAttribute('href')).toBeTruthy();
  }
});
it('o botão de currículo some enquanto o pdf não existe', () => {
  expect(VITTOR.curriculo === null || VITTOR.curriculo.endsWith('.pdf')).toBe(true);
});
```

- [ ] **Step 2: Rodar e ver falhar.** `npx vitest run contato` → FAIL.

- [ ] **Step 3: Implementar `Contato` e fechar o `page.tsx`** com as seções na ordem da spec. No `layout.tsx`, completar os metadados: `openGraph` com título e descrição, e `metadataBase`. A imagem de compartilhamento fica para a Tarefa 10, quando o endereço existir.

- [ ] **Step 4: Verificar.** `npm test` → PASS. `npm run build` → sucesso.

- [ ] **Step 5: Commit**

```bash
git add -A && git commit -m "feat: contato e pagina completa"
```

---

### Task 9: Os prints de verdade

**Files:**
- Create: `public/projetos/<slug>/*.webp`
- Modify: `src/conteudo/projetos.ts` (campo `prints`)
- Test: `src/conteudo/__tests__/prints.test.ts`

**Interfaces:**
- Consumes: `PROJETOS` da Tarefa 3.

- [ ] **Step 1: Escrever o teste que falha**

```ts
it('todo print declarado existe no disco', () => {
  for (const p of PROJETOS) for (const print of p.prints) {
    expect(existsSync(join('public', print.arquivo))).toBe(true);
  }
});
it('nenhum print passa de 180 KB', () => {
  for (const p of PROJETOS) for (const print of p.prints) {
    expect(statSync(join('public', print.arquivo)).size).toBeLessThan(180 * 1024);
  }
});
it('todo print tem alt descritivo', () => {
  for (const p of PROJETOS) for (const print of p.prints) {
    expect(print.alt.length).toBeGreaterThan(15);
  }
});
```

- [ ] **Step 2: Rodar e ver falhar.** `npx vitest run prints` → FAIL, arquivo não existe.

- [ ] **Step 3: Capturar, um sistema por vez.** Para cada um: subir local, popular com dado inventado, abrir pelo Chrome e capturar de dois a quatro telas que contem a história do sistema.
  - [ ] `sgf` (`C:\Users\vitto\OneDrive\Documentos\sgf-sistema-fretes\sgf`, Postgres, Redis, Docker Compose): a fila de notas, o lançamento de frete pela foto da nota, um dashboard.
  - [ ] `barbearia-do-para` (porta 3000): agendamento em três passos no celular, o painel do dia, o fechamento de caixa.
  - [ ] `ultra-imagens`: a guia do balcão, a tela do contrato com o saldo caindo, o caixa.
  - [ ] `pedidos-compra` (monorepo, `apps/api` e `apps/web`): o ciclo do pedido e uma tela de backorder.
  - [ ] `turno-da-madrugada`: exige o Roblox Studio. Se a captura não sair em tempo razoável, este projeto entra com uma imagem só, ou com nenhuma, e o bloco vive do texto. Não trave o plano aqui.

- [ ] **Step 4: Revisar cada print, um por um, contra a regra de dado real.** Nome, telefone, CPF, placa, valor, e-mail e endereço precisam ser inventados. Na dúvida sobre um campo, troque o dado e capture de novo. Este passo é manual e não tem teste que o substitua.

- [ ] **Step 5: Converter.** Preto e branco, largura máxima de 1600 pixels, salvar em `.webp` abaixo de 180 KB.

- [ ] **Step 6: Verificar.** `npx vitest run prints` → PASS. Abrir a página e conferir que nenhum print ficou ilegível depois do preto e branco.

- [ ] **Step 7: Commit**

```bash
git add -A && git commit -m "feat: prints reais dos cinco sistemas"
```

---

### Task 10: No ar

**Files:**
- Create: `README.md`
- Modify: `src/conteudo/vittor.ts` (contatos de verdade), `src/app/layout.tsx` (`metadataBase`)

- [ ] **Step 1: Preencher os contatos** com o que o Vittor entregar: WhatsApp, e-mail, LinkedIn, GitHub e o `curriculo.pdf` em `public/`. O que não vier continua `null`.

- [ ] **Step 2: Rodar a suíte inteira.** `npm test` → PASS, incluindo o teste de contato de mentira da Tarefa 4, que é o que impede publicar com `SEU_NUMERO` na tela.

- [ ] **Step 3: Publicar na Vercel.** Projeto novo, framework Next detectado sozinho, sem variável de ambiente. Anotar o endereço final.

- [ ] **Step 4: Conferir no ar, pelo celular de verdade.** Abrir o endereço no telefone, mandar o link para si mesmo no WhatsApp e ver se o cartão de compartilhamento aparece certo. Clicar em todos os botões e confirmar que nenhum dá 404.

- [ ] **Step 5: Escrever o `README.md`** com o que o site é, como rodar na porta 3002, onde mora o conteúdo e a regra de que nada entra sem ser verdade conferida.

- [ ] **Step 6: Commit**

```bash
git add -A && git commit -m "feat: contatos reais e site no ar"
```

---

## Depois, com o Vittor

Fora do plano, porque dependem dele e não de quem constrói:

- A foto limpa, quando existir, entra na Tarefa 7 como uma coluna nova no grid.
- O domínio próprio, se ele decidir pagar, troca só o `metadataBase` e o apontamento na Vercel.
- O que fazer com o `borba99.github.io`: manter, redirecionar ou tirar do ar.
