import express from 'express';
import { ProductManager } from '../managers/ProductManager.js';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const router = express.Router();

// Inicializar ProductManager
const productManager = new ProductManager(path.join(__dirname, '../data/products.json'));

// Ruta para ver todos los productos (home)
router.get('/', async (req, res) => {
  try {
    const products = await productManager.getProducts();
    res.render('home', { products });
  } catch (error) {
    console.error('Error al obtener productos:', error);
    res.status(500).render('error', { error: 'Error al obtener productos' });
  }
});

// Ruta para ver productos en tiempo real
router.get('/realtimeproducts', async (req, res) => {
  try {
    res.render('realTimeProducts');
  } catch (error) {
    console.error('Error al cargar realTimeProducts:', error);
    res.status(500).render('error', { error: 'Error al cargar la página' });
  }
});

export default router;
