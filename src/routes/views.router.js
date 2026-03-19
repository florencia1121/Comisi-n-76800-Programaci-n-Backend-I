import express from 'express';
import { ProductManager } from '../managers/ProductManager.js';
import CartManager from '../managers/CartManager.js';

const router = express.Router();

const productManager = new ProductManager();
const cartManager = new CartManager();

function mapPaginationToView(paginated, basePath, query) {
  const paramsForPage = (targetPage) => {
    const params = new URLSearchParams();
    params.set('page', String(targetPage));

    if (query.limit) {
      params.set('limit', query.limit);
    }

    if (query.sort) {
      params.set('sort', query.sort);
    }

    if (query.query) {
      params.set('query', query.query);
    }

    return `${basePath}?${params.toString()}`;
  };

  return {
    hasPrevPage: paginated.hasPrevPage,
    hasNextPage: paginated.hasNextPage,
    prevLink: paginated.hasPrevPage ? paramsForPage(paginated.prevPage) : null,
    nextLink: paginated.hasNextPage ? paramsForPage(paginated.nextPage) : null,
    page: paginated.page,
    totalPages: paginated.totalPages
  };
}

router.get('/', async (req, res) => {
  try {
    res.redirect('/products');
  } catch (error) {
    console.error('Error al obtener productos:', error);
    res.status(500).json({ status: 'error', message: 'Error al redirigir a productos' });
  }
});

router.get('/products', async (req, res) => {
  try {
    const { limit = 10, page = 1, sort, query } = req.query;
    const result = await productManager.getProducts({ limit, page, sort, query });

    res.render('index', {
      title: 'Catalogo de Productos',
      products: result.docs,
      pagination: mapPaginationToView(result, '/products', req.query),
      filters: {
        limit: Number(limit) || 10,
        page: Number(page) || 1,
        sort: sort || '',
        query: query || ''
      }
    });
  } catch (error) {
    console.error('Error al obtener productos:', error);
    res.status(500).json({ status: 'error', message: 'Error al obtener productos' });
  }
});

router.get('/productos', (req, res) => {
  res.redirect('/products');
});

router.get('/products.', (req, res) => {
  res.redirect('/products');
});

router.get('/products/:pid', async (req, res) => {
  try {
    const product = await productManager.getProductById(req.params.pid);

    if (!product) {
      return res.status(404).json({ status: 'error', message: 'Producto no encontrado' });
    }

    res.render('productDetail', {
      title: product.title,
      product
    });
  } catch (error) {
    console.error('Error al obtener detalle del producto:', error);
    res.status(500).json({ status: 'error', message: 'Error al obtener detalle del producto' });
  }
});

router.get('/carts/:cid', async (req, res) => {
  try {
    const cart = await cartManager.getCartById(req.params.cid);

    if (!cart) {
      return res.status(404).json({ status: 'error', message: 'Carrito no encontrado' });
    }

    res.render('cart', {
      title: `Carrito ${req.params.cid}`,
      cart
    });
  } catch (error) {
    console.error('Error al obtener carrito:', error);
    res.status(500).json({ status: 'error', message: 'Error al obtener carrito' });
  }
});

router.get('/realtimeproducts', async (req, res) => {
  try {
    res.render('realTimeProducts');
  } catch (error) {
    console.error('Error al cargar realTimeProducts:', error);
    res.status(500).render('error', { error: 'Error al cargar la página' });
  }
});

export default router;
