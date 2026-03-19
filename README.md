# Servidor E-commerce API - Entrega Final

Proyecto Node.js con Express, Handlebars, Socket.IO y MongoDB para gestionar productos y carritos.

## Requisitos

- Node.js 18+
- MongoDB local o remoto

## Instalacion

```bash
npm install
```

## Configuracion de Mongo

La app usa esta variable opcional:

- `MONGO_URI` (default: `mongodb://127.0.0.1:27017/ecommerce_backend`)

Ejemplo en PowerShell:

```powershell
$env:MONGO_URI="mongodb://127.0.0.1:27017/ecommerce_backend"
npm start
```

## Ejecucion

```bash
npm start
```

Servidor en `http://localhost:8080`.

## Endpoints de Productos

Base: `/api/products`

- `GET /api/products?limit=&page=&sort=&query=`
  - `limit` (opcional, default `10`)
  - `page` (opcional, default `1`)
  - `sort` (opcional: `asc` o `desc` por precio)
  - `query` (opcional: categoria o disponibilidad)
- `GET /api/products/:pid`
- `POST /api/products`
- `PUT /api/products/:pid`
- `DELETE /api/products/:pid`

Formato de respuesta del `GET /api/products`:

```json
{
  "status": "success",
  "payload": [],
  "totalPages": 1,
  "prevPage": null,
  "nextPage": null,
  "page": 1,
  "hasPrevPage": false,
  "hasNextPage": false,
  "prevLink": null,
  "nextLink": null
}
```

## Endpoints de Carritos

Base: `/api/carts`

- `POST /api/carts`
- `GET /api/carts/:cid` (con `populate` de productos)
- `POST /api/carts/:cid/products/:pid`
- `DELETE /api/carts/:cid/products/:pid`
- `PUT /api/carts/:cid` (reemplaza todos los productos)
- `PUT /api/carts/:cid/products/:pid` (actualiza solo cantidad)
- `DELETE /api/carts/:cid` (vaciar carrito)

Ruta legacy mantenida para compatibilidad:

- `POST /api/carts/:cid/product/:pid`

## Vistas

- `/products`: listado paginado de productos
- `/products/:pid`: detalle de producto + boton para agregar al carrito
- `/carts/:cid`: muestra solo productos del carrito solicitado
- `/realtimeproducts`: gestion en tiempo real con Socket.IO
