const express = require('express');
const router = express.Router();
const db = require('../db');

// Criar um novo pedido
router.post('/', (req, res) => {
  const { usuario_id, itens, total, endereco } = req.body;

  // Validação básica
  if (!usuario_id || !itens || !total || !endereco) {
    return res.status(400).json({ message: 'Dados incompletos para criar pedido.' });
  }

  const sql = `
    INSERT INTO pedidos (usuario_id, itens, total, endereco, status)
    VALUES (?, ?, ?, ?, 'Em preparo')
  `;

  db.run(
    sql,
    [usuario_id, JSON.stringify(itens), total, endereco],
    function (err) {
      if (err) {
        console.error('Erro ao inserir pedido:', err.message);
        return res.status(500).json({ message: 'Erro ao criar pedido' });
      }

      res.status(201).json({ id: this.lastID });
    }
  );
});

// Listar pedidos de um usuário
router.get('/:usuarioId', (req, res) => {
  const usuarioId = req.params.usuarioId;

  db.all('SELECT * FROM pedidos WHERE usuario_id = ?', [usuarioId], (err, rows) => {
    if (err) {
      console.error('Erro ao buscar pedidos:', err.message);
      return res.status(500).json({ message: 'Erro ao buscar pedidos' });
    }

    res.json(rows);
  });
});

module.exports = router;
