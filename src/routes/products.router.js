import { Router } from 'express';
import ProductManager from '../managers/ProductManager.js';

const router = Router();
const productManager = new ProductManager();

function buildPageLink(req, targetPage) {
  const params = new URLSearchParams(req.query);
  params.set('page', String(targetPage));
  return `${req.protocol}://${req.get('host')}${req.baseUrl}?${params.toString()}`;
}

router.get('/', async (req, res) => {
  try {
    const { limit = 10, page = 1, sort, query } = req.query;

    const result = await productManager.getProducts({ limit, page, sort, query });

    res.json({
      status: 'success',
      payload: result.docs,
      totalPages: result.totalPages,
      prevPage: result.prevPage,
      nextPage: result.nextPage,
      page: result.page,
      hasPrevPage: result.hasPrevPage,
      hasNextPage: result.hasNextPage,
      prevLink: result.hasPrevPage ? buildPageLink(req, result.prevPage) : null,
      nextLink: result.hasNextPage ? buildPageLink(req, result.nextPage) : null
    });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

router.get('/:pid', async (req, res) => {
  try {
    const productId = req.params.pid;
    const product = await productManager.getProductById(productId);
    
    if (!product) {
      return res.status(404).json({ status: 'error', message: 'Producto no encontrado' });
    }
    
    res.json({ status: 'success', payload: product });
  } catch (error) {
    res.status(500).json({ status: 'error', message: error.message });
  }
});

router.post('/', async (req, res) => {
  try {
    const newProduct = await productManager.addProduct(req.body);

    const io = req.io;
    const products = await productManager.getAllProducts();
    io.emit('updateProducts', products);
    io.emit('productAdded', newProduct);
    
    res.status(201).json({ status: 'success', payload: newProduct });
  } catch (error) {
    res.status(400).json({ status: 'error', message: error.message });
  }
});

router.put('/:pid', async (req, res) => {
  try {
    const productId = req.params.pid;
    const updatedProduct = await productManager.updateProduct(productId, req.body);
    res.json({ status: 'success', payload: updatedProduct });
  } catch (error) {
    res.status(400).json({ status: 'error', message: error.message });
  }
});

router.delete('/:pid', async (req, res) => {
  try {
    const productId = req.params.pid;
    const deletedProduct = await productManager.deleteProduct(productId);

    const io = req.io;
    const products = await productManager.getAllProducts();
    io.emit('updateProducts', products);
    io.emit('productDeleted', deletedProduct);
    
    res.json({ status: 'success', payload: deletedProduct });
  } catch (error) {
    res.status(404).json({ status: 'error', message: error.message });
  }
});

export default router;
