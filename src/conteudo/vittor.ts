/**
 * Quem é o Vittor, e como falar com ele.
 *
 * Mesma regra do resto do conteúdo: nada entra sem ser verdade conferida. O
 * site vai para o ar antes de ele entregar os dados de contato de verdade, e
 * hoje nenhum dos cinco campos abaixo (whatsapp, email, linkedin, github,
 * curriculo) existe de fato, então todos nascem `null`. É esse `null` que faz
 * o componente esconder o botão de contato em vez de publicar um link morto
 * na frente de um recrutador.
 *
 * "Esta string parece um placeholder?" não tem resposta confiável: nenhuma
 * lista de palavras separa `nome@empresa.com` de um e-mail de verdade, e todo
 * teste estático que tentar adivinhar isso perde, cedo ou tarde, para um
 * texto novo que passa por verdadeiro sem ser. A pergunta que dá para
 * decidir é outra: um humano confirmou este valor? Por isso cada campo de
 * contato não é mais uma string solta: é um carimbo de conferência,
 * `{ valor: string; conferidoEm: string }` (`conferidoEm` em AAAA-MM-DD), ou
 * `null` enquanto o dado não existir. O teste em `__tests__/links.test.ts`
 * exige esse carimbo em todo campo não nulo, e o rejeita se faltar, se não
 * for uma data válida, ou se for uma data no futuro.
 *
 * Tarefa 10, ao preencher qualquer um destes campos: escreva `valor` e
 * `conferidoEm` na MESMA edição. `conferidoEm` não é a data de hoje nem a
 * data do commit: é a data em que uma pessoa, você, conferiu esse dado com o
 * Vittor. Sem essa conferência, o campo continua `null`.
 */

type Contato = { valor: string; conferidoEm: string } | null;

/**
 * Anotação explícita, de propósito: sem ela, `whatsapp: null` (e os outros
 * quatro campos de contato) tipa só aquele literal `null`, e nada impede uma
 * edição futura de trocar o campo inteiro por uma string solta sem o tsc
 * reclamar. Com `VITTOR: Vittor`, os cinco campos de contato ficam presos ao
 * tipo `Contato`, e `email: 'vittor.borba@gmail.com'` vira erro de
 * compilação na hora, que é onde esse erro deve morrer.
 */
type Vittor = {
  nome: string;
  papel: string;
  credencial: string;
  whatsapp: Contato;
  email: Contato;
  linkedin: Contato;
  github: Contato;
  curriculo: Contato;
};

export const VITTOR: Vittor = {
  nome: 'Vittor Borba',
  papel: 'Desenvolvedor júnior',
  credencial: 'Cursando Engenharia de Software na Católica (UCB)',
  /**
   * `valor` é só DDD mais número, 10 ou 11 dígitos, SEM o código do país
   * (ex.: `61985300014`, igual ao do site da barbearia). `55` fica fixo
   * dentro de `linkWhatsApp`, então não repita o `55` aqui, senão o link sai
   * `5555...` e o botão aponta para um número que não existe. Ainda não
   * entregue.
   */
  whatsapp: null,
  email: null,
  linkedin: null,
  github: null,
  /** `valor` é o link do PDF do currículo, hospedado fora deste repositório. */
  curriculo: null,
};

/**
 * O convite padrão que abre a conversa no WhatsApp.
 *
 * Usado pela barra do topo, pela capa e pelo fechamento de contato. Mora
 * aqui, e não copiado em cada um dos três componentes, porque três cópias da
 * mesma frase são a receita clássica de uma delas ficar pra trás no dia em
 * que o texto mudar.
 */
export const CONVITE_WHATSAPP = 'Olá, Vittor. Vi seu site e queria conversar sobre um trabalho.';

/**
 * Link do WhatsApp com a mensagem já escrita, igual ao do site da barbearia.
 *
 * Devolve `null` quando o número ainda não existe, em vez de montar um link
 * que abre conversa com ninguém.
 */
export function linkWhatsApp(mensagem: string): string | null {
  if (VITTOR.whatsapp === null) return null;
  return `https://wa.me/55${VITTOR.whatsapp.valor}?text=${encodeURIComponent(mensagem)}`;
}
