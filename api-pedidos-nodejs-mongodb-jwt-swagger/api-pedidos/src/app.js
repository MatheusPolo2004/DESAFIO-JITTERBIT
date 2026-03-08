const express = require('express');
const cors = require('cors');
const morgan = require('morgan');
const authRoutes = require('./routes/authRoutes');
const orderRoutes = require('./routes/orderRoutes');
const swaggerDocs = require('./docs/swagger');
const errorMiddleware = require('./middlewares/errorMiddleware');
const notFoundMiddleware = require('./middlewares/notFoundMiddleware');

const app = express();

app.use(cors());
app.use(express.json());
app.use(morgan('dev'));

app.get('/', (req, res) => {
  res.status(200).json({
    message: 'API de pedidos online.',
    docs: 'http://localhost:3000/api-docs'
  });
});

app.use('/auth', authRoutes);
app.use('/order', orderRoutes);

swaggerDocs(app);

app.use(notFoundMiddleware);
app.use(errorMiddleware);

module.exports = app;
