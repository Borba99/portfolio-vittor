import { LINHA_DO_TEMPO } from '@/conteudo/historia';

/**
 * A linha do tempo, cinco marcos entre 2024 e dezembro de 2026.
 *
 * Nenhum ano e digitado aqui: o laco percorre `LINHA_DO_TEMPO`, que e o dado
 * de `historia.ts`, conferido no historico de commits de cada repositorio. O
 * ano escrito a mao em JSX e o ano que ninguem lembra de atualizar no dia em
 * que entrar um sexto marco.
 *
 * O fio entre as entradas usa `border-apagado`, nao `border-fio`. A
 * FaixaNumeros nao repete fio nenhum entre os quatro numeros, so tem o fio
 * unico sob o rotulo "Ate aqui", mas e justamente aquele fio que ja faz essa
 * troca, e pelo mesmo motivo: o fio foi medido contra o papel, e sobre o
 * fundo tinta desta faixa ele quase some.
 */
export function LinhaDoTempo() {
  return (
    <ol aria-label="Linha do tempo" className="flex flex-col gap-6">
      {LINHA_DO_TEMPO.map(({ ano, o_que }) => (
        <li key={ano} className="border-t border-apagado pt-5 first:border-t-0 first:pt-0">
          <p className="rotulo text-apagado">{ano}</p>
          <p className="mt-2 max-w-[38ch]">{o_que}</p>
        </li>
      ))}
    </ol>
  );
}
