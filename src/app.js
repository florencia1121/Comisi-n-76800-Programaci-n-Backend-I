import express from 'express';
import { engine } from 'express-handlebars';
import { createServer } from 'http';
import { Server } from 'socket.io';
import productsRouter from './routes/products.router.js';
import cartsRouter from './routes/carts.router.js';
import viewsRouter from './routes/views.router.js';
import { ProductManager } from './managers/ProductManager.js';
import { connectDB } from './config/database.js';

const app = express();
const PORT = 8080;

const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

const productManager = new ProductManager();

app.engine(
  'handlebars',
  engine({
    helpers: {
      eq: (a, b) => a === b,
      multiply: (a, b) => Number(a) * Number(b)
    }
  })
);
app.set('view engine', 'handlebars');
app.set('views', './src/views');

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

app.use((req, res, next) => {
  req.io = io;
  next();
});

app.use('/api/products', productsRouter);
app.use('/api/carts', cartsRouter);
app.use('/', viewsRouter);

app.get('/api', (req, res) => {
  res.json({ 
    message: 'Servidor de E-commerce API',
    endpoints: {
      products: '/api/products',
      carts: '/api/carts',
      views: '/'
    }
  });
});

io.on('connection', (socket) => {
  console.log(`Cliente conectado: ${socket.id}`);

  socket.on('loadProducts', async () => {
    try {
      const products = await productManager.getAllProducts();
      socket.emit('updateProducts', products);
    } catch (error) {
      console.error('Error al cargar productos:', error);
      socket.emit('error', 'Error al cargar productos');
    }
  });

  socket.on('createProduct', async (productData) => {
    try {
      const newProduct = await productManager.addProduct(productData);
      const products = await productManager.getAllProducts();
      io.emit('updateProducts', products);
      io.emit('productAdded', newProduct);
    } catch (error) {
      console.error('Error al crear producto:', error);
      socket.emit('error', error.message);
    }
  });

  socket.on('deleteProduct', async (productId) => {
    try {
      const deletedProduct = await productManager.deleteProduct(productId);
      const products = await productManager.getAllProducts();
      io.emit('updateProducts', products);
      io.emit('productDeleted', deletedProduct);
    } catch (error) {
      console.error('Error al eliminar producto:', error);
      socket.emit('error', error.message);
    }
  });

  socket.on('disconnect', () => {
    console.log(`Cliente desconectado: ${socket.id}`);
  });
});

connectDB()
  .then(() => {
    httpServer.listen(PORT, () => {
      console.log(`Servidor corriendo en http://localhost:${PORT}`);
    });
  })
  .catch((error) => {
    console.error('Error al conectar MongoDB:', error.message);
    process.exit(1);
  });
