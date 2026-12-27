/**
 * A pagina de 404, no mesmo estilo do resto do site.
 *
 * Sem ela, um endereco digitado errado cai na pagina padrao do Next, em
 * ingles, dentro de um site inteiro em portugues do Brasil, com papel bege e
 * tinta preta, o que destoa tanto quanto um link quebrado destoaria. Aqui
 * fica a mesma caixa (`.limite`), o mesmo rotulo minusculo (`.rotulo`), o
 * mesmo fio curto, e um titulo com a classe `.titulo-secao`, um degrau abaixo
 * do `.display` da capa porque esta pagina nao e a primeira impressao do
 * site, e um tamanho grande demais aqui pareceria orgulho do erro.
 *
 * A frase e curta e honesta: diz que o endereco nao existe, sem pedir
 * desculpa nem fingir que e culpa de quem clicou. O link de volta usa
 * `.botao`, igual ao "Ver projetos" da Capa, porque e a unica acao que faz
 * sentido aqui.
 */
export default function NaoEncontrada() {
  return (
    <main className="limite flex min-h-[70vh] flex-col justify-center py-16">
      <p className="rotulo text-tinta-suave">Erro 404</p>
      <div aria-hidden="true" className="fio mt-3 w-10" />

      <h1 className="titulo-secao mt-8 uppercase">Essa página não existe</h1>

      <p className="mt-6 max-w-[52ch] text-tinta-suave">
        O endereço que você abriu não corresponde a nenhuma página deste site.
      </p>

      <div className="mt-10">
        <a href="/" className="botao rotulo">
          Voltar para o início
        </a>
      </div>
    </main>
  );
}
