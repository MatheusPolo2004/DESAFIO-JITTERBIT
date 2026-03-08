# API de Pedidos

API RESTful desenvolvida em Node.js para criação, consulta, listagem, atualização e remoção de pedidos, com persistência em MongoDB, autenticação JWT e documentação Swagger.

## Tecnologias
- Node.js
- Express
- MongoDB
- Mongoose
- JWT
- Swagger
- Express Validator

## Como executar

```bash
npm install
cp .env.example .env
npm run dev
```

## Endpoints

### Autenticação
- `POST /auth/register`
- `POST /auth/login`

### Pedidos
- `POST /order`
- `GET /order/:orderId`
- `GET /order/list`
- `PUT /order/:orderId`
- `DELETE /order/:orderId`

## Exemplo de body para criar pedido

```json
{
  "numeroPedido": "v10089015vdb-01",
  "valorTotal": 10000,
  "dataCriacao": "2023-07-19T12:24:11.529Z",
  "items": [
    {
      "idItem": 2434,
      "quantidadeItem": 1,
      "valorItem": 1000
    }
  ]
}
```

## Mapeamento salvo no banco

```json
{
  "orderId": "v10089015vdb-01",
  "value": 10000,
  "creationDate": "2023-07-19T12:24:11.529Z",
  "items": [
    {
      "productId": 2434,
      "quantity": 1,
      "price": 1000
    }
  ]
}
```

## Fluxo rápido para testar

### 1. Registrar usuário
```bash
curl --location 'http://localhost:3000/auth/register' \
--header 'Content-Type: application/json' \
--data '{
  "name": "Admin",
  "email": "admin@email.com",
  "password": "123456"
}'
```

### 2. Login
```bash
curl --location 'http://localhost:3000/auth/login' \
--header 'Content-Type: application/json' \
--data '{
  "email": "admin@email.com",
  "password": "123456"
}'
```

### 3. Criar pedido
```bash
curl --location 'http://localhost:3000/order' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer SEU_TOKEN' \
--data '{
  "numeroPedido": "v10089015vdb-01",
  "valorTotal": 10000,
  "dataCriacao": "2023-07-19T12:24:11.529Z",
  "items": [
    {
      "idItem": 2434,
      "quantidadeItem": 1,
      "valorItem": 1000
    }
  ]
}'
```

### 4. Buscar pedido
```bash
curl --location 'http://localhost:3000/order/v10089015vdb-01' \
--header 'Authorization: Bearer SEU_TOKEN'
```

### 5. Listar pedidos
```bash
curl --location 'http://localhost:3000/order/list' \
--header 'Authorization: Bearer SEU_TOKEN'
```

### 6. Atualizar pedido
```bash
curl --location --request PUT 'http://localhost:3000/order/v10089015vdb-01' \
--header 'Content-Type: application/json' \
--header 'Authorization: Bearer SEU_TOKEN' \
--data '{
  "numeroPedido": "v10089015vdb-01",
  "valorTotal": 15000,
  "dataCriacao": "2023-07-19T12:24:11.529Z",
  "items": [
    {
      "idItem": 2434,
      "quantidadeItem": 2,
      "valorItem": 1500
    }
  ]
}'
```

### 7. Deletar pedido
```bash
curl --location --request DELETE 'http://localhost:3000/order/v10089015vdb-01' \
--header 'Authorization: Bearer SEU_TOKEN'
```

## Observações
- Swagger disponível em `/api-docs`
- MongoDB precisa estar em execução localmente
- Use o arquivo `.env.example` como base para o `.env`
