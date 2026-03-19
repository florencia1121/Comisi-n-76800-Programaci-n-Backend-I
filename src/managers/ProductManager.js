import Product from '../models/Product.js';

class ProductManager {
  constructor() {
    this.defaultLimit = 10;
  }

  buildFilter(query) {
    if (!query) {
      return {};
    }

    const value = String(query).trim();
    if (!value) {
      return {};
    }

    const [rawKey, rawVal] = value.split(':');

    if (rawVal !== undefined) {
      const key = rawKey.toLowerCase();
      const normalizedVal = rawVal.trim();

      if (key === 'category') {
        return { category: { $regex: `^${normalizedVal}$`, $options: 'i' } };
      }

      if (key === 'status') {
        return { status: normalizedVal.toLowerCase() === 'true' };
      }

      if (key === 'available' || key === 'disponible' || key === 'stock') {
        return normalizedVal.toLowerCase() === 'true' ? { stock: { $gt: 0 } } : { stock: { $lte: 0 } };
      }
    }

    if (value.toLowerCase() === 'true' || value.toLowerCase() === 'false') {
      return { status: value.toLowerCase() === 'true' };
    }

    if (value.toLowerCase() === 'available' || value.toLowerCase() === 'disponible') {
      return { stock: { $gt: 0 } };
    }

    if (value.toLowerCase() === 'unavailable' || value.toLowerCase() === 'nodisponible') {
      return { stock: { $lte: 0 } };
    }

    return { category: { $regex: `^${value}$`, $options: 'i' } };
  }

  async getProducts(options = {}) {
    const {
      limit = this.defaultLimit,
      page = 1,
      sort,
      query
    } = options;

    const parsedLimit = Number(limit) > 0 ? Number(limit) : this.defaultLimit;
    const parsedPage = Number(page) > 0 ? Number(page) : 1;

    const sortOption = sort === 'asc' || sort === 'desc'
      ? { price: sort === 'asc' ? 1 : -1 }
      : undefined;

    return Product.paginate(this.buildFilter(query), {
      page: parsedPage,
      limit: parsedLimit,
      sort: sortOption,
      lean: true
    });
  }

  async getAllProducts() {
    return Product.find().lean();
  }

  async getProductById(id) {
    const product = await Product.findById(id).lean();
    return product;
  }

  async addProduct(productData) {
    const requiredFields = ['title', 'description', 'code', 'price', 'stock', 'category'];
    for (const field of requiredFields) {
      if (productData[field] === undefined || productData[field] === null || productData[field] === '') {
        throw new Error(`El campo ${field} es obligatorio`);
      }
    }

    const codeExists = await Product.findOne({ code: productData.code }).lean();
    if (codeExists) {
      throw new Error(`Ya existe un producto con el codigo ${productData.code}`);
    }

    const newProduct = await Product.create({
      title: productData.title,
      description: productData.description,
      code: productData.code,
      price: Number(productData.price),
      status: productData.status !== undefined ? productData.status : true,
      stock: Number(productData.stock),
      category: productData.category,
      thumbnails: Array.isArray(productData.thumbnails) ? productData.thumbnails : []
    });

    return newProduct.toObject();
  }

  async updateProduct(id, updateData) {
    const product = await Product.findById(id);
    if (!product) {
      throw new Error('Producto no encontrado');
    }

    delete updateData._id;

    if (updateData.code && updateData.code !== product.code) {
      const codeExists = await Product.findOne({ code: updateData.code }).lean();
      if (codeExists) {
        throw new Error(`Ya existe un producto con el codigo ${updateData.code}`);
      }
    }

    const updatedProduct = await Product.findByIdAndUpdate(
      id,
      {
        ...updateData,
        price: updateData.price !== undefined ? Number(updateData.price) : product.price,
        stock: updateData.stock !== undefined ? Number(updateData.stock) : product.stock
      },
      { new: true, runValidators: true, lean: true }
    );

    return updatedProduct;
  }

  async deleteProduct(id) {
    const deletedProduct = await Product.findByIdAndDelete(id).lean();
    if (!deletedProduct) {
      throw new Error('Producto no encontrado');
    }

    return deletedProduct;
  }
}

export { ProductManager };
export default ProductManager;
