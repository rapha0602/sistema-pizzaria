let carrinho = JSON.parse(localStorage.getItem('carrinho')) || [];
const container = document.getElementById('itens-carrinho');
const totalEl = document.getElementById('total');
const resposta = document.getElementById('resposta');

function atualizarCarrinho() {
  container.innerHTML = '';
  totalEl.textContent = '0';
  let total = 0;

  if (carrinho.length === 0) {
    container.innerHTML = `
  <div class="mensagem-vazia">
    <p>🛒 Seu carrinho está vazio.</p>
  </div>
`;

    document.getElementById('finalizar-pedido').style.display = 'none';
    document.getElementById('limpar-carrinho').style.display = 'none';
  } else {
    carrinho.forEach((item, index) => {
      const div = document.createElement('div');
      div.classList.add('card-produto');
      div.innerHTML = `
        <img src="${item.imagem}" alt="${item.nome}" class="produto-icon"/>
        <div class="produto-info">
          <h3>${item.nome}</h3>
          <p class="descricao">Item adicionado ao seu pedido.</p>
          <p class="preco">R$ ${item.preco.toFixed(2)}</p>
        </div>
        <button class="remover-item" onclick="removerItem(${index})">🗑</button>
      `;
      container.appendChild(div);
      total += item.preco;
    });

    totalEl.textContent = total.toFixed(2);
    document.getElementById('finalizar-pedido').style.display = 'inline-block';
    document.getElementById('limpar-carrinho').style.display = 'inline-block';
  }

  const contador = document.getElementById('contador-carrinho');
  if (contador) contador.textContent = carrinho.length;
}

function removerItem(index) {
  carrinho.splice(index, 1);
  localStorage.setItem('carrinho', JSON.stringify(carrinho));
  atualizarCarrinho();
}

function limparCarrinho() {
  carrinho = [];
  localStorage.removeItem('carrinho');
  atualizarCarrinho();
}

document.getElementById('finalizar-pedido').addEventListener('click', () => {
  const endereco = prompt("Digite seu endereço para entrega:");
  const total = parseFloat(totalEl.textContent);
  const usuarioId = localStorage.getItem('usuario_id');

  if (!usuarioId) {
    alert('Você precisa estar logado para finalizar o pedido.');
    window.location.href = 'login.html';
    return;
  }

  if (!endereco || endereco.trim() === '') {
    alert('Endereço é obrigatório.');
    return;
  }

  console.log({
    usuario_id: parseInt(usuarioId),
    itens: carrinho,
    total,
    endereco
  });

  fetch('/pedidos', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      usuario_id: usuarioId,
      itens: carrinho,
      total,
      endereco
    })
  })
    .then(res => res.json())
    .then(data => {
      if (!data.id) {
        resposta.textContent = 'Erro ao criar pedido.';
        return;
      }
      resposta.innerHTML = '<div class="mensagem-sucesso">✅ Pedido enviado com sucesso!</div>';

      limparCarrinho();
      document.getElementById('finalizar-pedido').disabled = true;
    })
    .catch(err => {
      console.error('Erro ao enviar pedido:', err);
      resposta.textContent = 'Erro ao enviar pedido.';
    });
});

document.getElementById('limpar-carrinho').addEventListener('click', limparCarrinho);

document.addEventListener('DOMContentLoaded', atualizarCarrinho);
