# Implementación de Websockets y Handlebars - Entrega N° 2

## ✅ Cambios Realizados

### 1. **Instalación de Dependencias**
Se agregaron las siguientes dependencias al proyecto:
- `express-handlebars` ^7.1.2 - Motor de plantillas
- `socket.io` ^4.7.2 - Comunicación en tiempo real

### 2. **Configuración del Servidor (app.js)**
- Integración de `express-handlebars` como motor de vistas
- Configuración de `socket.io` en el servidor HTTP
- Middleware para pasar la instancia de `io` a todos los request handlers
- Manejo de eventos websocket para:
  - `loadProducts` - Cargar productos iniciales
  - `createProduct` - Crear nuevos productos vía websocket
  - `deleteProduct` - Eliminar productos vía websocket
  - Emisión automática de actualizaciones a todos los clientes conectados

### 3. **Vistas Creadas**

#### **home.handlebars**
- Ubicación: `src/views/home.handlebars`
- Ruta histórica: `GET /` (actualmente la raíz redirige a `/products`)
- Muestra lista completa de productos en grid responsive
- Diseño moderno con gradientes y animations
- Información detallada de cada producto (precio, stock, código, categoría, etc.)
- Link directo a la página de productos en tiempo real

#### **realTimeProducts.handlebars**
- Ubicación: `src/views/realTimeProducts.handlebars`
- Ruta: `GET /realtimeproducts`
- **Características principales:**
  - Conexión automática con Socket.io
  - Formulario para crear productos vía websocket
  - Lista de productos actualizada en tiempo real
  - Botones para eliminar productos
  - Indicador visual del estado de conexión (conectado/desconectado)
  - Mensajes de confirmación de acciones
  - Diseño responsivo y atractivo

### 4. **Router de Vistas (views.router.js)**
- Ruta `GET /` - Redirige a `/products`
- Ruta `GET /products` - Renderiza `index.handlebars` con lista paginada de productos
- Ruta `GET /realtimeproducts` - Renderiza `realTimeProducts.handlebars`

### 5. **Actualización del Router de Productos (products.router.js)**
- POST `/api/products` - Ahora emite evento de websocket al crear producto
  - Emite: `updateProducts` y `productAdded`
- DELETE `/api/products/:pid` - Ahora emite evento de websocket al eliminar producto
  - Emite: `updateProducts` y `productDeleted`

### 6. **Actualización de ProductManager.js**
- Exportación como tanto default como named export para flexibilidad de importación

## 📡 Funcionalidad de Websockets

### Flujo de Comunicación:

**Crear Producto:**
1. Usuario completa formulario en `/realtimeproducts`
2. Submit dispara evento `createProduct` vía socket
3. Servidor recibe evento y crea producto en MongoDB (`products`)
4. Servidor emite `updateProducts` y `productAdded` a todos los clientes
5. Todos los clientes conectados ven la lista actualizada en tiempo real

**Eliminar Producto:**
1. Usuario hace click en botón "Eliminar"
2. Emisión de evento `deleteProduct` vía socket con ID del producto
3. Servidor elimina producto de MongoDB (`products`)
4. Servidor emite `updateProducts` y `productDeleted` a todos los clientes
5. Todos los clientes ven lista actualizada sin el producto eliminado

**Actualizar vía HTTP:**
- Los endpoints HTTP `/api/products` también emiten eventos websocket
- Permite que cambios desde API ahora se reflejen en tiempo real

## 🎯 Características Implementadas

✅ Motor de plantillas Handlebars configurado
✅ Socket.io integrado al servidor
✅ Vista `home.handlebars` con lista de productos
✅ Vista `realTimeProducts.handlebars` con:
   - Formulario para crear productos
   - Botones para eliminar productos
   - Actualización automática en tiempo real
   - Indicador de conexión
   - Mensajes de confirmación
✅ Comunicación bidireccional cliente-servidor
✅ Sincronización automática entre múltiples clientes
✅ Conexión HTTP y websocket funcionando conjuntamente

## 🚀 Cómo Usar

### **Iniciar el servidor:**
```bash
npm start
```

### **En desarrollo (con auto-reload):**
```bash
npm run dev
```

### **Acceder a las vistas:**
- **Home:** http://localhost:8080/ (redirige a `/products`)
- **Listado paginado:** http://localhost:8080/products
- **Productos en Tiempo Real:** http://localhost:8080/realtimeproducts
- **API de Productos:** http://localhost:8080/api/products

### **Crear producto vía HTTP:**
```bash
curl -X POST http://localhost:8080/api/products \
  -H "Content-Type: application/json" \
  -d '{
    "title": "Producto Nuevo",
    "description": "Descripción",
    "code": "CODE123",
    "price": 100,
    "stock": 10,
    "category": "Categoría"
  }'
```

### **Crear producto vía Websocket:**
- Usar el formulario en `/realtimeproducts`
- Los cambios se reflejan instantáneamente en todos los clientes conectados

## 📁 Estructura de Archivos

```
src/
├── app.js (actualizado con Handlebars y Socket.io)
├── routes/
│   ├── products.router.js (actualizado con emisión de eventos)
│   ├── carts.router.js
│   └── views.router.js (nuevo)
├── managers/
│   ├── ProductManager.js (actualizado exportación)
│   └── CartManager.js
├── views/ (nueva carpeta)
│   ├── home.handlebars
│   ├── index.handlebars
│   ├── productDetail.handlebars
│   ├── cart.handlebars
│   └── realTimeProducts.handlebars

src/models/ (nueva carpeta)
├── Product.js
└── Cart.js

src/config/
└── database.js

public/ (nueva carpeta - archivos estáticos)

package.json (actualizado con nuevas dependencias)
```

## 🔧 Detalles Técnicos

### Integración HTTP + Websocket
El proyecto permite ambos métodos de comunicación:
1. **HTTP:** Cliente puede hacer POST/DELETE a través de API REST
2. **Websocket:** Cliente puede enviar eventos a través de Socket.io

Cuando se usa cualquiera de estos métodos, el servidor emite automáticamente eventos websocket para sincronizar todos los clientes conectados.

### Conexión Persistente
- Socket.io mantiene conexión persistente entre cliente y servidor
- Permite comunicación en tiempo real sin necesidad de polling
- Manejo automático de desconexiones y reconexiones

### Manejo de Errores
- Si no se puede crear un producto, se emite evento `error` al cliente
- Se validan todos los campos requeridos antes de guardar
- Los códigos de producto deben ser únicos

## 📝 Notas Importantes

1. Los productos se almacenan en MongoDB (base `ecommerce_backend`, colección `products`)
2. Los cambios persisten entre reinicios del servidor (almacenamiento en MongoDB)
3. Todos los clientes conectados reciben actualizaciones en tiempo real
4. La vista `/realtimeproducts` incluye un formulario completo para crear productos sin necesidad de usar la API
5. El servidor CORS está configurado para aceptar solicitudes desde cualquier origen

