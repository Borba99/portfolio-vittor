# Como os prints dos sistemas foram produzidos

Registro da captura das imagens em `public/projetos/`, preservado porque
ele e a unica prova de que nenhuma delas mostra dado real de cliente.
Gerado em 23/12/2026 e revisado em 27/12/2026.

## Commits

| Commit | O que entrou |
|---|---|
| `382e097` | prints reais da Barbearia do Pará |
| `18fb815` | prints reais da Ultra Imagens |
| `a2b29e6` | prints reais do Pedidos de Compra |
| `a258566` | prints reais do SGF |
| `c130861` | a página troca o retângulo pelo print, o teste dos prints, e o Turno sem imagem |
| `bd058ad` | correção de um comentário que ainda falava em cinco imagens |

Suíte: `npx vitest run` passa, 11 arquivos e 93 testes. `tsc --noEmit` limpo.
`next build` gera a página estática sem aviso.

---

## Sistema por sistema

### 1. Barbearia do Pará (3 imagens)

**Subiu?** Sim. Next 15 em `localhost:3000`, Postgres do próprio
`docker-compose.yml` na porta 5434.

**Como semeei.** Com a semente do próprio projeto:
`DEMO_ADMIN_PASSWORD=... DEMO_BARBER_PASSWORD=... npm run db:seed:demo`. Ela
apaga os dados de exemplo anteriores e grava doze clientes com histórico, dois
sumidos, o dia de hoje e três horários futuros. Todo nome e telefone saem de uma
lista fixa dentro de `prisma/seed-demo.ts`, inventada pelo próprio projeto
(João Mendes, Everton Lima, Daniel Rocha, Caio Ferreira, Wesley Araujo, Thiago
Nunes, Igor Bastos, Rodrigo Pires, Alan Cardoso, Breno Alves, Victor Hugo Dias,
Nildo Pereira, Fábio Teixeira, Gilmar Sousa; telefones de 61991110001 a
61991110014).

**O que eu troquei por fora da semente.** O endereço e o WhatsApp da loja ficam
na tabela `business_settings` e vêm **de verdade** na semente mínima. Antes de
capturar, gravei por cima:

- endereço: `Quadra 7, Conjunto B, Loja 12, Centro, Cidade Exemplo, DF`
- telefone e WhatsApp: `61900000000`

**Telas capturadas.**

- `01.webp` painel do dia no notebook (1440 por 900)
- `02.webp` três telas do agendamento no celular (420 por 808 cada), montadas
  lado a lado numa tela 16 por 10 sobre o papel do site. Cada painel é a captura
  inteira, sem retoque; o que fiz foi colar as três lado a lado, porque captura
  de celular sozinha não cabe na proporção do bloco.
- `03.webp` fechamento do dia

**Dado inventado que aparece nas imagens.** Nomes e valores da semente acima;
no agendamento, o cliente `Ricardo Matos`, telefone `(61) 99000-1234`, serviço
`Corte + Barba` em `25/12` às `14:30` por `R$ 50,00`. Os preços
(R$ 25,00 / 20,00 / 50,00 / 10,00) são os que a semente traz e o próprio
repositório registra como chute, não como a tabela real da barbearia.

### 2. Ultra Imagens (3 imagens)

**Subiu?** Sim. Next 16 em `localhost:3000`, Postgres em contêiner na porta
5435.

**Como semeei.** O banco local tinha agendamento de sessão anterior segurando o
catálogo por chave estrangeira, e a semente de configuração morria nisso. Apaguei
só `agendamento_itens`, `agendamentos` e `retornos`, e então rodei as duas
sementes do projeto: `npm run seed` (configuração: 25 procedimentos, 22 centros
de custo, 3 contas, 1 administrador) e `npm run seed:demo` (um contrato
fictício, 8 medições, 39 guias). O cabeçalho do `prisma/seed-demo.ts` diz, com
todas as letras, que nenhum número ali veio das planilhas da clínica.

**O que eu troquei por fora da semente.** O endereço e o telefone da clínica
estão escritos no código, no rodapé do trilho (`src/components/Trilho.tsx`), e
apareciam em toda tela. Editei o arquivo para um endereço inventado
(`Av. das Palmeiras, 250 / Centro, Vila Exemplo-PI / (89) 90000-0000`), capturei,
e devolvi o arquivo ao original com `git checkout`. O repositório da clínica está
limpo, confirmado por `git status`.

**Telas capturadas.**

- `01.webp` nova guia preenchida, com dois procedimentos e pagamento dividido
- `02.webp` o contrato inteiro com a régua de consumo
- `03.webp` painel, com os avisos de certidão

**Dado inventado que aparece nas imagens.** Paciente `Ana Ribeiro` (da lista da
semente de demonstração, que não tem CPF); procedimentos `Obstétrica` R$ 220,00
e `Transvaginal` R$ 200,00, pagos R$ 220,00 em dinheiro e R$ 200,00 no Pix;
contrato `001/2026` do `Fundo Municipal de Saúde de Vila Exemplo (demonstração)`,
CNPJ `00.000.000/0001-91`, município `Vila Exemplo-PI`.

### 3. Pedidos de Compra (3 imagens)

**Subiu?** Sim, mas **não** no banco de desenvolvimento.

**Por que não no banco de desenvolvimento.** O banco `pedidos` desta máquina tem
66 fornecedores e 2.110 materiais importados de uma exportação de ERP de verdade,
com razão social e CNPJ reais (`PETROLEO BRASILEIRO S A PETROBRAS`,
`TERUMO MEDICAL DO BRASIL LTDA` e outros). Nada disso podia encostar numa
captura.

**Como semeei.** Usei o ambiente de testes ponta a ponta do próprio projeto, que
cria e migra o banco `pedidos_e2e` do zero, limpa tudo e semeia um grupo com
usuários conhecidos. Rodei `npx playwright test --project=desktop` em
`apps/e2e`: as duas suítes do projeto montam o ciclo de compra e os relatórios,
e uma terceira (o arquivo `zz-capturas.spec.ts`, que já existia no repositório
marcado como temporário) ficou com as capturas. Editei esse arquivo para o que
eu precisava e **devolvi ao original** com `git checkout` no fim; o repositório
está limpo.

**Nomes trocados antes de capturar.** O ambiente de teste nomeia tudo com "E2E",
o que faria a imagem parecer andaime. Depois de todos os dados criados, e antes
das capturas, troquei no banco:

- grupo: `Grupo Vale Verde`
- empresa compradora: `Comercial Vale Verde Ltda` (CNPJ `11.222.333/0001-81`,
  o mesmo exemplo que o README do projeto usa)
- usuários: `Marina Duarte` (administradora) e `Paulo Andrade` (consulta)
- fornecedores: `Metalurgica Serra Azul Ltda`, `Ferragens Campo Belo Ltda`,
  `Distribuidora Monte Claro Ltda`
- transportadoras: `Transportes Rota Sul`, `Expresso Caminho Novo`

**Telas capturadas.**

- `01.webp` dashboard
- `02.webp` conferência da NF, com o confronto item a item
- `03.webp` backorders

**Dado inventado que aparece nas imagens.** NF `4821/1`, emitente
`METALURGICA SERRA AZUL LTDA`, CNPJ `99.888.777/0001-00`; materiais
`Parafuso sextavado 8 x 40 mm zincado` e `Arruela lisa 8 mm`; OCs
`OC-2026-000001` a `OC-2026-000003`; valores de R$ 100,00 a R$ 1.480,00.

### 4. SGF (3 imagens)

**Subiu?** Sim, contra um banco novo.

**Por que um banco novo.** A regra era clara: o SGF só podia rodar contra banco
semeado do zero. Criei o banco `sgf_demo` no mesmo Postgres, vazio, e apontei o
backend para ele. O banco `sgf_db` de desenvolvimento não foi lido nem escrito
em momento nenhum, e a produção da A3 nunca foi tocada. Ao terminar, devolvi o
`backend/.env` ao original (`sgf_db`), confirmado por leitura do arquivo.

**Como semeei.** Duas observações primeiro: as migrações do repositório não
aplicam num banco vazio (quebram numa chave estrangeira entre `text` e `uuid`),
então o esquema entrou por `prisma db push`; e a semente que vem no projeto
(`prisma/seed.js`) ficou para trás do esquema (ainda grava `cliente.mineradora`
como texto, campo que virou `mineradoraId`). Escrevi uma semente de
demonstração à parte, fora do repositório do SGF, no mesmo espírito da que
existe lá, com sorteio de semente fixa. Ela grava: 3 mineradoras, 3 clientes,
5 motoristas, 5 caminhões, 3 linhas de tabela comercial, 90 fretes espalhados
por seis meses e 70 despesas.

**Telas capturadas.**

- `01.webp` dashboard
- `02.webp` lista de fretes com os filtros
- `03.webp` relatórios do ano inteiro

**Dado inventado que aparece nas imagens.**

- motoristas: João Silva, Pedro Santos, Carlos Oliveira, Marcos Teixeira,
  Luís Fernando Braga (CNHs de 10000000001 a 10000000005, telefones 31900000001
  a 31900000005)
- placas: `ABC1D23`, `DEF2E34`, `GHI3F45`, `JKL4G56`, `MNO5H67`
- clientes: `Siderúrgica Vale Norte Ltda`, `Metalúrgica Campo Belo S.A.`,
  `Usina Monte Verde Ltda` (CNPJs `44.444.444/0001-44`, `55.555.555/0001-55`,
  `66.666.666/0001-66`; e-mails terminados em `-exemplo.com`)
- mineradoras: `Mineração Serra Azul`, `Mineração Rio Claro`,
  `Mineração Pedra Branca` (CNPJs `11.111.111/0001-11`, `22.222.222/0001-22`,
  `33.333.333/0001-33`)
- vendedores: Ana Paula Moreira, Roberto Lima, Carla Mendes
- cidades: Cidade Exemplo - MG, Vila Exemplo - MG, Campo Exemplo - MG
- números de nota: de 184231 a 184320
- fornecedores de despesa: Posto Caminho Novo, Auto Peças Boa Vista, Pneus Monte
  Alto, Contabilidade Horizonte, Oficina Serra Verde, Borracharia do Trevo
- usuário logado: `Usuário de demonstração`, e-mail `demo@sgf.local`

### 5. Turno da Madrugada (0 imagens)

**Subiu?** O Roblox Studio abriu e carregou `build/TurnoDaMadrugada.rbxlx`: na
primeira captura de tela inteira dá para ver a hierarquia no Explorador, o painel
do Rojo 7.8.1 e a saída do Output. Mas **nenhuma captura aproveitável saiu**.

**O que tentei, três vezes.**

1. Captura da área de trabalho inteira, com o Studio ao fundo. Pegou o Studio,
   mas com a janela do Docker Desktop por cima do visor, e pegou junto o
   navegador e o terminal do Vittor, o que não pode entrar num recorte de
   portfólio.
2. Trazer o Studio para a frente (`ShowWindow` mais `SetForegroundWindow`) e
   capturar só o retângulo da janela dele. Saiu uma imagem 1920 por 1080
   inteiramente branca.
3. Ativar pelo shell (`WScript.Shell.AppActivate`, cinco tentativas) e capturar
   de novo. O Windows recusou passar o primeiro plano e a imagem saiu branca
   outra vez.

**Por que parei.** O visor do Studio desenha por um caminho que a captura de
tela do Windows não alcança quando a janela não está realmente à frente, e levar
a janela à frente disputa o foco com o que o Vittor está usando na hora. Além
disso, as imagens que o plano pedia (o posto visto da pista, o interior da loja)
dependem de posicionar a câmera dentro do visor, o que eu não tenho como dirigir
daqui. O plano autorizava reduzir ou pular este projeto, e foi o que fiz.

**O que ficou no código.** `prints: []` no `projetos.ts`, com o motivo escrito no
próprio campo; o `BlocoProjeto` passou a aceitar projeto sem imagem (o texto
ocupa a largura inteira, sem retângulo de "falta a imagem"); e o teste de
honestidade cobra os dois lados, para "sem print" ser decisão e não esquecimento.

**Se o Vittor quiser a imagem depois**, o caminho mais curto é ele mesmo abrir o
Studio, posicionar a câmera e usar o print do Windows. Duas ou três fotos da
pista e do interior da loja, em 1600 por 1000, entram no mesmo lugar sem mexer
em mais nada: basta pôr os arquivos em `public/projetos/turno-da-madrugada/` e
declarar o `prints` no `projetos.ts` (tirando o slug de `SEM_PRINT` no
`honestidade.test.ts`).

---

## O que o Vittor precisa conferir, imagem por imagem

Esta é a seção para ele. A pergunta em cada linha é sempre a mesma: **tem aqui
algum nome, telefone, documento, placa, endereço, e-mail ou valor que eu
reconheça de cliente de verdade?**

### SGF

| Imagem | O que olhar |
|---|---|
| `sgf/01.webp` dashboard | Os quatro números do mês. Os nomes na lista "Fretes recentes": João Silva, Marcos Teixeira. As placas ABC1D23 e JKL4G56. Os clientes Metalúrgica Campo Belo S.A., Siderúrgica Vale Norte Ltda. Os números de nota 184313 a 184320. |
| `sgf/02.webp` lista de fretes | A tabela inteira, linha por linha: datas, NF, motorista, placa, cliente, material, tonelada e total. Também o seletor "A3" no canto de cima, que é o único nome de empresa de verdade na tela, e está autorizado no site. |
| `sgf/03.webp` relatórios | Receita R$ 308.031,87, despesa R$ 129.863,61, lucro R$ 178.168,26, 90 fretes, 2715.193 t. Os nomes do ranking (João, Carlos, Marcos, Pedro, Luís) e a legenda do gráfico de pizza (Metalúrgica, Usina, Siderúrgica). |

Ponto de atenção que eu levanto sozinho: **nenhum desses números é da A3**. Eles
vêm de um sorteio com semente fixa, num banco criado vazio para isto. Se algum
valor parecer familiar é coincidência, mas vale o seu olho.

### Barbearia do Pará

| Imagem | O que olhar |
|---|---|
| `barbearia-do-para/01.webp` painel do dia | "R$ 290,00", "9 cortes", "1 faltou". O aviso "Rodrigo Pires desmarcou o horário das 15:00". A agenda inteira: Joao Mendes, Everton Lima, Daniel Rocha, Caio Ferreira, Wesley Araujo, Thiago Nunes, Igor Bastos, Alan Cardoso. Valores de R$ 20,00 a R$ 50,00. |
| `barbearia-do-para/02.webp` agendamento | Os quatro serviços e preços (R$ 25,00 / 20,00 / 50,00 / 10,00): **confirme que esses são os preços de mentira do sistema, e não a sua tabela de verdade**. O nome "Ricardo Matos" e o telefone "(61) 99000-1234". |
| `barbearia-do-para/03.webp` fechamento | O total R$ 290,00, a quebra Pix / Dinheiro / Débito / Crédito, e a lista "Quem passou" com os mesmos nomes acima. A palavra "Pará" na barra lateral é o nome da barbearia, não o nome de uma pessoa. |

O endereço e o WhatsApp de verdade da loja **não** aparecem em nenhuma das três:
troquei os dois no banco antes de capturar, e as três telas escolhidas não
mostram o rodapé do site, que é onde ficam o endereço e o Instagram.

### Ultra Imagens

| Imagem | O que olhar |
|---|---|
| `ultra-imagens/01.webp` nova guia | A paciente "Ana Ribeiro" e a linha "Último: 17/12/2026 · Próstata +1". Os dois procedimentos e os valores R$ 220,00 e R$ 200,00. O rodapé do trilho: "Av. das Palmeiras, 250 / Centro, Vila Exemplo-PI / (89) 90000-0000" (inventado; o de verdade foi tirado antes da foto). |
| `ultra-imagens/02.webp` contrato | O nome do contratante: "Fundo Municipal de Saúde de Vila Exemplo (demonstração)". As quantidades mês a mês, os totais (R$ 143.450,00 contratado, R$ 92.665,00 executado) e os números de NF 300 e 301. |
| `ultra-imagens/03.webp` painel | "65% consumido", "R$ 3.811,00 no caixa do mês", e os três avisos de certidão (Receita Federal, débitos trabalhistas, FGTS) com as datas 12/12/2026, 11/01/2027 e 06/02/2027. |

A lista de 25 procedimentos do catálogo e os 22 centros de custo são a
configuração que a clínica usa de verdade (nomes de exame e de categoria, não
dado de paciente). Se achar que até isso é demais para um site público, me diga
e eu troco o catálogo por nomes genéricos e capturo de novo.

### Pedidos de Compra

| Imagem | O que olhar |
|---|---|
| `pedidos-compra/01.webp` dashboard | "Comercial Vale Verde Ltda" no topo e "Boa noite, Marina Duarte". Os cartões (4 parcialmente atendidos, R$ 1.000,00 comprado, R$ 400,00 pendente) e os dois gráficos. |
| `pedidos-compra/02.webp` conferência | A NF 4821/1, o emitente "METALURGICA SERRA AZUL LTDA" e o CNPJ 99.888.777/0001-00. A chave de acesso. Os materiais e a OC-2026-000003. |
| `pedidos-compra/03.webp` backorders | Os três fornecedores (Metalurgica Serra Azul, Distribuidora Monte Claro, Ferragens Campo Belo) e os saldos. Os códigos de material trazem números longos (CAP-73666411, REL-73652644, E2E-73636932) porque o ambiente de teste gera código a partir do relógio: são códigos de mentira, não referências de fabricante. |

Nenhum dos 66 fornecedores e 2.110 materiais de verdade que estão no banco de
desenvolvimento desta máquina aparece em qualquer uma das três. As imagens vêm
de outro banco, criado vazio.

---

## Concerns que eu quero registrar

1. **Turno da Madrugada sem imagem.** É o único bloco do site sem foto. O
   plano permitia, e eu preferi isso a montar qualquer coisa. Se o Vittor quiser
   imagem, o caminho está descrito acima e custa poucos minutos a ele.
2. **CNPJ inventado pode, por azar, existir.** Os CNPJs que aparecem são
   padrões óbvios (`11.111.111/0001-11`, `99.888.777/0001-00`,
   `00.000.000/0001-91`) ou vêm do gerador do próprio projeto, que fecha os
   dígitos verificadores. Um CNPJ com dígito válido sempre pode coincidir com
   uma empresa real. Nenhum deles foi escolhido olhando para empresa nenhuma.
3. **Nome de empresa cliente nas imagens.** Aparecem "A3" (seletor do SGF),
   "Barbearia do Pará" e "Ultra Imagens" (marca nas telas). Os três já estão
   escritos no site com autorização dos donos. Nenhuma outra empresa de verdade
   aparece.
4. **O catálogo de exames e os centros de custo da Ultra Imagens** são a
   configuração de trabalho da clínica, não dado de paciente. Levantei acima
   para ele decidir.
5. **Montagem lado a lado em `barbearia-do-para/02.webp`.** É a única imagem que
   não é uma captura única: são três capturas de celular, inteiras e sem
   retoque, coladas lado a lado sobre o fundo do site, porque captura de celular
   sozinha não cabe na proporção do bloco. Se preferir uma captura só, eu troco.
6. **O Roblox Studio pode ter ficado aberto.** Eu o abri com o arquivo do jogo,
   não alterei nem salvei nada, e pedi para fechar; ele não respondeu ao pedido
   antes de eu terminar. Vale conferir e fechar à mão. O lugar não foi
   modificado.
7. **Banco `sgf_demo` ficou criado** no contêiner `sgf_db`, ao lado do banco de
   desenvolvimento. Ele existe só para estas capturas e pode ser apagado quando
   quiserem. O `backend/.env` voltou a apontar para `sgf_db`.

## O que ficou no estado anterior

- `sgf-sistema-fretes`: `backend/.env` restaurado.
- `ultra-imagens`: `src/components/Trilho.tsx` restaurado (`git status` limpo).
- `pedidos-compra`: `apps/e2e/tests/zz-capturas.spec.ts` restaurado
  (`git status` limpo).
- Os servidores de desenvolvimento que subi para capturar foram encerrados. O
  do próprio portfólio ficou de pé em `localhost:3002`, para a conferência.

---

# Correção depois da revisão (27/12/2026)

Status desta rodada: **DONE**

## O que o revisor achou

Em `pedidos-compra/03.webp`, na terceira linha da tabela de backorders, o
material aparecia como **"Parafuso sextavado E2E 73636932"**, com o código
**"E2E-73636932"** na linha de cima. Não é dado de cliente e não é imagem
fabricada, então não quebra nenhuma das duas regras centrais da tarefa. O
problema é outro e é sério do mesmo jeito: é o nome do arnês de teste
automatizado aparecendo numa tela que o site apresenta como sistema de verdade
em uso. Quem notar passa a desconfiar das outras onze.

Eu tinha visto os códigos compridos e registrado no relatório que eles vinham do
gerador do ambiente de teste, mas não li o que a string dizia. Erro meu.

## O que descobri ao corrigir

A troca de nomes que eu já fazia antes de capturar (empresa, pessoas,
fornecedores, transportadoras) passou a alcançar também o material. Só que
mexer no cadastro de materiais **não mudou nada na tela**, e por um motivo que é
uma decisão do próprio projeto: a tela de backorder não lê o material do
cadastro, lê o retrato que o item da OC guardou quando a OC nasceu
(`purchase_order_items.product_code_snapshot` e `description_snapshot`). É o
mesmo princípio do preço congelado no atendimento, e está certo que seja assim.
A troca precisou ir nos dois lugares.

Os nomes novos, inventados: material `FER-104238 / Parafuso sextavado 6 x 25 mm
zincado` no lugar do que tinha "E2E", e `Arruela lisa 10 mm` no lugar de
`Arruela lisa 73652644`, que também era o relógio virando nome de produto.

## As outras duas imagens

A captura agora **falha sozinha** se qualquer tela mostrar "E2E": cada print lê
o texto visível da página antes de disparar, e o teste reprova no fim listando
as telas sujas. Foi esse guarda que apontou que só a de backorder tinha o
problema. Na rodada boa, as seis telas do roteiro (conferência, dashboard,
calendário, pedido, backorders, relatório de compras) passaram limpas.

Conferi também à mão, imagem por imagem, as outras duas que estão no site:
`01.webp` (dashboard) e `02.webp` (conferência) não têm "E2E" em lugar nenhum,
nem antes nem depois.

## Por que refiz as três, e não só a terceira

Porque hoje é 27/12 e a captura anterior era de 23/12. Trocando só a terceira, a
NF de `02.webp` ficaria emitida em 23/12 apontando para a OC-2026-000003, que em
`03.webp` passaria a nascer em 27/12: nota emitida antes da ordem existir. As
três saíram da mesma rodada e voltaram a bater entre si, inclusive nos números
(3 itens em backorder em 3 OCs, R$ 1.480,00 pendente, nos dois).

Fora a data e os códigos derivados do relógio, as duas imagens aprovadas são as
mesmas telas, no mesmo enquadramento e com o mesmo conteúdo.

## O que ficou igual

- mesma tela, mesmo enquadramento, mesmo recorte
- preto e branco, 1600 por 1000, webp (`sharp` confirma: 3 canais, sem EXIF)
- 01 com 62,3 KB, 02 com 83,5 KB, 03 com 75,5 KB, todas abaixo do teto de 180 KB
- o `alt` de `03.webp` continua verdadeiro e não precisou mudar: "Tela de
  backorder, com o saldo comprado e ainda não faturado de cada item, o valor e o
  prazo de cada previsão"

## Testes

`npx vitest run prints honestidade projetos`: 3 arquivos, 27 testes, tudo passa.
Suíte inteira: `npx vitest run`, 11 arquivos e 93 testes, tudo passa.

## Repositórios externos

- `pedidos-compra`: `apps/e2e/tests/zz-capturas.spec.ts` voltou ao original,
  `git status` limpo
- `ultra-imagens`: `git status` limpo
- `sgf-sistema-fretes`: `git status` limpo e o `backend/.env` apontando para
  `sgf_db`, como estava antes

## Commit

`6933978` fix: o nome do material nos prints do Pedidos de Compra não diz mais "E2E"

## O que o Vittor precisa conferir de novo

Só as três imagens do Pedidos de Compra, que mudaram. A tabela da primeira
rodada continua valendo, com duas correções na linha do `03.webp`: os materiais
agora são `Parafuso sextavado 8 × 40 mm zincado` (CAP-94461155), `Arruela lisa
10 mm` (REL-94442071) e `Parafuso sextavado 6 × 25 mm zincado` (FER-104238), e
as datas das OCs são 27/12/2026. Nenhum nome de material carrega mais a marca do
ambiente de teste.

## Ainda em aberto, não meu

- Documentar no comentário por que o componente usa `img` nativo em vez de
  `next/image`, e a sobreposição entre `prints.test.ts` e `honestidade.test.ts`:
  deferidos pelo revisor.
- Possível recaptura da Ultra Imagens, se o dono decidir que a paciente
  "Ana Ribeiro" com histórico "Próstata" incomoda. Não fiz nada sobre isso.

---

# Recaptura das duas imagens com defeito (29/12/2026)

Status desta rodada: **DONE**

## Os dois defeitos

**`barbearia-do-para/02.webp`.** A montagem das tres telas de celular estava
desalinhada: cada painel tinha uma altura, o do meio comecava sem o cabecalho e
vazava pela borda de baixo, e o da direita entrava com o titulo "2. QUE DIA E
QUE HORA" cortado ao meio, perdia a ultima coluna da regua de dias e encostava
na borda direita da imagem. So o painel da esquerda estava inteiro.

**`ultra-imagens/01.webp`.** A paciente "Ana Ribeiro" aparecia com o historico
"Ultimo: 17/12/2026 - Prostata +1" enquanto recebia Obstetrica e Transvaginal.
Nenhum dado real vazou ali, mas e um absurdo clinico na tela, e quem percebe
passa a duvidar das outras onze imagens.

## O que foi corrigido na raiz, e nao so na foto

O historico incoerente nao era acaso da captura: a carga de demonstracao da
Ultra Imagens (`prisma/seed-demo.ts`) sorteava qualquer procedimento do
catalogo para qualquer paciente, ignorando o campo `sexo`, que ja existia no
modelo `Paciente`. Agora cada paciente da carga nasce com sexo e o sorteio so
oferece o que serve: prostata e bolsa escrotal para homem; transvaginal,
obstetrica, mamaria, pelvica, morfologica, citologia e colposcopia para mulher;
o resto para os dois. Conferido no banco depois de semear: 2 prostatas, ambas
em paciente homem, e nenhuma mulher com exame de homem.

Commit no repositorio da clinica: `d2745ef` "fix: a demonstracao nao sorteia
mais exame de homem para mulher". O `src/components/Trilho.tsx` foi editado
para o endereco inventado antes da captura e devolvido ao original depois
(`git status` limpo, so o seed modificado e comitado).

## Ultra Imagens, imagem nova

Mesma tela (nova guia), mesmo enquadramento, 1600 por 1000, preto e branco.
Paciente **Luzia Barbosa**, cujo ultimo atendimento foi Transvaginal mais
Morfologica do 1o trimestre: a guia nova de Obstetrica (R$ 220,00) e
Transvaginal (R$ 200,00) le como acompanhamento de gestacao. Pagamento dividido
em R$ 220,00 dinheiro e R$ 200,00 Pix, diferenca zero. Guia 3235, data
29/12/2026. Rodape do trilho com o endereco inventado
("Av. das Palmeiras, 250 / Centro, Vila Exemplo-PI / (89) 90000-0000").

## Barbearia, imagem nova

Os tres paineis agora tem o mesmo tamanho (420 por 790 de tela de celular,
capturados em 2x e reduzidos para 460 por 865), com 55px de folga entre eles e
nas laterais e 68px em cima e embaixo, numa tela de 1600 por 1000 do papel do
site. Nenhum painel encosta na borda.

O corte de cada painel foi escolhido a partir da medicao da propria pagina, de
modo que todos caiam em espaco vazio e nenhum texto ou linha de botoes seja
fatiado:

| Painel | Estado da pagina | Altura da pagina | Recorte |
|---|---|---|---|
| 1 | so a lista de servicos | 808 | 0 a 790, termina na area vazia abaixo da lista |
| 2 | servico e dia escolhidos | 894 | 100 a 890, comeca na folga acima do titulo "1." e termina na folga abaixo da ultima linha de horarios |
| 3 | hora escolhida e ficha preenchida | 1263 | 464 a 1254, comeca na folga entre o titulo "2." e a regua de dias e termina 23px abaixo do botao de confirmar |

O selo do modo de desenvolvimento do Next (a bolinha com o "N" no canto) foi
escondido antes de capturar: ele nao existe em producao e cobria o cabecalho.

**Dado inventado que aparece na imagem.** Os quatro servicos e precos da
semente (R$ 25,00 / 20,00 / 50,00 / 10,00), o cliente `Ricardo Matos`, telefone
`(61) 99000-1234`, `Corte + Barba` em `30/12` as `14:30` por `R$ 50,00`. O
endereco e o WhatsApp da loja no banco estavam nos valores de exemplo da
semente (`Quadra 7, Conjunto B, Loja 12, Centro, Cidade Exemplo, DF` e
`61900000000`) e as tres telas nao mostram o rodape mesmo assim.

## O que o Vittor precisa conferir

| Imagem | O que olhar |
|---|---|
| `ultra-imagens/01.webp` | A paciente Luzia Barbosa e o historico "Ultimo: 25/12/2026 - Transvaginal +1". Os dois procedimentos e os valores. Nenhum nome da sua lista de pacientes de verdade. |
| `barbearia-do-para/02.webp` | Os quatro servicos e precos: confirme de novo que sao os precos de mentira do sistema. O nome Ricardo Matos e o telefone (61) 99000-1234. |

## Testes

`npx vitest run` no portfolio: 11 arquivos, 92 testes, tudo passa. Os `alt` das
duas imagens continuam verdadeiros e nao precisaram mudar: o da Ultra fala em
"dois procedimentos lancados e o pagamento dividido entre dinheiro e Pix", e o
da Barbearia em "o servico, o dia com os horarios livres e a confirmacao com
nome e telefone".

## Estado dos ambientes depois da rodada

- `ultra-imagens`: so `prisma/seed-demo.ts` mudou, e esta comitado. O banco
  local ficou com a carga de demonstracao; `npm run seed` devolve o sistema
  vazio.
- `barbearia-do-para`: nada do repositorio foi tocado. O banco local ficou com
  a carga de demonstracao (`npm run db:seed:demo`). A arvore ja tinha
  alteracoes nao comitadas na tipografia do painel, de outra sessao, e elas nao
  encostam na pagina de agendamento.
- Os servidores de desenvolvimento que subi foram encerrados.

---

# As doze imagens refeitas em cor (30/12/2026)

Status desta rodada: **DONE**

## Por que

O Vittor pediu a cor real dos sistemas. As imagens nasciam coloridas e eram
convertidas para preto e branco na gravacao, entao a cor nao era uma chave para
ligar: dez das doze nao existiam mais em cor e precisaram de recaptura, com cada
sistema no ar de novo.

Foi mostrada a ele, antes, uma pagina com as duas imagens que ainda existiam em
cor nos tres tratamentos possiveis (preto e branco, cor cheia, e cinza que
colore no ponteiro). Ele escolheu cor cheia.

## Sistema por sistema

### Ultra Imagens (3 imagens)

Carga de demonstracao semeada de novo no dia, para o painel nao abrir com "0
guias lancadas hoje". Paciente da guia: **Josefa Martins**, ultimo atendimento
em 28/12 com Obstetrica, recebendo Obstetrica e Transvaginal, pagamento
dividido em R$ 220,00 dinheiro e R$ 200,00 Pix. O endereco do trilho foi
trocado pelo inventado antes de capturar e devolvido depois (`git status`
limpo).

As tres telas sairam da mesma rodada e do mesmo banco, entao os numeros batem
entre si: contrato 001/2026 com 61% consumido, R$ 143.450,00 contratado,
R$ 87.230,00 executado, R$ 56.220,00 de saldo.

### Barbearia do Para (3 imagens)

Semente do dia, endereco e WhatsApp de exemplo gravados no banco antes da foto.
Painel do dia com R$ 165,00, 5 cortes, 1 falta; agendamento no celular com
Corte + Barba em 31/12 as 14:30 para "Ricardo Matos", telefone
(61) 99000-1234; fechamento do dia com a quebra por forma de pagamento.

**O painel saiu com uma alteracao nao commitada** que estava na pasta, de outra
sessao: a escala de tipografia do painel (`dado-xl`, `dado-lg`, `dado-md`), que
deixa os numeros um pouco menores e todos no mesmo sistema. Decisao do Vittor
em 30/12: manter, porque e o sistema como ele esta na maquina dele hoje.

**A montagem das tres telas de celular deixou de ter cortes fixos.** Os numeros
de ontem (0, 100, 464) quebraram hoje, porque a pagina muda de altura conforme
o dia tem mais ou menos horario livre. Agora o script mede a pagina, lista onde
nao ha texto, botao nem imagem, e escolhe sozinho uma altura de painel que
sirva para as tres telas com corte limpo em todas.

### Pedidos de Compra (3 imagens)

Ambiente ponta a ponta do proprio projeto, banco `pedidos_e2e`. Duas
descobertas desta rodada, que valem para a proxima:

1. **A API apaga e semeia o banco toda vez que sobe.** Renomear no banco antes
   de rodar o Playwright nao adianta: o renome tem que acontecer dentro do
   teste, depois do servidor de pe. O roteiro de captura abre uma conexao
   `pg` e roda os updates ali.
2. **As duas suites tambem limpam o banco no inicio.** Para a tela ter
   movimento, as suites e a captura tem que rodar na mesma chamada:
   `npx playwright test --project=desktop ciclo-de-compra relatorios-e-dashboard zz-cor`.

Alem dos dois ciclos das suites, o roteiro cria uma terceira OC pela tela
(Distribuidora Monte Claro, 400 x R$ 3,20) e mais duas pela API (Chapa
galvanizada e Tubo quadrado), para o painel ter o que mostrar: 5 OCs,
R$ 15.568,00 comprado, R$ 14.468,00 pendente, 5 itens em backorder.

O guarda contra o nome do arnes continua: cada captura le o texto visivel e
falha se achar "E2E" ou "teste" na tela.

### SGF (3 imagens)

O banco `sgf_demo` da rodada de 23/12 ainda existia no conteiner, com os mesmos
91 fretes e 72 despesas. Isso poupou reescrever a semente e, melhor, **manteve
os numeros**: o dashboard continua com 9 fretes no mes, R$ 26.006,32,
248,119 t e 4.560 km, exatamente como na imagem em preto e branco.

A senha do usuario de demonstracao nao existia mais em lugar nenhum; foi
gravado um hash novo direto no banco de demonstracao para poder entrar. O
`backend/.env` apontou para `sgf_demo` durante a captura e voltou para `sgf_db`
depois, confirmado por leitura do arquivo. O repositorio do SGF esta limpo.

**O que muda na conferencia:** a tela de relatorios do ano agora mostra
R$ 309.366,99 de receita, R$ 130.278,03 de despesa, R$ 179.088,96 de lucro, 91
fretes e 2.735,601 t. Os valores da tabela de conferencia da primeira rodada
(R$ 308.031,87 / R$ 129.863,61 / R$ 178.168,26 / 90 fretes / 2715,193 t) estao
vencidos: a diferenca e um frete e uma despesa a mais que entraram no banco
durante a sessao de 23/12.

## Peso e formato

As doze continuam 1600 por 1000, webp, e todas abaixo do teto de 180 KB. A cor
engorda o arquivo: a mais pesada agora e `sgf/02.webp`, com 128 KB, contra as
83 KB da mais pesada em preto e branco. Suite do portfolio: 12 arquivos, 100
testes, tudo passa.

## O que o Vittor precisa conferir

A pergunta e a mesma de sempre, imagem por imagem: tem aqui algum nome,
telefone, documento, placa, endereco, e-mail ou valor que eu reconheca de
cliente de verdade? As tabelas das rodadas anteriores continuam valendo para o
conteudo; o que mudou foi a cor, e no SGF os totais do ano.

## Estado dos ambientes

- `ultra-imagens`: `git status` limpo, `src/components/Trilho.tsx` restaurado.
- `barbearia-do-para`: nada do repositorio foi tocado; segue com a alteracao de
  tipografia nao commitada que ja estava la.
- `pedidos-compra`: `git status` limpo, o `zz-cor.spec.ts` temporario foi
  apagado.
- `sgf-sistema-fretes`: `git status` limpo, `backend/.env` de volta em `sgf_db`.
- Servidores de desenvolvimento encerrados; conteineres do Docker de pe.

