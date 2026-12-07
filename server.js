require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');

const Produto = require('./models/Produto');
const Pedido = require('./models/Pedido');

const app = express();
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// ---------- PRODUTOS ----------

// listar cardápio
app.get('/api/produtos', async (req, res) => {
  try {
    const produtos = await Produto.find().sort({ categoria: 1, nome: 1 });
    res.json(produtos);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao buscar produtos' });
  }
});

// cadastrar produto
app.post('/api/produtos', async (req, res) => {
  try {
    const { nome, preco, categoria, emoji } = req.body;
    if (!nome || preco === undefined) {
      return res.status(400).json({ erro: 'Nome e preço são obrigatórios' });
    }
    const produto = await Produto.create({ nome, preco, categoria, emoji });
    res.status(201).json(produto);
  } catch (err) {
    res.status(400).json({ erro: 'Dados inválidos' });
  }
});

// remover produto
app.delete('/api/produtos/:id', async (req, res) => {
  try {
    await Produto.findByIdAndDelete(req.params.id);
    res.json({ ok: true });
  } catch (err) {
    res.status(400).json({ erro: 'ID inválido' });
  }
});

// ---------- PEDIDOS ----------

// listar pedidos (mais recentes primeiro)
app.get('/api/pedidos', async (req, res) => {
  try {
    const pedidos = await Pedido.find().sort({ criadoEm: -1 });
    res.json(pedidos);
  } catch (err) {
    res.status(500).json({ erro: 'Erro ao buscar pedidos' });
  }
});

// criar pedido: o front manda { cliente, itens: [{ id, qtd }] }
// o preço é calculado aqui no servidor, pegando do banco
app.post('/api/pedidos', async (req, res) => {
  try {
    const { cliente, itens } = req.body;
    if (!cliente || !itens || itens.length === 0) {
      return res.status(400).json({ erro: 'Informe o nome e ao menos um item' });
    }

    let total = 0;
    const itensPedido = [];

    for (const item of itens) {
      const produto = await Produto.findById(item.id);
      if (!produto) {
        return res.status(400).json({ erro: 'Produto não encontrado' });
      }
      const qtd = Number(item.qtd) || 1;
      total += produto.preco * qtd;
      itensPedido.push({ nome: produto.nome, preco: produto.preco, qtd });
    }

    const pedido = await Pedido.create({ cliente, itens: itensPedido, total });
    res.status(201).json(pedido);
  } catch (err) {
    res.status(400).json({ erro: 'Não foi possível criar o pedido' });
  }
});

// atualizar status do pedido
app.patch('/api/pedidos/:id', async (req, res) => {
  try {
    const pedido = await Pedido.findByIdAndUpdate(
      req.params.id,
      { status: req.body.status },
      { new: true }
    );
    res.json(pedido);
  } catch (err) {
    res.status(400).json({ erro: 'Não foi possível atualizar' });
  }
});

// ---------- INICIAR ----------

const PORT = process.env.PORT || 3000;

mongoose
  .connect(process.env.MONGO_URI)
  .then(() => {
    console.log('Conectado ao MongoDB');
    app.listen(PORT, () => console.log(`Servidor em http://localhost:${PORT}`));
  })
  .catch((err) => {
    console.error('Erro ao conectar no MongoDB:', err.message);
  });
