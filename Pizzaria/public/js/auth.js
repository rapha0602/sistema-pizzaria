// === LOGIN ===
const loginForm = document.getElementById('form-login');
if (loginForm) {
  loginForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const email = document.getElementById('login-email').value;
    const senha = document.getElementById('login-senha').value;

    fetch('/usuarios/login', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, senha })
    })
      .then(res => res.json())
      .then(data => {
        if (data.id) {
          localStorage.setItem('usuario_id', data.id);
          localStorage.setItem('usuario_nome', data.nome);
          document.getElementById('resposta-login').textContent = `Bem-vindo, ${data.nome}! Redirecionando...`;
          setTimeout(() => {
            window.location.href = 'index.html';
          }, 1500);
        } else {
          document.getElementById('resposta-login').textContent = data.message || 'Login inválido';
        }
      })
      .catch(() => {
        document.getElementById('resposta-login').textContent = 'Erro ao fazer login.';
      });
  });
}

// === CADASTRO ===
const cadastroForm = document.getElementById('form-cadastro');
if (cadastroForm) {
  cadastroForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const senha = document.getElementById('senha').value;

    fetch('/usuarios/cadastro', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nome, email, senha })
    })
      .then(res => res.json())
      .then(data => {
        if (data.id) {
          // Limpa qualquer login anterior
          localStorage.removeItem('usuario_id');
          localStorage.removeItem('usuario_nome');

          // Exibe mensagem e redireciona
          document.getElementById('resposta-cadastro').textContent = 'Cadastro realizado com sucesso!';
          setTimeout(() => {
            window.location.href = 'login.html';
          }, 1500);
        } else {
          document.getElementById('resposta-cadastro').textContent = data.message;
        }
      })
      .catch(() => {
        document.getElementById('resposta-cadastro').textContent = 'Erro ao cadastrar.';
      });
  });
}
