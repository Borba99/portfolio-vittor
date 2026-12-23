# Site pessoal do Vittor Borba

Documento de design. Escrito em 23/12/2026.

## Intenção e porquê

Vittor Borba cursa Engenharia de Software na Católica (UCB) e construiu sozinho
cinco sistemas, três deles encomendados por empresas reais, a partir do
problema real daquela empresa. Ele busca estágio ou vaga júnior de back-end e
também vende sistemas para pequenos negócios.

**Situação de cada um, confirmada pelo Vittor e que o site precisa respeitar ao
pé da letra:** só o SGF está rodando na empresa. Os outros foram entregues e
aguardam a empresa colocar no ar. Nenhum texto do site pode sugerir que estão
em uso. O rótulo é "entregue, aguardando implantação", que não é desculpa: o
trabalho acabou, o atraso é do cliente.

Hoje ele tem o `borba99.github.io`, que não o representa e que ele não quer
remendar. O problema de fundo é conhecido e já custou oportunidades: os
repositórios dos melhores projetos são privados e os sistemas rodam atrás de
login com dado de cliente real, então não existe nada que um recrutador possa
abrir e ver. O currículo afirma, mas nada comprova.

O site novo existe para resolver exatamente isso: ser ele próprio a prova. Em
vez de mandar a pessoa para um GitHub vazio ou uma tela de login, o site mostra
print de tela real, conta o problema de cada empresa e o que mudou depois do
sistema.

O argumento central, em uma frase: **Vittor constrói sistema inteiro para
empresa de verdade, sozinho, antes mesmo de ter o diploma.** Nenhum projeto de
curso entra na lista.

## Para quem

Dois públicos, igualmente importantes, decisão explícita do Vittor quando
perguntado qual priorizar:

1. **Recrutador ou tech lead** avaliando um candidato a estágio ou vaga júnior.
   Chega pelo link no currículo. Quer saber em dez segundos se o candidato
   programa de verdade e o que ele já entregou.
2. **Dono de pequeno negócio** (barbearia, clínica, transportadora) avaliando
   se contrata o Vittor para fazer um sistema. Chega pela mão do próprio
   Vittor, numa conversa. Quer ver se o trabalho é bonito e sério.

O mesmo site serve os dois sem ficar morno. A estrutura resolve: o clima visual
e os casos impressionam os dois, e cada público tem o seu botão no fim
(currículo e LinkedIn de um lado, WhatsApp do outro).

## Objetivos

- Uma página só, que a pessoa rola, em português do Brasil.
- Fazer a pessoa entender em dez segundos quem é o Vittor e o que ele faz.
- Mostrar cinco projetos com prova visual, sem exigir login nem repositório
  público.
- Caber no currículo como um link curto e apresentável.
- Carregar rápido e funcionar bem no celular, porque boa parte das visitas vem
  de link mandado no WhatsApp.
- Ter um lugar reservado para a foto do Vittor, que entra depois sem refazer
  nada.

## Não objetivos

- Não é blog e não tem seção de artigos.
- Não tem tabela de preço de serviço. Decisão do Vittor: só o botão de
  WhatsApp.
- Não tem área logada, formulário que grava dado, banco de dados ou back-end.
- Não substitui nem reaproveita o `borba99.github.io`.
- Não tem versão em inglês nesta primeira entrega.
- Não é demo navegável dos sistemas. Print e texto bastam.

## Anti objetivos

Coisas que, se acontecerem, significam que o site falhou mesmo funcionando:

- Parecer template genérico de desenvolvedor. A referência visual é moda e
  editorial justamente para fugir disso.
- Parecer portfólio de aluno. A palavra "projeto acadêmico" não aparece.
- Vazar dado real de cliente num print (nome, telefone, CPF, valor, placa).
- Ser bonito no desktop e quebrado no celular.
- Mandar o visitante para um link que não abre: GitHub privado, sistema com
  login, repositório vazio.

## Restrições

- **Sem foto do Vittor por enquanto.** As duas fotos disponíveis (selfie de
  espelho em banheiro público e selfie sem camisa) não servem. O layout do topo
  foi desenhado para não depender de foto. Quando ele tirar uma foto limpa, ela
  entra na seção da história.
- **Nenhum sistema abre para visita.** Só o da transportadora está no ar, e com
  login. Todo print tem que ser gerado localmente com dado falso.
- **Repositórios privados.** Nada de botão "ver código" que leve a 404.
- **Orçamento baixo.** Hospedagem gratuita. Domínio próprio só se o Vittor
  quiser pagar.
- **Idioma:** português do Brasil. Sem travessão no texto do site.

## Decisões já tomadas

### Visual

Direção escolhida a partir de uma referência que o Vittor trouxe (uma landing
de moda, a "GAZU", arquivo em
`C:\Users\vitto\OneDrive\Documentos\Ideaias\Pin on Salvamentos rápidos.jpg`,
que quem constrói deve abrir antes de começar): editorial, preto e branco, fundo bege claro, tipografia
display enorme, legendas minúsculas em caixa alta com muito espaçamento entre
letras, linhas finas, faixas pretas de seção inteira, fotos em preto e branco.

- Fundo claro quente, perto de `#ECEAE5`. Preto quase puro, perto de `#0A0A0A`.
  Sem cor de destaque.
- Títulos em sans serif pesado, muito grande, entrelinha apertada, tracking
  negativo.
- Um toque de serifa em itálico dentro do título gigante, como contraste.
- Prints de tela sempre em preto e branco, para não brigar com a paleta.

### Estrutura da página

Na ordem, de cima para baixo:

1. **Barra preta fina** no topo: "disponível para estágio, júnior e projetos",
   e os links de GitHub e LinkedIn.
2. **Navegação**: Projetos, História, Contato, com o nome VITTOR no centro e
   WhatsApp na ponta.
3. **Topo**: a frase gigante ("Software que roda em empresa de verdade"), a
   credencial em letra pequena no canto, e dois botões (ver projetos, chamar no
   WhatsApp).
4. **Faixa preta de números**: 5 sistemas completos, 3 empresas atendidas, 60
   mil linhas escritas, 0 projetos de curso. Nenhum número pode dizer ou
   insinuar "em produção" além do SGF.
5. **Projetos**: cinco blocos alternando print à esquerda e à direita. Cada um
   com numeração, setor da empresa, situação, título, parágrafo do problema e
   da solução, etiquetas de tecnologia e link para o caso completo.
6. **História**: faixa preta, uma frase grande em serifa, três parágrafos e uma
   linha do tempo com anos e empresas. É onde a foto entra no futuro.

   O arco, dito pelo Vittor: começou a programar em 2024, na faculdade. O
   primeiro trabalho pago foi o SGF, em maio de 2026. De lá para cá, cinco
   sistemas em sete meses. A faculdade é onde ele aprendeu, e os sistemas ele
   foi buscar sozinho, fora dela. Essa distinção é o coração da seção e não
   pode se perder na escrita.
7. **Contato**: frase grande e quatro botões, WhatsApp, e-mail, LinkedIn e
   currículo em PDF.

### Os cinco projetos, na ordem

Ordem definida por força de prova, não por data:

1. **SGF, gestão de fretes** (A3 Transportes). Rodando na empresa, o único. Nota fiscal
   entra pela foto, o sistema lê o código de barras, encontra o motorista pela
   placa e avisa o grupo do WhatsApp sozinho. Node, Express, Prisma, Postgres,
   Redis, React, OCR. 184 commits, cerca de 15 mil linhas.
2. **Barbearia do Pará** (Ceilândia, DF). Entregue, aguardando implantação.
   Cliente marca em três toques sem criar conta, sinal de 50% por Pix, painel
   do dia, fechamento de caixa. Next 15, React 19, Prisma, Tailwind 4. Cerca de
   23 mil linhas e 56 arquivos de teste.
3. **Ultra Imagens** (clínica, Paulistana-PI). Entregue, aguardando
   implantação. Guias do balcão, contrato com a prefeitura com saldo que não
   deixa estourar, caixa, certidões que vencem. Next 16, Prisma 7. Cerca de 13
   mil linhas.
4. **Pedidos de Compra**. **Projeto do próprio Vittor, sem cliente**, e o site
   precisa dizer isso com todas as letras. Entra por ser a maior base de
   código das cinco e por cobrir um domínio difícil: o ciclo completo de
   pedido, ordem de compra, NF-e, atendimento, backorder, transporte e
   entrega. Monorepo com API, web e testes ponta a ponta. React, Express 5,
   Prisma, 287 arquivos TypeScript. O enquadramento honesto é "escrevi sozinho
   para provar que dou conta de um domínio complexo", não um trabalho
   encomendado.
5. **Turno da Madrugada**. Jogo de terror cooperativo para Roblox, cinco fases
   concluídas, cerca de 8 mil linhas de Lua. Fecha a lista mostrando que ele
   também programa por gosto.

### A prova visual

**Quem gera os prints: o Claude**, rodando cada projeto na máquina do Vittor.
Decisão tomada aqui, não pelo Vittor. É o maior item de esforço do projeto e
precisa virar fase própria no plano, porque envolve subir Postgres, Redis,
Prisma, Next 15 e Next 16 em versões diferentes. Para o Turno da Madrugada, que
exige o Roblox Studio, se a captura não sair fácil o projeto entra com menos
imagens em vez de travar o resto.

Cada projeto ganha de dois a quatro prints. O processo:

1. Subir o projeto localmente.
2. Popular com dados falsos plausíveis (nomes, telefones, placas e valores
   inventados).
3. Capturar as telas que melhor contam a história do sistema.
4. Converter para preto e branco e recortar.

Nenhum dado real de cliente pode aparecer. Na dúvida, o dado é trocado.

### Como se vende

Para o dono de negócio não existe seção de serviço nem preço. Existe o botão de
WhatsApp, repetido no topo e no contato. Decisão do Vittor.

## O que fica para quem constrói

Decisões técnicas que o construtor toma, desde que respeitem as restrições:

- **Tecnologia do site.** Sugestão: Next.js com export estático e Tailwind,
  porque é o que o Vittor já usa nos outros projetos e o que ele vai conseguir
  mexer sozinho depois. Site estático puro também serve. Nada de back-end.
- **Fontes.** Precisam sustentar o display enorme da referência e ter bom peso
  em 800 ou 900.
- **Cada caso completo é uma página separada ou um bloco que expande?** A
  escolha é de quem constrói, desde que o link do currículo continue sendo um
  endereço só e o celular não sofra.
- **Animação.** Permitida, se for discreta: aparecer ao rolar, no máximo. Nada
  que atrapalhe a leitura ou pese no celular.
- **Acessibilidade e responsivo** são obrigatórios, não opcionais: contraste
  real, foco visível, tipografia que não estoura em tela de 360 pixels.

### Decisões tomadas pelo Vittor depois da primeira versão deste documento

- **Nome das empresas liberado.** A3 Transportes, Barbearia do Pará e Ultra
  Imagens aparecem nomeadas, com a interface à mostra nos prints.
- **Endereço:** começa num subdomínio gratuito e o domínio próprio fica para
  depois.

### Decisões tomadas por quem escreveu este documento

Marcadas aqui para o Vittor poder discordar:

- **O caso completo não vira página separada.** Cada projeto é um bloco na home
  que expande, com o texto longo escrito a partir dos README e das pastas
  `docs/` de cada repositório, que são detalhados. Assim o link do currículo
  continua sendo um endereço só e ninguém precisa escrever conteúdo do zero.
- **Hospedagem na Vercel**, não no GitHub Pages. O slot de site de usuário do
  GitHub já está ocupado pelo `borba99.github.io`, e um caminho de projeto
  (`borba99.github.io/portfolio`) estraga o link curto do currículo.
- **A faculdade aparece como credencial, nunca como origem dos projetos.** Não
  há conflito com o anti objetivo: o problema é parecer portfólio de aluno, e a
  frase "enquanto curso Engenharia de Software" diz o contrário.
- **A linha do tempo usa as datas reais do histórico de commits:** SGF em maio
  de 2026, Pedidos de Compra em setembro, Barbearia do Pará em novembro, Ultra
  Imagens e Turno da Madrugada em dezembro. Cinco sistemas em sete meses, o que
  já é o arco da história.

## Pendências com o Vittor

Nenhuma trava a construção, todas travam a publicação. Dá para construir com
texto de mentira no lugar e preencher no fim:

- Dados de contato: número de WhatsApp, e-mail, endereços de LinkedIn e GitHub.
  Atenção ao e-mail: há registro de que a caixa do Gmail dele estava sem espaço
  e correndo risco de parar de receber. Um e-mail que devolve erro no site é
  pior que nenhum.
- Currículo em PDF, se o botão de download for mantido.
- Foto limpa, quando houver.
- O que fazer com o `borba99.github.io` depois que o novo site estiver no ar.
