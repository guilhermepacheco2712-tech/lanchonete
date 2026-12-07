const mongoose = require('mongoose');

const produtoSchema = new mongoose.Schema({
  nome: { type: String, required: true },
  preco: { type: Number, required: true, min: 0 },
  categoria: { type: String, default: 'Lanches' },
  emoji: { type: String, default: '🍔' }
});

module.exports = mongoose.model('Produto', produtoSchema);
