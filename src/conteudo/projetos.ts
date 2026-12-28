/**
 * Os cinco projetos, como dado.
 *
 * A regra deste arquivo é a mesma do site da barbearia: nada entra sem ser
 * verdade conferida. Todo `resumo` e todo `caso` foram escritos lendo o
 * `README.md`, a pasta `docs/` e os arquivos de contexto de cada repositório
 * abaixo, e as `tecnologias` saem do `package.json` real de cada um (no caso do
 * jogo, do `rokit.toml`, que é o equivalente lá).
 *
 * De onde veio cada projeto:
 *
 * - `sgf`: C:\Users\vitto\OneDrive\Documentos\sgf-sistema-fretes
 *   (`sgf/README.md`, `CLAUDE.md`, `sgf/backend/package.json`,
 *   `sgf/frontend/package.json`)
 * - `barbearia-do-para`: C:\Users\vitto\projetos\barbearia-do-para
 *   (`README.md`, `PRODUCT.md`, `docs/implantacao-railway.md`, `package.json`)
 * - `ultra-imagens`: C:\Users\vitto\Documents\ultra-imagens
 *   (`README.md`, `PRODUCT.md`, `package.json`)
 * - `pedidos-compra`: C:\Users\vitto\projetos\pedidos-compra
 *   (`README.md`, `docs/ARQUITETURA.md`, `apps/api/package.json`,
 *   `apps/web/package.json`)
 * - `turno-da-madrugada`: C:\Users\vitto\projetos\turno-da-madrugada
 *   (`README.md`, `docs/TAREFAS.md`, `rokit.toml`)
 *
 * Duas coisas que este arquivo não faz, nunca:
 *
 * 1. Dizer que um sistema está sendo usado quando não está. Só o SGF roda numa
 *    empresa. Os outros dois que têm cliente foram entregues e esperam
 *    implantação, e os dois últimos são projetos meus, sem cliente nenhum.
 *    Nenhuma frase aqui fala no tempo do que o sistema já mudou numa empresa:
 *    para quem não está no ar, o texto diz o que o sistema faz quando usado.
 * 2. Repetir dado de cliente. Nome de empresa está autorizado pelos três donos;
 *    nome de pessoa, documento, telefone, placa e valor vindo de banco de
 *    produção ficam de fora, e o teste de honestidade cobra isso.
 *
 * As imagens de `prints` são capturas dos sistemas rodando nesta máquina, cada
 * um contra um banco semeado com dado inventado, e moram em
 * `public/projetos/<slug>/`. Nenhuma carrega nome, telefone, documento, placa,
 * endereço ou valor de cliente de verdade. Uma exceção à captura única:
 * `barbearia-do-para/02.webp` é montagem de três capturas do celular lado a
 * lado, porque o agendamento ali é tela de celular, e três telas dizem o fluxo
 * inteiro que uma só não diz; o `alt` dela já avisa que são três telas, então
 * a montagem é honesta com quem olha, e esta nota existe para que o comentário
 * também seja. O Turno da Madrugada é o único sem imagem: o motivo está
 * escrito no `prints` dele.
 */

import type { Projeto } from '@/lib/projeto';

export const PROJETOS: readonly Projeto[] = [
  {
    slug: 'sgf',
    ordem: 1,
    titulo: 'SGF, sistema de gestão de fretes',
    empresa: 'A3 Transportes',
    setor: 'Transportadora',
    situacao: 'rodando',
    desde: 'maio de 2026',
    resumo:
      'O sistema que a A3 Transportes usa para controlar frete, despesa, oficina e tanque de combustível. Boa parte do lançamento não passa por tela: chega em grupo do WhatsApp, como relatório de texto ou como foto da nota, e o sistema lê, confere e grava sozinho.',
    caso: [
      'A operação é de quatro empresas que dividem a mesma frota, e o sistema as separa pela placa do caminhão, não por uma tabela de empresa: a lista de placas é a fonte única da verdade, e toda consulta de frete, despesa e relatório passa por ela. Os perfis são quatro, e o da oficina é o mais fechado: só ele enxerga o módulo da oficina, nem o administrador entra, porque a oficina é operação separada da transportadora. Quem impõe isso é o servidor, com uma barreira que libera rota por rota, então módulo novo já nasce bloqueado para esse perfil em vez de depender de alguém lembrar.',
      'No WhatsApp, quem decide o que fazer com uma mensagem é o grupo em que ela caiu, nunca o texto e nunca quem escreveu: grupo de empresa vira despesa daquela empresa, grupo da oficina vira lançamento da oficina, grupo do tanque vira saída de combustível, e grupo de motorista vira frete a partir da foto da nota. Grupo fora do mapa é ignorado por completo. Dentro de grupo o bot nunca escreve: ele reage na própria mensagem, uma reação para lançado, outra para lido e esperando a vez na fila, outra para não deu. Isso veio de erro em produção, porque texto virava mensagem nova no meio do grupo e bagunçava a ordem em que os relatórios são lidos. Falha de cadastro vira aviso num grupo só de avisos, e não no grupo do motorista, já que quem resolve cadastro é a gestão.',
      'Para achar a chave da nota na foto, o sistema vai do caminho mais exato para o menos: o texto do PDF quando vem arquivo, depois o código de barras do DANFE, e só então o OCR, em duas passadas. O varredor por linhas do código de barras foi escrito para este projeto e lê linhas em vez de imagens, tratando a foto torta por amostragem em vez de girar a imagem inteira. Medido em 32 DANFE sintéticos degradados do jeito que o WhatsApp degrada, ele lê 16 dos 32 em 2,4 segundos de média, contra 4 dos 32 em 16,7 segundos do que havia antes, e nenhuma das duas versões devolveu chave errada. A reserva dele é o leitor de imagem inteira de uma biblioteca pronta, e ela existe por medida: nas 7 fotos reais de um dia de operação, o varredor não leu nenhuma e a reserva leu uma, justamente a nota que chegou deitada. Antes de gastar consulta paga, o dígito verificador da chave é conferido, o que pega perto de 98% das leituras erradas.',
      'Dinheiro não anda solto em conta de ponto flutuante: há um módulo só para arredondar, multiplicar e arredondar para cima, e o preço do litro que a oficina cobra pelo abastecimento sobe sempre para o centavo de cima, porque a fração perdida sairia do bolso dela. A planilha de controle que a empresa já usava continua existindo do outro lado: o Excel é montado célula a célula para sair igual à dela, e a nota de serviço da oficina sai em PDF com o papel da casa. O sistema está no ar desde maio de 2026, com a tela e a API em serviços separados, e cada publicação aplica as migrações no boot.',
    ],
    tecnologias: [
      'Node.js',
      'Express 4',
      'Prisma 5',
      'PostgreSQL',
      'React 18',
      'Vite 5',
      'Zustand',
      'React Query',
      'Recharts',
      'React Hook Form',
      'Zod',
      'Tesseract.js',
      'ExcelJS',
      'pdfkit',
    ],
    prints: [
      {
        arquivo: '/projetos/sgf/01.webp',
        alt: 'Painel do SGF com os indicadores do mês, a curva de receita dos últimos seis meses, o gráfico de fretes, toneladas e receita por mês, e a lista de fretes recentes.',
      },
      {
        arquivo: '/projetos/sgf/02.webp',
        alt: 'Lista de fretes do SGF, com os filtros de período, motorista, placa, cliente, mineradora e status.',
      },
      {
        arquivo: '/projetos/sgf/03.webp',
        alt: 'Tela de relatórios do SGF no ano inteiro, com receita, despesa e lucro, o ranking de motoristas por tonelada e a receita por cliente.',
      },
    ],
  },
  {
    slug: 'barbearia-do-para',
    ordem: 2,
    titulo: 'Sistema da Barbearia do Pará',
    empresa: 'Barbearia do Pará',
    setor: 'Barbearia, Ceilândia DF',
    situacao: 'entregue',
    desde: 'novembro de 2026',
    resumo:
      'Agendamento e gestão para uma barbearia de um barbeiro só. O cliente marca pelo celular em três passos, sem criar conta e sem senha, e o painel dá conta do dia: quem está na cadeira, o fechamento do caixa e a ficha de quem sumiu. O trabalho está pronto e entregue, e a barbearia ainda não ligou o sistema.',
    caso: [
      'São três telas públicas e um painel. A primeira tela é a loja, não a agenda, porque quem chegar pelo link do Instagram pode nunca ter entrado lá. Na tela de agendar, serviço, dia e horário cabem numa tela só, e a grade mostra apenas o que está mesmo vago; a confirmação pede nome e telefone, e nada mais. O cliente sai com um link só dele, que é a credencial inteira: é por ele que confere o horário e desmarca sozinho, sem conta e sem senha para esquecer. O painel tem duas caras na mesma rota, escolhidas pela largura da tela: no notebook, a agenda do dia inteira com os números no topo; no celular, quem está na cadeira, em corpo grande.',
      'Todo valor é inteiro de centavos no banco e no código, e vira reais só na borda, então o fechamento do dia não acumula erro de arredondamento. O preço cobrado fica congelado no atendimento: mexer na tabela de preços não reescreve o mês passado. Iniciar e finalizar atendimento acontecem em transação, porque é ali que o dinheiro entra, e ou a agenda, o atendimento e o pagamento mudam juntos, ou nada muda. E concluído não é um clique na agenda: só vem de finalizar o atendimento com valor e forma de pagamento, para agenda e caixa nunca contarem histórias diferentes. Nenhuma mensagem sai sozinha, nem por engano: o sistema monta o texto do WhatsApp a partir de um modelo editável, mostra para conferência e só abre a conversa quando o barbeiro confirma.',
      'O sinal de 50% por Pix foi construído inteiro e entregue desligado. O adaptador do banco nunca falou com o banco de verdade: sem as credenciais, o sistema roda num dublê e o interruptor do sinal fica bloqueado na tela de ajustes. Com o sistema no ar, sinal ligado sem credencial é estado proibido e o servidor recusa, em duas travas, porque o dublê devolveria um código Pix impagável e cada agendamento morreria em cinco minutos sem log, sem alerta e sem nada no painel. Essa ordem é obrigatória: as credenciais entram antes de o interruptor ser ligado, e se saírem depois o sinal é desligado primeiro.',
      'O que falta não é código, é subir. O sistema espera a hospedagem, o domínio e a decisão do barbeiro, e o agendamento online nasce desligado de propósito para o dia oficial ser escolhido por ele. Esperam por ele também as fotos da loja e a tabela de preços de verdade: os valores que estão no sistema são chute, e isso está escrito dentro do repositório em vez de maquiado na tela. Antes do primeiro cliente real, ficam dois passos anotados na lista de pendências do próprio repositório: limpar os dados de demonstração e trocar as senhas.',
    ],
    tecnologias: [
      'Next.js 15',
      'React 19',
      'TypeScript',
      'Tailwind CSS 4',
      'Prisma 6',
      'PostgreSQL',
      'Zod',
      'JWT (jose)',
      'bcrypt',
      'Web Push',
      'Vitest',
    ],
    prints: [
      {
        arquivo: '/projetos/barbearia-do-para/01.webp',
        alt: 'Painel do dia no notebook: quanto entrou, quantos cortes, quem faltou e a agenda inteira, horário por horário.',
      },
      {
        arquivo: '/projetos/barbearia-do-para/02.webp',
        alt: 'As três telas do agendamento no celular, lado a lado: o serviço, o dia com os horários livres e a confirmação com nome e telefone.',
      },
      {
        arquivo: '/projetos/barbearia-do-para/03.webp',
        alt: 'Fechamento do dia, com o total que entrou, a quebra por forma de pagamento e a lista de quem passou pela cadeira.',
      },
    ],
  },
  {
    slug: 'ultra-imagens',
    ordem: 3,
    titulo: 'Sistema da clínica Ultra Imagens',
    empresa: 'Ultra Imagens',
    setor: 'Clínica, Paulistana PI',
    situacao: 'entregue',
    desde: 'dezembro de 2026',
    resumo:
      'Feito para pôr no lugar do conjunto de planilhas que controla a clínica: as guias do balcão, o contrato de ultrassom com a prefeitura, o caixa e as certidões que vencem. O dado entra uma vez e todo resumo deriva dele. O trabalho está pronto e entregue, e a clínica ainda não ligou o sistema.',
    caso: [
      'A guia é o atendimento do balcão, com número sequencial contínuo, vários procedimentos e mais de uma forma de pagamento na mesma guia, porque é assim que acontece: metade em dinheiro, metade no Pix. O procedimento vem de um catálogo fechado, no lugar das 133 grafias diferentes que as planilhas tinham para cerca de 25 exames. Quando o valor cobrado fica abaixo do preço de tabela, o desconto é gravado como desconto, em vez de sumir dentro de um preço errado. O paciente é achado pelo CPF e nunca criado em silêncio a partir de um nome digitado, e dois cadastros da mesma pessoa se juntam numa tela à parte, sem perder dado de nenhum dos dois lados.',
      'O contrato com a prefeitura é o núcleo. A tela mostra o contrato inteiro de uma vez, item a item, por todas as competências, com o saldo de cada um; a medição do mês é montada com o saldo caindo enquanto se digita, e nenhuma quantidade acima do contratado é aceita, nem no formulário nem no servidor. A régua de consumo é o desenho central: cada item vira uma barra da largura do contratado, dividida em faixas, uma por mês faturado, e o ritmo do consumo se lê sem abrir nada. Nenhum total é armazenado, todos derivam do lançamento.',
      'O sistema abre vazio. Nada das planilhas antigas foi migrado: elas foram lidas para entender como a clínica trabalha, não para serem copiadas. A carga inicial traz só configuração, o jeito deles de trabalhar e não o que já aconteceu, com o catálogo de procedimentos trazendo o preço mais praticado como ponto de partida, os centros de custo que eles já usavam, as contas e um administrador. Os dados de demonstração são inventados e moram num comando separado. Até as cores vieram da clínica: foram medidas nos pixels da logo do papel timbrado, porque não havia arquivo de imagem solto na pasta.',
      'Entregue em dezembro de 2026 e ainda não implantado. Falta parear o WhatsApp da própria clínica, que é o que liga o aviso de retorno ao paciente; sem essas credenciais a tela de retornos funciona igual e só o botão de avisar fica desligado. Falta também cadastrar os usuários da recepção pela tela, que hoje saem da carga inicial. O resto espera o servidor.',
    ],
    tecnologias: [
      'Next.js 16',
      'React 19',
      'TypeScript',
      'Tailwind CSS 4',
      'Prisma 7',
      'PostgreSQL',
      'Zod',
      'Vitest',
    ],
    prints: [
      {
        arquivo: '/projetos/ultra-imagens/01.webp',
        alt: 'Tela de abrir guia da Ultra Imagens, com dois procedimentos lançados e o pagamento dividido entre dinheiro e Pix.',
      },
      {
        arquivo: '/projetos/ultra-imagens/02.webp',
        alt: 'O contrato inteiro numa tela: cada item por competência, o saldo e a régua de consumo, uma barra por item dividida em faixas mensais.',
      },
      {
        arquivo: '/projetos/ultra-imagens/03.webp',
        alt: 'Painel da clínica, com o consumo do contrato, o caixa do mês e os avisos de certidão vencida e a vencer.',
      },
    ],
  },
  {
    slug: 'pedidos-compra',
    ordem: 4,
    titulo: 'Pedidos de Compra',
    empresa: null,
    setor: 'Compras e logística',
    situacao: 'proprio',
    desde: 'setembro de 2026',
    resumo:
      'Gestão de compras, atendimento e logística acompanhando o ciclo inteiro: pedido, ordem de compra, nota fiscal, atendimento, backorder, transporte e entrega. Projeto meu, sem cliente e sem ninguém usando. Construí do zero para ser o sistema mais pesado que eu conseguisse levar até o fim.',
    caso: [
      'A disciplina do projeto é a parte que mais me ensinou: nenhuma regra de negócio entra no código sem estar antes no documento de arquitetura, e mudança de regra muda o documento primeiro. Cada regra tem um código, e os testes automatizados citam esse código, então toda regra tem pelo menos um teste que prova que ela funciona. O escopo foi fatiado em sete fases, da fundação à implantação; seis estão concluídas e a sétima é a que falta.',
      'O isolamento entre grupos é feito em três camadas: na aplicação, em chaves estrangeiras compostas e em Row-Level Security forçado no banco, para não depender de quem é o dono da conexão. A aplicação fala com o banco por um usuário sem privilégios, a auditoria só aceita inclusão, as senhas usam argon2id e o administrador é obrigado a usar segundo fator. E isso é testado em vez de prometido: há teste provando que o perfil de consulta recebe 403 em toda rota de escrita, e que um grupo não alcança dado de outro nem pela API nem direto no banco.',
      'A nota fiscal entra pelo XML, com a assinatura conferida, e o confronto com a ordem de compra é onde mora a parte difícil. O item da nota é reconhecido pelo código interno e, quando ele falta, pela referência do material, que é a que o fabricante imprime e o distribuidor repete. Quando não sobra nenhuma ordem candidata, a tela diz por quê, porque material reconhecido com o campo da ordem vazio tem três causas diferentes e nenhuma delas se adivinha. Nota importada por engano é descartada sem ser apagada: o arquivo fica guardado, a auditoria grava a situação anterior, e ela pode ser reaberta pelo mesmo botão.',
      'É projeto meu, de ponta a ponta. Não tem cliente, não tem empresa atrás e ninguém usa. O que existe é o sistema inteiro, com testes de ponta a ponta no navegador, pilha de contêineres pronta, backup cifrado com a restauração conferida, manual de uso e passo a passo de implantação, tudo exercitado contra um ambiente de teste meu. A sétima fase continua aberta justamente porque implantar de verdade é o passo que não depende só de mim: dela, só a sugestão de compra com aprovação já entrou pronta e testada.',
    ],
    tecnologias: [
      'Node.js 24',
      'Express 5',
      'Prisma 7',
      'PostgreSQL',
      'Redis (BullMQ)',
      'React 19',
      'Vite',
      'TanStack Query',
      'TanStack Table',
      'Tailwind CSS',
      'Zod',
      'argon2id',
      'otplib (2FA)',
      'ExcelJS',
      'pdfmake',
      'Playwright',
      'Vitest',
    ],
    /**
     * A ordem aqui não é a ordem de captura: o print principal (o primeiro
     * da lista) é o que mais pesa como prova, e o do dashboard, sozinho,
     * mostra "Pedidos atendidos 0" e "R$ 1.780,00", o que lê como sistema
     * vazio bem no lugar que carrega o maior peso visual do bloco. O da nota
     * fiscal, com assinatura conferida e confronto item a item contra a
     * ordem de compra, é a prova mais forte do texto ao lado ("o sistema
     * mais pesado que eu consegui levar até o fim"), então ele lidera. O
     * `alt` de cada um ficou junto do seu próprio arquivo: a troca foi de
     * ordem, não de legenda.
     */
    prints: [
      {
        arquivo: '/projetos/pedidos-compra/02.webp',
        alt: 'Tela de conferência da nota fiscal, com a assinatura conferida e o confronto item a item contra a ordem de compra.',
      },
      {
        arquivo: '/projetos/pedidos-compra/01.webp',
        alt: 'Dashboard do Pedidos de Compra, com os cartões de indicadores do período e os gráficos de comprado contra faturado.',
      },
      {
        arquivo: '/projetos/pedidos-compra/03.webp',
        alt: 'Tela de backorder, com o saldo comprado e ainda não faturado de cada item, o valor e o prazo de cada previsão.',
      },
    ],
  },
  {
    slug: 'turno-da-madrugada',
    ordem: 5,
    titulo: 'Turno da Madrugada',
    empresa: null,
    setor: 'Jogo, Roblox',
    situacao: 'proprio',
    desde: 'dezembro de 2026',
    resumo:
      'Jogo de terror psicológico cooperativo para Roblox: até seis jogadores trabalham num posto de gasolina isolado durante a madrugada, cumprindo tarefas comuns enquanto algo começa a observá-los. Projeto meu, sem cliente, ainda em construção e não publicado.',
    caso: [
      'O que está de pé hoje: o servidor sobe conferindo as configurações e a planta do mapa antes de aceitar qualquer jogador, o posto existe por inteiro e dá para andar nele, com dez áreas e iluminação de madrugada, e a partida roda em ciclo de lobby, contagem, turno de doze minutos e placar. As três atividades do turno funcionam, e um diretor de terror distribui cinco eventos e três anomalias ao longo do turno. Falta a criatura, a interface, a economia, o teste com vários jogadores de verdade e a publicação: são cinco das dez fases prontas.',
      'As regras de arquitetura são poucas e não se negociam. O servidor decide tudo e o cliente só manda intenção, nunca valor de dinheiro, de experiência ou de dano. Todo o tráfego passa por uma porta de rede só, então toda validação e todo limite de taxa ficam num lugar. Pacote com formato não declarado é recusado, e não ignorado. Nenhum número de balanceamento mora no código. E configuração incoerente derruba o boot, porque subir com balanceamento quebrado produz partida injusta e dado salvo errado, o que é pior do que não subir.',
      'Os testes rodam fora do Roblox Studio: são 239 hoje, e os de rede e de partida executam o código de verdade do servidor e do cliente com as APIs do Roblox simuladas, sem que nada tenha sido adaptado para caber no teste. Depois disso vieram os testes dos testes: cada barreira foi quebrada de propósito, uma por vez, para ver se a suíte reclamava. Foram doze mutações, e na primeira rodada duas passaram batido, porque o pacote morria uma etapa adiante por outro motivo e o teste não verificava a barreira que dizia verificar. As duas viraram teste novo, e o placar fechou em doze de doze, nas duas rodadas.',
      'O limite honesto está escrito no próprio repositório: o simulador não é um Roblox. Não tem física, renderização, replicação de verdade nem vários clientes reais. O que está verificado por execução é a lógica de decisão; o comportamento de motor continua dependendo de rodar no Studio, e foi o que fiz, percorrendo o posto a pé em 22 de dezembro de 2026, com a saída do Output guardada no repositório. Dessa conferência saíram dois ajustes de luz. Ninguém além de mim jogou, porque o jogo não está publicado.',
    ],
    tecnologias: ['Luau', 'Roblox Studio', 'Rojo 7.8.1', 'Lune 0.11.2'],
    /**
     * Sem print, de propósito.
     *
     * O jogo não tem tela de navegador: a única imagem possível é a janela do
     * Roblox Studio, e capturá-la depende de trazer o Studio para a frente da
     * tela e fotografar a área de trabalho. Tentado três vezes na Tarefa 9: o
     * Studio abriu e carregou o lugar, mas a captura da janela saiu em branco
     * nas três, porque o visor dele desenha fora do que a captura de tela
     * alcança. O bloco vive do texto, que é o que existe de verdade, em vez de
     * receber uma imagem montada à mão.
     */
    prints: [],
  },
];
