// Produtos mockados (você pode depois carregar de um JSON)
const produtos = [
  { nome: "Burger de Casa", preco: "21.90", img: "images/logo.png" },
  { nome: "Burger Especial", preco: "29.90", img: "images/logo.png" },
  { nome: "Cheddar Bacon", preco: "27.50", img: "images/logo.png" },
  { nome: "Smash Clássico", preco: "22.90", img: "images/logo.png" }
];

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("produtos");
  
  produtos.forEach(p => {
    const card = document.createElement("div");
    card.classList.add("card");
    card.innerHTML = `
      <img src="${p.img}" alt="${p.nome}">
      <h3>${p.nome}</h3>
      <p>R$ ${p.preco}</p>
      <button class="btn-add">Adicionar</button>
    `;
    container.appendChild(card);
  });
});
