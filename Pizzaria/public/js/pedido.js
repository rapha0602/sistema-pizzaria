document.getElementById('pedido-form').addEventListener('submit', function (e) {
    e.preventDefault();
  
    const nome = document.getElementById('nome').value;
    const endereco = document.getElementById('endereco').value;
    const itens = document.getElementById('itens').value;
    const total = parseFloat(document.getElementById('total').value);
  
    fetch('/pedidos', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ nome, endereco, itens, total })
    })
      .then(response => response.json())
      .then(data => {
        document.getElementById('resposta').textContent = 'Pedido enviado com sucesso!';
        console.log('Resposta:', data);
      })
      .catch(error => {
        document.getElementById('resposta').textContent = 'Erro ao enviar o pedido.';
        console.error('Erro:', error);
      });
  });
  