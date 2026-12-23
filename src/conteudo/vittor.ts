/**
 * Quem é o Vittor, e como falar com ele.
 *
 * Mesma regra do resto do conteúdo: nada entra sem ser verdade conferida. O
 * site vai para o ar antes de ele entregar os dados de contato de verdade, e
 * hoje nenhum dos cinco campos abaixo (whatsapp, email, linkedin, github,
 * curriculo) existe de fato, então todos nascem `null`. É esse `null` que faz
 * o componente esconder o botão de contato em vez de publicar um link morto
 * ou um texto de exemplo (tipo SEU_NUMERO ou exemplo@email.com) na frente de
 * um recrutador. A Tarefa 10 preenche os valores reais; o teste em
 * `__tests__/links.test.ts` é o que impede um placeholder de ocupar o lugar
 * de um `null` nesse meio tempo.
 */

export const VITTOR = {
  nome: 'Vittor Borba',
  papel: 'Desenvolvedor júnior',
  credencial: 'Cursando Engenharia de Software na Católica (UCB)',
  /**
   * Número do WhatsApp sem o `55`, no formato que `linkWhatsApp` espera.
   * Ainda não entregue.
   */
  whatsapp: null as string | null,
  email: null as string | null,
  linkedin: null as string | null,
  github: null as string | null,
  /** Link do PDF do currículo, hospedado fora deste repositório. */
  curriculo: null as string | null,
};

/**
 * Link do WhatsApp com a mensagem já escrita, igual ao do site da barbearia.
 *
 * Devolve `null` quando o número ainda não existe, em vez de montar um link
 * que abre conversa com ninguém.
 */
export function linkWhatsApp(mensagem: string): string | null {
  if (VITTOR.whatsapp === null) return null;
  return `https://wa.me/55${VITTOR.whatsapp}?text=${encodeURIComponent(mensagem)}`;
}
