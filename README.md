# Lanchonete do Zé

Projeto simples com Node.js, Express e MongoDB (Mongoose).

## Como rodar

1. Instale o Node.js (https://nodejs.org) e o MongoDB Community (ou crie um cluster grátis no Atlas).
2. Na pasta do projeto: `npm install`
3. Confira a variável `MONGO_URI` no arquivo `.env`.
4. Crie o cardápio inicial: `npm run seed`
5. Inicie o servidor: `npm start`
6. Abra http://localhost:3000

## Rotas da API

| Método | Rota                | O que faz                  |
|--------|---------------------|----------------------------|
| GET    | /api/produtos       | Lista o cardápio           |
| POST   | /api/produtos       | Cadastra um produto        |
| DELETE | /api/produtos/:id   | Remove um produto          |
| GET    | /api/pedidos        | Lista os pedidos           |
| POST   | /api/pedidos        | Cria um pedido             |
| PATCH  | /api/pedidos/:id    | Atualiza o status          |
