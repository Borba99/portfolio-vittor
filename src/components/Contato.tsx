import { CONVITE_WHATSAPP, VITTOR, linkWhatsApp } from '@/conteudo/vittor';

/**
 * O fechamento da página: a última seção, a âncora que a navegação aponta
 * desde a Tarefa 5 (`#contato`).
 *
 * Mesmo desenho da ListaProjetos, papel claro, porque é a quinta faixa da
 * sequência "papel, tinta, papel, tinta, papel" que o `page.tsx` segue: rótulo
 * minúsculo, fio curto, e abaixo o título grande da seção em caixa alta. A
 * frase de abertura fala com os dois públicos ao mesmo tempo, recrutador de
 * vaga júnior e dono de negócio pequeno, sem citar preço nem lista de
 * serviço: aqui não existe isso, só a conversa.
 *
 * O ponto difícil da seção é o estado de hoje. Os cinco campos de contato de
 * `VITTOR` nascem `null`, e um campo nulo não renderiza nada, nem botão
 * desabilitado, nem "em breve", nem `href="#"`. Com isso a seção fica sem
 * nenhum link clicável, e a escolha feita aqui foi: o título e a frase de
 * abertura não dependem de nenhum botão existir. Nenhuma delas diz "clique no
 * botão abaixo" ou promete uma forma de contato específica, então a seção
 * continua de pé, com cara de decisão, e não de espaço vazio esquecido. Só
 * quando pelo menos um contato existir é que a fileira de links aparece
 * embaixo, exatamente como a Capa já faz com o botão de WhatsApp.
 *
 * O WhatsApp sai como o botão de tinta solida, igual ao "Ver projetos" da
 * Capa: é o único contato que o dono de um negócio pequeno vê, por decisão do
 * próprio Vittor, que fechou a porta para tabela de serviço ou preço no site.
 * E-mail, LinkedIn, GitHub e currículo saem como links sublinhados, do
 * mesmo jeito que a BarraTopo já faz com os perfis externos: são a trilha que
 * interessa a um recrutador, não ao dono do negócio.
 */

type LinkSecundario = { nome: string; href: string; externo: boolean };

/** Os quatro links secundários que existirem, e só esses. */
function secundarios(): LinkSecundario[] {
  return [
    VITTOR.email === null
      ? null
      : { nome: 'Mandar e-mail', href: `mailto:${VITTOR.email.valor}`, externo: false },
    VITTOR.linkedin === null ? null : { nome: 'LinkedIn', href: VITTOR.linkedin.valor, externo: true },
    VITTOR.github === null ? null : { nome: 'GitHub', href: VITTOR.github.valor, externo: true },
    VITTOR.curriculo === null
      ? null
      : { nome: 'Baixar currículo', href: VITTOR.curriculo.valor, externo: true },
  ].filter((link): link is LinkSecundario => link !== null);
}

export function Contato() {
  const zap = linkWhatsApp(CONVITE_WHATSAPP);
  const links = secundarios();

  return (
    <section id="contato" aria-labelledby="contato-titulo" className="limite py-16 sm:py-24">
      <p className="rotulo text-tinta-suave">Contato</p>
      <div aria-hidden="true" className="fio fio-desenha mt-3 w-10" />

      <h2 id="contato-titulo" className="titulo-secao mt-8 uppercase">
        Vamos conversar
      </h2>
      <p className="mt-6 max-w-[52ch] text-tinta-suave">
        Serve pra proposta de estágio ou vaga júnior, e serve pra abrir um sistema novo pra um
        negócio pequeno: é a mesma conversa, só muda o assunto.
      </p>

      {(zap !== null || links.length > 0) && (
        <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-4 sm:mt-14">
          {zap !== null && (
            <a href={zap} target="_blank" rel="noreferrer noopener" className="botao rotulo">
              Chamar no WhatsApp
            </a>
          )}
          {links.map(({ nome, href, externo }) => (
            <a
              key={nome}
              href={href}
              {...(externo ? { target: '_blank', rel: 'noreferrer noopener' } : {})}
              className="rotulo inline-flex min-h-11 items-center underline"
            >
              {nome}
            </a>
          ))}
        </div>
      )}
    </section>
  );
}
