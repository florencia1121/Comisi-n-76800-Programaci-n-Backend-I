# Ejemplos de Peticiones HTTP

## PRODUCTOS

### 1. Crear Producto
**POST** http://localhost:8080/api/products
```json
{
  "title": "iPhone 15 Pro",
  "description": "Smartphone de última generación con chip A17 Pro",
  "code": "IPHONE15PRO",
  "price": 1299,
  "status": true,
  "stock": 25,
  "category": "Smartphones",
  "thumbnails": ["iphone15-1.jpg", "iphone15-2.jpg"]
}
```

### 2. Crear otro Producto
**POST** http://localhost:8080/api/products
```json
{
  "title": "MacBook Pro 16",
  "description": "Laptop profesional con chip M3 Max",
  "code": "MBP16M3",
  "price": 2499,
  "status": true,
  "stock": 15,
  "category": "Laptops",
  "thumbnails": ["macbook-1.jpg"]
}
```

### 3. Listar todos los productos
**GET** http://localhost:8080/api/products

### 4. Obtener un producto específico
**GET** http://localhost:8080/api/products/1

### 5. Actualizar un producto
**PUT** http://localhost:8080/api/products/1
```json
{
  "price": 1199,
  "stock": 30
}
```

### 6. Eliminar un producto
**DELETE** http://localhost:8080/api/products/1

---

## CARRITOS

### 1. Crear un carrito nuevo
**POST** http://localhost:8080/api/carts

### 2. Ver productos de un carrito
**GET** http://localhost:8080/api/carts/1

### 3. Agregar producto al carrito
**POST** http://localhost:8080/api/carts/1/product/1

### 4. Agregar otro producto al carrito
**POST** http://localhost:8080/api/carts/1/product/2

### 5. Agregar mismo producto nuevamente (incrementa cantidad)
**POST** http://localhost:8080/api/carts/1/product/1

### 6. Ver carrito actualizado
**GET** http://localhost:8080/api/carts/1
