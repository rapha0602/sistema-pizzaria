const express = require('express');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Servir arquivos estáticos da pasta 'public'
app.use(express.static(path.join(__dirname, '../public')));

// Conectar banco de dados
const db = require('./db');

// Verificar/criar tabela de pedidos
db.run(`CREATE TABLE IF NOT EXISTS pedidos (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  usuario_id INTEGER,
  itens TEXT,
  total REAL,
  endereco TEXT,
  status TEXT DEFAULT 'Em preparo'
)`);

// Verificar/criar tabela de usuários
db.run(`CREATE TABLE IF NOT EXISTS usuarios (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  nome TEXT,
  email TEXT UNIQUE,
  senha TEXT
)`);

// Rotas
const pedidosRoutes = require('./routes/pedidos');
const usuariosRoutes = require('./routes/usuarios');

app.use('/pedidos', pedidosRoutes);
app.use('/usuarios', usuariosRoutes);

// Rota de teste opcional
app.get('/ping', (req, res) => {
  res.send('Servidor ativo!');
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`Servidor rodando em http://localhost:${PORT}`);
});
