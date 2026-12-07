const mongoose = require('mongoose');

const pedidoSchema = new mongoose.Schema({
  cliente: { type: String, required: true },
  itens: [
    {
      nome: String,
      preco: Number,
      qtd: Number
    }
  ],
  total: Number,
  status: { type: String, default: 'Recebido' }, // Recebido -> Preparando -> Pronto
  criadoEm: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Pedido', pedidoSchema);
