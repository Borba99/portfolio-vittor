/**
 * A história, nas palavras do próprio Vittor.
 *
 * Mesma regra do resto do conteúdo: nada entra sem ser fato conferido. O que
 * está aqui é só o que ele contou, sem anedota de infância, sem primeiro
 * computador, sem mentor e sem frase de motivação inventada para preencher
 * espaço.
 *
 * A distinção que sustenta a seção: a faculdade é onde ele aprendeu a
 * programar, nunca de onde saiu um projeto. Os cinco sistemas deste site ele
 * foi buscar sozinho, fora dela, e nenhum é trabalho de disciplina.
 *
 * Datas da linha do tempo conferidas no histórico de commits de cada
 * repositório.
 */

export const HISTORIA: { frase: string; paragrafos: string[] } = {
  frase: 'Começou a programar em 2024, na faculdade. Os sistemas ele foi buscar sozinho, fora dela.',
  paragrafos: [
    'Começou a programar em 2024, na faculdade. Cursa Engenharia de Software na Católica (UCB) e ainda não se formou.',
    'Os cinco sistemas deste site ele foi buscar sozinho, fora da faculdade. Nenhum deles é trabalho de disciplina: a faculdade é onde ele aprendeu, não de onde saiu o que construiu.',
    'O primeiro trabalho pago foi o SGF, da transportadora A3, em maio de 2026. De lá para cá, são cinco sistemas em sete meses.',
  ],
};

export const LINHA_DO_TEMPO: { ano: string; o_que: string }[] = [
  { ano: '2024', o_que: 'Começa a programar, na faculdade, na Católica (UCB).' },
  { ano: 'Maio de 2026', o_que: 'Primeiro trabalho pago: o SGF, para a transportadora A3.' },
  { ano: 'Setembro de 2026', o_que: 'Pedidos de Compra, projeto próprio.' },
  { ano: 'Novembro de 2026', o_que: 'Sistema da Barbearia do Pará, entregue.' },
  {
    ano: 'Dezembro de 2026',
    o_que: 'Sistema da clínica Ultra Imagens, entregue, e Turno da Madrugada, jogo em construção.',
  },
];
