const express = require('express');
const router = express.Router();
const db = require('../db');

// Cadastro
router.post('/cadastro', (req, res) => {
  const { nome, email, senha } = req.body;

  if (!nome || !email || !senha) {
    return res.status(400).json({ message: 'Campos obrigatórios faltando.' });
  }

  const sql = `INSERT INTO usuarios (nome, email, senha) VALUES (?, ?, ?)`;
  db.run(sql, [nome, email, senha], function (err) {
    if (err) {
      console.error(err.message);
      return res.status(500).json({ message: 'Erro ao cadastrar usuário.' });
    }
    res.status(201).json({ id: this.lastID });
  });
});

// Login
router.post('/login', (req, res) => {
  const { email, senha } = req.body;

  db.get(`SELECT * FROM usuarios WHERE email = ? AND senha = ?`, [email, senha], (err, row) => {
    if (err) {
        console.error('Erro ao cadastrar usuário:', err.message);
        
        if (err.message.includes('UNIQUE')) {
          return res.status(400).json({ message: 'Este e-mail já está cadastrado.' });
        }
      
        return res.status(500).json({ message: 'Erro no banco de dados: ' + err.message });
      }
      
      

    if (!row) {
      return res.status(401).json({ message: 'Credenciais inválidas.' });
    }

    res.json({ id: row.id, nome: row.nome });
  });
});

module.exports = router;
