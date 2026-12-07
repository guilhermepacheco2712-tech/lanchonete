// Popula o banco com o cardápio inicial. Rode com: npm run seed
require('dotenv').config();
const mongoose = require('mongoose');
const Produto = require('./models/Produto');

const cardapio = [
  { nome: 'X-Burger', preco: 18.0, categoria: 'Lanches', emoji: '🍔' },
  { nome: 'X-Bacon', preco: 22.0, categoria: 'Lanches', emoji: '🥓' },
  { nome: 'Cachorro-quente', preco: 14.0, categoria: 'Lanches', emoji: '🌭' },
  { nome: 'Batata frita', preco: 16.0, categoria: 'Porções', emoji: '🍟' },
  { nome: 'Pastel de queijo', preco: 9.0, categoria: 'Porções', emoji: '🥟' },
  { nome: 'Refrigerante lata', preco: 6.0, categoria: 'Bebidas', emoji: '🥤' },
  { nome: 'Suco natural', preco: 8.0, categoria: 'Bebidas', emoji: '🍊' },
  { nome: 'Milkshake', preco: 15.0, categoria: 'Bebidas', emoji: '🥛' },
  { nome: 'Sorvete', preco: 10.0, categoria: 'Sobremesas', emoji: '🍨' }
];

async function rodar() {
  await mongoose.connect(process.env.MONGO_URI);
  await Produto.deleteMany({});
  await Produto.insertMany(cardapio);
  console.log('Cardápio criado com', cardapio.length, 'produtos');
  await mongoose.disconnect();
}

rodar().catch((err) => {
  console.error(err.message);
  process.exit(1);
});
