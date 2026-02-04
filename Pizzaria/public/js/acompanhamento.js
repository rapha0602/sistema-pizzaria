document.addEventListener('DOMContentLoaded', () => {
  const container = document.getElementById('lista-pedidos');
  const usuarioId = localStorage.getItem('usuario_id');

  if (!usuarioId) {
    container.innerHTML = '<p style="color: red;">Você precisa estar logado para ver seus pedidos.</p>';
    return;
  }

  fetch(`/pedidos/${usuarioId}`)
    .then(res => res.json())
    .then(pedidos => {
      if (!pedidos || pedidos.length === 0) {
        container.innerHTML = '<p style="color: white;">Nenhum pedido encontrado.</p>';
        return;
      }

      pedidos.forEach(pedido => {
        const card = document.createElement('div');
        card.style = "border: 1px solid #fff; margin: 10px; padding: 15px; color: #fff; background-color: #333; border-radius: 8px;";
        card.innerHTML = `
          <h3 style="margin-bottom: 6px;">Pedido #${pedido.id}</h3>
          <p><strong>Status:</strong> ${pedido.status}</p>
          <p><strong>Total:</strong> R$ ${pedido.total.toFixed(2)}</p>
          <p><strong>Endereço:</strong> ${pedido.endereco}</p>
          <p><strong>Itens:</strong> ${formatarItens(pedido.itens)}</p>
        `;
        container.appendChild(card);
      });
    })
    .catch(err => {
      console.error('Erro ao buscar pedidos:', err);
      container.innerHTML = '<p style="color: red;">Erro ao carregar pedidos.</p>';
    });
});

function formatarItens(itensJson) {
  try {
    const itens = JSON.parse(itensJson);
    return itens.map(item => item.nome).join(', ');
  } catch (e) {
    console.error('Erro ao ler itens do pedido:', e);
    return 'Itens não disponíveis';
  }
}
