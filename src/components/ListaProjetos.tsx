import { BlocoProjeto } from '@/components/BlocoProjeto';
import { PROJETOS } from '@/conteudo/projetos';

/**
 * A secao dos projetos, que e o motivo de o site existir.
 *
 * Carrega o `id="projetos"` porque a navegacao do topo aponta para ca, e vem
 * logo depois da faixa preta: quem clica em "Projetos" chega na faixa de
 * numeros rolando e cai nos blocos, que e a ordem em que a referencia visual
 * encadeia faixa escura e secao clara.
 *
 * Os cinco entram numa `<ol>` porque a `ordem` de `projetos.ts` e uma ordem de
 * verdade, do sistema mais forte ao mais novo, e nao uma lista solta. Nenhuma
 * contagem e escrita a mao aqui: quem conta e a faixa de numeros, que calcula.
 */
export function ListaProjetos() {
  return (
    <section id="projetos" aria-labelledby="projetos-titulo" className="limite py-16 sm:py-24">
      <p className="rotulo text-tinta-suave">Projetos</p>
      <div aria-hidden="true" className="fio mt-3 w-10" />

      <h2 id="projetos-titulo" className="titulo-secao mt-8 uppercase">
        Os sistemas, um por um
      </h2>
      <p className="mt-6 max-w-[52ch] text-tinta-suave">
        Do primeiro trabalho pago ao mais novo. Cada bloco diz em que pé o sistema está antes de
        dizer o que ele faz, e o caso completo fica a um clique, para quem quiser o detalhe.
      </p>

      <ol className="mt-14 flex flex-col gap-16 sm:mt-20 sm:gap-24">
        {PROJETOS.map((projeto) => (
          <li key={projeto.slug}>
            <BlocoProjeto projeto={projeto} />
          </li>
        ))}
      </ol>
    </section>
  );
}
