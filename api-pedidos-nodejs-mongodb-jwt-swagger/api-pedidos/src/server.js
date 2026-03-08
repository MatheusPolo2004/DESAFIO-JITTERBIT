const app = require('./app');
const connectDB = require('./config/db');
const { port } = require('./config/env');

async function startServer() {
  await connectDB();

  app.listen(port, () => {
    console.log(`Servidor rodando em http://localhost:${port}`);
    console.log(`Swagger disponível em http://localhost:${port}/api-docs`);
  });
}

startServer();
