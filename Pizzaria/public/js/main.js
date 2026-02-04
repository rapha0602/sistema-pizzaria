// Lista de produtos
const produtos = [
  { id: 1, nome: "Pizza Calabresa", preco: 40, imagem: "https://images.unsplash.com/photo-1628840042765-356cda07504e?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 2, nome: "Pizza Quatro Queijos", preco: 45, imagem: "https://media.istockphoto.com/id/1744442094/pt/foto/pizza-quattro-fromaggi-on-a-wooden-board-four-cheese-pizza-or-quattro-formaggi-pizza-topped.jpg?s=1024x1024&w=is&k=20&c=66Innh66c-kj6IfIznZ_wnkFjH81kRddrbv5-RpyNzs=" },
  { id: 3, nome: "Pizza Portuguesa", preco: 42, imagem: "https://plus.unsplash.com/premium_photo-1667682940111-8b3159089aa1?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 4, nome: "Pizza Frango com Catupiry", preco: 46, imagem: "https://media.istockphoto.com/id/1307252544/pt/foto/brazilian-pizzas.jpg?s=1024x1024&w=is&k=20&c=jBjXj67qBbo_9sxB7katWTM4q5_mVYXEtUU8mt2FP9E=" },
  { id: 5, nome: "Pizza Marguerita", preco: 38, imagem: "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?q=80&w=1469&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 6, nome: "Pizza Bacon", preco: 44, imagem: "https://media.istockphoto.com/id/510105301/pt/foto/pizza-de-p%C3%A3o-%C3%A1zimo.jpg?s=1024x1024&w=is&k=20&c=VRNwVn22saG3juOIbkWe63oNCZQTo7K1jMK-NBO_8JM=" },
  { id: 7, nome: "Pizza Chocolate", preco: 35, imagem: "https://media.istockphoto.com/id/964267588/pt/foto/pizza-de-chocolate.jpg?s=1024x1024&w=is&k=20&c=slqg9NsOfHJ6ANWe2V0NxV2eElg3_rA7iCdPnMy1kUQ=" },
  { id: 8, nome: "Pizza Prestígio", preco: 36, imagem: "https://encrypted-tbn2.gstatic.com/images?q=tbn:ANd9GcQHIlkvOsbOH63oqYI2Rt6a0JrdAZ2xKrSXGGnean2CmPYENmjO" },
  { id: 9, nome: "Refrigerante Coca-Cola 2L", preco: 10, imagem: "https://images.unsplash.com/photo-1732031750172-1600351813d0?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 10, nome: "Guaraná 2L", preco: 9, imagem: "https://obahortifruti.vtexassets.com/arquivos/ids/8446286-800-450?v=638498190550100000&width=800&height=450&aspect=true" },
  { id: 11, nome: "Suco Natural", preco: 7, imagem: "https://plus.unsplash.com/premium_photo-1676642616655-a8c63d9a5487?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 12, nome: "Doce de Leite", preco: 8, imagem: "https://images.unsplash.com/photo-1611755245722-4de68826dc6f?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 13, nome: "Brownie", preco: 10, imagem: "https://media.istockphoto.com/id/1266242555/pt/foto/homemade-chocolate-brownie-on-a-rustic-wooden-table.jpg?s=2048x2048&w=is&k=20&c=6ql1Gj11-q_ZE0PRxLgKtyqBzsuKoJXkwUsFnSCvjNI=" },
  { id: 14, nome: "Sorvete", preco: 12, imagem: "https://images.unsplash.com/photo-1497034825429-c343d7c6a68f?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 15, nome: "Pizza Vegetariana", preco: 40, imagem: "https://images.unsplash.com/photo-1585238342024-78d387f4a707?q=80&w=1480&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
  { id: 16, nome: "Pizza Pepperoni", preco: 43, imagem: "https://plus.unsplash.com/premium_photo-1674147605295-53b30e11d8c0?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
];

// Função para renderizar os produtos
function exibirProdutos() {
  const container = document.getElementById('produtos');
  if (!container) return;

  produtos.forEach(produto => {
    const div = document.createElement('div');
    div.classList.add('card-produto');
    div.innerHTML = `
      <img src="${produto.imagem}" alt="${produto.nome}" />
      <div class="produto-info">
        <h3>${produto.nome}</h3>
        <p class="preco">R$ ${produto.preco.toFixed(2)}</p>
        <button onclick="adicionarAoCarrinho(${produto.id})">Adicionar</button>
      </div>
    `;
    container.appendChild(div);
  });
}

// Função para adicionar ao carrinho sem alertas/logs
function adicionarAoCarrinho(id) {
  const produto = produtos.find(p => p.id === id);
  if (!produto) return;

  let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
  carrinho.push(produto);
  localStorage.setItem('carrinho', JSON.stringify(carrinho));

  // Atualizar contador no botão do carrinho
  const contador = document.getElementById('contador-carrinho');
  if (contador) contador.textContent = carrinho.length;
}

// Função para atualizar contador ao carregar
function atualizarContadorCarrinho() {
  const contador = document.getElementById('contador-carrinho');
  if (contador) {
    const carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
    contador.textContent = carrinho.length;
  }
}

document.addEventListener('DOMContentLoaded', () => {
  exibirProdutos();
  atualizarContadorCarrinho();
});
