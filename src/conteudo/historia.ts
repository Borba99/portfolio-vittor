/**
 * A história, na primeira pessoa, nas palavras do próprio Vittor.
 *
 * Mesma regra do resto do conteúdo: nada entra sem ser fato conferido. O que
 * está aqui é só o que ele contou, sem anedota de infância, sem primeiro
 * computador, sem mentor e sem frase de motivação inventada para preencher
 * espaço.
 *
 * A voz é primeira pessoa de propósito, e não só aqui: o bloco de cada
 * projeto também fala assim ("Construí do zero", "Projeto meu"). Antes desta
 * revisão a história falava dele na terceira pessoa, duas rolagens depois de
 * um bloco de projeto falando na primeira, e isso lia como biografia escrita
 * por outra pessoa. A troca é só de voz: nenhum fato, nenhuma data e nenhuma
 * ressalva mudou.
 *
 * A distinção que sustenta a seção: a faculdade é onde aprendi a programar,
 * nunca de onde saiu um projeto. Os cinco sistemas deste site fui buscar
 * sozinho, fora dela, e nenhum é trabalho de disciplina.
 *
 * Datas da linha do tempo conferidas no histórico de commits de cada
 * repositório.
 */

export const HISTORIA: { frase: string; paragrafos: string[] } = {
  frase: 'Comecei a programar em 2024, na faculdade. Os sistemas eu fui buscar sozinho, fora dela.',
  paragrafos: [
    // Nao repita aqui a primeira oracao da `frase`. Ate 27/12/2026 este
    // paragrafo comecava com "Comecei a programar em 2024, na faculdade.",
    // exatamente as mesmas palavras da frase grande logo acima, e na tela o
    // texto parecia ter sido colado duas vezes.
    'Curso Engenharia de Software na Católica (UCB) e ainda não me formei.',
    'Os cinco sistemas deste site eu fui buscar sozinho, fora da faculdade. Nenhum deles é trabalho de disciplina: a faculdade é onde aprendi, não de onde saiu o que construí.',
    'O primeiro trabalho pago foi o SGF, da transportadora A3, em maio de 2026. De lá para cá, fiz cinco sistemas em sete meses.',
  ],
};

export const LINHA_DO_TEMPO: { ano: string; o_que: string }[] = [
  { ano: '2024', o_que: 'Começo a programar, na faculdade, na Católica (UCB).' },
  { ano: 'Maio de 2026', o_que: 'Primeiro trabalho pago: o SGF, para a transportadora A3.' },
  { ano: 'Setembro de 2026', o_que: 'Pedidos de Compra, projeto próprio.' },
  { ano: 'Novembro de 2026', o_que: 'Sistema da Barbearia do Pará, entregue.' },
  {
    ano: 'Dezembro de 2026',
    o_que: 'Sistema da clínica Ultra Imagens, entregue, e Turno da Madrugada, jogo em construção.',
  },
];
