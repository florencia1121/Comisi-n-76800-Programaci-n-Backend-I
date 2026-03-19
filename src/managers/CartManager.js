import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

class CartManager {
  constructor() {
  }

  async getCarts() {
    return Cart.find().populate('products.product').lean();
  }

  async getCartById(id) {
    return Cart.findById(id).populate('products.product').lean();
  }

  async createCart() {
    const newCart = await Cart.create({ products: [] });
    return newCart.toObject();
  }

  async addProductToCart(cartId, productId) {
    const cart = await Cart.findById(cartId);
    if (!cart) {
      throw new Error('Carrito no encontrado');
    }

    const product = await Product.findById(productId).lean();
    if (!product) {
      throw new Error('Producto no encontrado');
    }

    const productIndex = cart.products.findIndex((p) => p.product.toString() === productId.toString());

    if (productIndex !== -1) {
      cart.products[productIndex].quantity += 1;
    } else {
      cart.products.push({
        product: productId,
        quantity: 1
      });
    }

    await cart.save();
    return Cart.findById(cartId).populate('products.product').lean();
  }

  async removeProductFromCart(cartId, productId) {
    const cart = await Cart.findById(cartId);
    if (!cart) {
      throw new Error('Carrito no encontrado');
    }

    const originalLength = cart.products.length;
    cart.products = cart.products.filter((p) => p.product.toString() !== productId.toString());

    if (cart.products.length === originalLength) {
      throw new Error('Producto no encontrado en el carrito');
    }

    await cart.save();
    return Cart.findById(cartId).populate('products.product').lean();
  }

  async updateCartProducts(cartId, products) {
    const cart = await Cart.findById(cartId);
    if (!cart) {
      throw new Error('Carrito no encontrado');
    }

    if (!Array.isArray(products)) {
      throw new Error('products debe ser un arreglo');
    }

    for (const item of products) {
      if (!item.product || item.quantity === undefined) {
        throw new Error('Cada item debe incluir product y quantity');
      }

      const exists = await Product.findById(item.product).lean();
      if (!exists) {
        throw new Error(`Producto no encontrado: ${item.product}`);
      }
    }

    cart.products = products.map((item) => ({
      product: item.product,
      quantity: Number(item.quantity)
    }));

    await cart.save();
    return Cart.findById(cartId).populate('products.product').lean();
  }

  async updateProductQuantity(cartId, productId, quantity) {
    const cart = await Cart.findById(cartId);
    if (!cart) {
      throw new Error('Carrito no encontrado');
    }

    const numericQuantity = Number(quantity);
    if (!Number.isInteger(numericQuantity) || numericQuantity < 1) {
      throw new Error('quantity debe ser un entero mayor o igual a 1');
    }

    const productIndex = cart.products.findIndex((p) => p.product.toString() === productId.toString());
    if (productIndex === -1) {
      throw new Error('Producto no encontrado en el carrito');
    }

    cart.products[productIndex].quantity = numericQuantity;
    await cart.save();

    return Cart.findById(cartId).populate('products.product').lean();
  }

  async clearCart(cartId) {
    const cart = await Cart.findById(cartId);
    if (!cart) {
      throw new Error('Carrito no encontrado');
    }

    cart.products = [];
    await cart.save();
    return Cart.findById(cartId).populate('products.product').lean();
  }
}

export default CartManager;
