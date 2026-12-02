const negocios = [
  { nome: "Sabor da Praça", categoria: "Alimentação", icone: "🍲", descricao: "Exemplo fictício de restaurante com refeições e opções para o almoço." },
  { nome: "Doce Encontro", categoria: "Alimentação", icone: "🍰", descricao: "Exemplo fictício de doceria com bolos, doces e encomendas." },
  { nome: "Vitrine da Mata", categoria: "Moda", icone: "👕", descricao: "Exemplo fictício de loja de roupas e acessórios." },
  { nome: "Ponto Criativo", categoria: "Serviços", icone: "✂️", descricao: "Exemplo fictício de serviço de personalização e pequenos reparos." },
  { nome: "Raiz & Arte", categoria: "Moda", icone: "👜", descricao: "Exemplo fictício de acessórios e peças artesanais." },
  { nome: "Conserta Fácil", categoria: "Serviços", icone: "🛠️", descricao: "Exemplo fictício de assistência e manutenção de equipamentos." }
];

const lista = document.querySelector("#listaNegocios");
const busca = document.querySelector("#campoBusca");
const limparBusca = document.querySelector("#limparBusca");
const contador = document.querySelector("#contador");
const mensagemVazia = document.querySelector("#mensagemVazia");
const botoesFiltro = document.querySelectorAll(".filtro");

let categoriaAtual = "Todos";

function criarCartao(negocio) {
  const cartao = document.createElement("article");
  cartao.className = "negocio";

  const icone = document.createElement("div");
  icone.className = "icone-negocio";
  icone.setAttribute("aria-hidden", "true");
  icone.textContent = negocio.icone;

  const categoria = document.createElement("div");
  categoria.className = "categoria";
  categoria.textContent = negocio.categoria;

  const titulo = document.createElement("h3");
  titulo.textContent = negocio.nome;

  const descricao = document.createElement("p");
  descricao.textContent = negocio.descricao;

  const nota = document.createElement("span");
  nota.className = "detalhe";
  nota.textContent = "Informação demonstrativa";

  cartao.append(icone, categoria, titulo, descricao, nota);
  return cartao;
}

function atualizarCatalogo() {
  const termo = busca.value.trim().toLocaleLowerCase("pt-BR");
  limparBusca.hidden = busca.value.length === 0;

  const resultados = negocios.filter((negocio) => {
    const correspondeCategoria = categoriaAtual === "Todos" || negocio.categoria === categoriaAtual;
    const texto = `${negocio.nome} ${negocio.categoria} ${negocio.descricao}`.toLocaleLowerCase("pt-BR");
    return correspondeCategoria && texto.includes(termo);
  });

  lista.replaceChildren(...resultados.map(criarCartao));
  contador.textContent = `${resultados.length} ${resultados.length === 1 ? "resultado" : "resultados"}`;
  mensagemVazia.hidden = resultados.length !== 0;
}

botoesFiltro.forEach((botao) => {
  botao.addEventListener("click", () => {
    categoriaAtual = botao.dataset.categoria;

    botoesFiltro.forEach((item) => {
      const selecionado = item === botao;
      item.classList.toggle("ativo", selecionado);
      item.setAttribute("aria-pressed", String(selecionado));
    });

    atualizarCatalogo();
  });
});

busca.addEventListener("input", atualizarCatalogo);
limparBusca.addEventListener("click", () => {
  busca.value = "";
  busca.focus();
  atualizarCatalogo();
});
atualizarCatalogo();
