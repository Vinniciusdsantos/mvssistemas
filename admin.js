// Recupera dados do LocalStorage ou inicia vazios
let produtos = JSON.parse(localStorage.getItem("produtos")) || [];
let pedidos = JSON.parse(localStorage.getItem("pedidos")) || [
  { id: 1, cliente: "João", itens: ["Burger de Casa"], total: 21.90, pagamento: "Pix", status: "Pendente" },
  { id: 2, cliente: "Maria", itens: ["Cheddar Bacon", "Coca-Cola"], total: 35.40, pagamento: "Cartão", status: "Pago" }
];

// Atualiza estatísticas
function atualizarEstatisticas() {
  document.getElementById("totalPedidos").textContent = pedidos.length;
  let totalFaturamento = pedidos.reduce((acc, p) => acc + p.total, 0);
  document.getElementById("faturamento").textContent = "R$ " + totalFaturamento.toFixed(2);
  document.getElementById("totalProdutos").textContent = produtos.length;
}

// Renderiza lista de produtos
function renderizarProdutos() {
  const lista = document.getElementById("listaProdutos");
  lista.innerHTML = "";
  produtos.forEach((p, index) => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${p.img}" alt="${p.nome}">
      <h3>${p.nome}</h3>
      <p>R$ ${p.preco.toFixed(2)}</p>
      <button onclick="editarProduto(${index})">Editar</button>
      <button onclick="removerProduto(${index})">Remover</button>
    `;
    lista.appendChild(card);
  });
}

// Renderiza pedidos
function renderizarPedidos() {
  const lista = document.getElementById("listaPedidos");
  lista.innerHTML = "";
  pedidos.forEach(p => {
    const div = document.createElement("div");
    div.classList.add("pedido-card");
    div.innerHTML = `
      <h3>Pedido #${p.id}</h3>
      <p><b>Cliente:</b> ${p.cliente}</p>
      <p><b>Itens:</b> ${p.itens.join(", ")}</p>
      <p><b>Total:</b> R$ ${p.total.toFixed(2)}</p>
      <p><b>Pagamento:</b> ${p.pagamento}</p>
      <p><b>Status:</b> ${p.status}</p>
    `;
    lista.appendChild(div);
  });
}

// Formulário de produto
document.getElementById("formProduto").addEventListener("submit", e => {
  e.preventDefault();
  const nome = document.getElementById("nome").value;
  const preco = parseFloat(document.getElementById("preco").value);
  const img = document.getElementById("img").value;

  produtos.push({ nome, preco, img });
  localStorage.setItem("produtos", JSON.stringify(produtos));
  renderizarProdutos();
  atualizarEstatisticas();
  e.target.reset();
});

// Editar produto
function editarProduto(index) {
  const novoNome = prompt("Novo nome:", produtos[index].nome);
  const novoPreco = parseFloat(prompt("Novo preço:", produtos[index].preco));
  const novaImg = prompt("Nova URL da imagem:", produtos[index].img);

  produtos[index] = { nome: novoNome, preco: novoPreco, img: novaImg };
  localStorage.setItem("produtos", JSON.stringify(produtos));
  renderizarProdutos();
  atualizarEstatisticas();
}

// Remover produto
function removerProduto(index) {
  if (confirm("Deseja remover este produto?")) {
    produtos.splice(index, 1);
    localStorage.setItem("produtos", JSON.stringify(produtos));
    renderizarProdutos();
    atualizarEstatisticas();
  }
}

// Inicialização
document.addEventListener("DOMContentLoaded", () => {
  renderizarProdutos();
  renderizarPedidos();
  atualizarEstatisticas();
});
