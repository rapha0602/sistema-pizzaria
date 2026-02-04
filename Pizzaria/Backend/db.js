const sqlite3 = require('sqlite3').verbose();
const path = require('path');

// Caminho para o banco de dados
const dbPath = path.resolve(__dirname, 'pizzaria.db');

// Cria e exporta a conexão com o banco
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error('Erro ao conectar no banco de dados:', err.message);
  } else {
    console.log('Conectado ao banco de dados SQLite.');

    // Tabela de pedidos
    db.run(`
      CREATE TABLE IF NOT EXISTS pedidos (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        usuario_id INTEGER,
        itens TEXT,
        total REAL,
        endereco TEXT,
        status TEXT DEFAULT 'Em preparo'
      )
    `, (err) => {
      if (err) {
        console.error('Erro ao criar tabela de pedidos:', err.message);
      } else {
        console.log('Tabela "pedidos" verificada/criada com sucesso.');
      }
    });

    // Tabela de usuários
    db.run(`
      CREATE TABLE IF NOT EXISTS usuarios (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        nome TEXT,
        email TEXT UNIQUE,
        senha TEXT
      )
    `, (err) => {
      if (err) {
        console.error('Erro ao criar tabela de usuários:', err.message);
      } else {
        console.log('Tabela "usuarios" verificada/criada com sucesso.');
      }
    });
  }
});

module.exports = db;
