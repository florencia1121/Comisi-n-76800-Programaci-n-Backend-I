import express from 'express';
import { engine } from 'express-handlebars';
import { createServer } from 'http';
import { Server } from 'socket.io';
import path from 'path';
import { fileURLToPath } from 'url';
import productsRouter from './routes/products.router.js';
import cartsRouter from './routes/carts.router.js';
import viewsRouter from './routes/views.router.js';
import { ProductManager } from './managers/ProductManager.js';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = 8080;

// Crear servidor HTTP y socket.io
const httpServer = createServer(app);
const io = new Server(httpServer, {
  cors: {
    origin: '*',
    methods: ['GET', 'POST']
  }
});

// Inicializar ProductManager
const productManager = new ProductManager(path.join(__dirname, '../data/products.json'));

// Configurar Handlebars
app.engine('handlebars', engine());
app.set('view engine', 'handlebars');
app.set('views', './src/views');

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static('public'));

app.use((req, res, next) => {
  res.header('Access-Control-Allow-Origin', '*');
  res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE');
  res.header('Access-Control-Allow-Headers', 'Content-Type');
  next();
});

// Pasar io a los request handlers
app.use((req, res, next) => {
  req.io = io;
  next();
});

// Routers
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

// Configurar socket.io
io.on('connection', (socket) => {
  console.log(`Cliente conectado: ${socket.id}`);

  // Manejar carga de productos iniciales
  socket.on('loadProducts', async () => {
    try {
      const products = await productManager.getProducts();
      socket.emit('updateProducts', products);
    } catch (error) {
      console.error('Error al cargar productos:', error);
      socket.emit('error', 'Error al cargar productos');
    }
  });

  // Manejar creación de productos
  socket.on('createProduct', async (productData) => {
    try {
      const newProduct = await productManager.addProduct(productData);
      const products = await productManager.getProducts();
      io.emit('updateProducts', products);
      io.emit('productAdded', newProduct);
    } catch (error) {
      console.error('Error al crear producto:', error);
      socket.emit('error', error.message);
    }
  });

  // Manejar eliminación de productos
  socket.on('deleteProduct', async (productId) => {
    try {
      const deletedProduct = await productManager.deleteProduct(productId);
      const products = await productManager.getProducts();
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

httpServer.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
});
