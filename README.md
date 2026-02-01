# Servidor E-commerce API

Proyecto de servidor Node.js con Express para gestionar productos y carritos de compra.

## Instalación

1. Instalar dependencias:
```bash
npm install
```

## Ejecución

Para iniciar el servidor:
```bash
npm start
```

El servidor se ejecutará en `http://localhost:8080`

## Endpoints

### Productos (`/api/products`)

- **GET /api/products/** - Lista todos los productos
- **GET /api/products/:pid** - Obtiene un producto por ID
- **POST /api/products/** - Crea un nuevo producto
  ```json
  {
    "title": "Producto ejemplo",
    "description": "Descripción del producto",
    "code": "ABC123",
    "price": 100,
    "status": true,
    "stock": 50,
    "category": "Categoría",
    "thumbnails": ["imagen1.jpg", "imagen2.jpg"]
  }
  ```
- **PUT /api/products/:pid** - Actualiza un producto (no se puede actualizar el ID)
- **DELETE /api/products/:pid** - Elimina un producto

### Carritos (`/api/carts`)

- **POST /api/carts/** - Crea un nuevo carrito vacío
- **GET /api/carts/:cid** - Lista los productos de un carrito
- **POST /api/carts/:cid/product/:pid** - Agrega un producto al carrito (incrementa cantidad si ya existe)

## Estructura del Proyecto

```
├── src/
│   ├── app.js                      # Archivo principal del servidor
│   ├── managers/
│   │   ├── ProductManager.js       # Gestor de productos
│   │   └── CartManager.js          # Gestor de carritos
│   └── routes/
│       ├── products.router.js      # Rutas de productos
│       └── carts.router.js         # Rutas de carritos
├── data/
│   ├── products.json               # Almacenamiento de productos
│   └── carts.json                  # Almacenamiento de carritos
├── package.json
└── .gitignore
```

## Persistencia

Los datos se almacenan en archivos JSON:
- `data/products.json` - Productos
- `data/carts.json` - Carritos

## Pruebas

Puedes probar los endpoints utilizando Postman, Thunder Client o cualquier cliente HTTP de tu preferencia.

### Ejemplo de flujo:

1. Crear un producto:
   ```
   POST http://localhost:8080/api/products
   ```

2. Listar productos:
   ```
   GET http://localhost:8080/api/products
   ```

3. Crear un carrito:
   ```
   POST http://localhost:8080/api/carts
   ```

4. Agregar producto al carrito:
   ```
   POST http://localhost:8080/api/carts/1/product/1
   ```

5. Ver carrito:
   ```
   GET http://localhost:8080/api/carts/1
   ```
