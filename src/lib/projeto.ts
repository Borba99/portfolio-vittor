/**
 * O formato de um projeto no site, e as contas que a home faz sobre a lista.
 *
 * Aqui nao mora texto nenhum: o conteudo vive em `src/conteudo/projetos.ts`.
 * Este arquivo so define o que um projeto pode dizer de si, e a `Situacao` e a
 * parte que mais importa. Sao tres estados e nao um campo livre justamente
 * para que nenhuma tela possa inventar um quarto, mais elogioso que a verdade.
 */

/**
 * Em que pe esta cada sistema, de verdade.
 *
 * - `rodando`: esta no ar e a empresa trabalha com ele.
 * - `entregue`: o trabalho acabou e o sistema nunca subiu. Quem nao ligou foi
 *   o cliente, e o site diz isso em vez de esconder.
 * - `proprio`: projeto meu, sem cliente contratante e sem ninguem usando.
 */
export type Situacao = 'rodando' | 'entregue' | 'proprio';

/** O que a etiqueta de cada situacao escreve na tela, palavra por palavra. */
export const ROTULO: Record<Situacao, string> = {
  rodando: 'Rodando na empresa',
  entregue: 'Entregue, aguardando implantação',
  proprio: 'Projeto meu, sem cliente',
};

export type Projeto = {
  /** Identificador na URL e nome da pasta dos prints em `public/projetos`. */
  slug: string;
  /** Posicao na lista, do mais forte para o mais novo. */
  ordem: number;
  titulo: string;
  /** Nome da empresa atendida, ou `null` quando o projeto nao tem cliente. */
  empresa: string | null;
  setor: string;
  situacao: Situacao;
  /** Quando o trabalho comecou, escrito como se le: "maio de 2026". */
  desde: string;
  /** Um paragrafo curto, o que o visitante le na lista. */
  resumo: string;
  /** De dois a quatro paragrafos, o que ele le na pagina do projeto. */
  caso: string[];
  /** O que o projeto usa de verdade, lido do `package.json` dele. */
  tecnologias: string[];
  /**
   * Caminhos em `/projetos/<slug>/NN.webp`, um por captura do sistema rodando.
   * Pode vir vazio: projeto sem tela de navegador para fotografar nao ganha
   * imagem inventada, e o bloco dele vive do texto.
   */
  prints: { arquivo: string; alt: string }[];
};

/**
 * Quantas empresas de verdade receberam um sistema.
 *
 * Conta projeto com `empresa` preenchida, e nao a lista inteira, porque jogo e
 * projeto de gaveta nao sao cliente. Sistema entregue e nao implantado continua
 * contando: a empresa existe, o trabalho foi feito e entregue, e e a propria
 * ficha do projeto que conta o resto.
 */
export function empresasAtendidas(ps: readonly Projeto[]): number {
  return ps.filter((p) => p.empresa !== null).length;
}

/** Quantos sistemas o site mostra. */
export function totalSistemas(ps: readonly Projeto[]): number {
  return ps.length;
}
