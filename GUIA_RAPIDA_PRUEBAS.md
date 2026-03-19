# GUÍA RÁPIDA DE PRUEBAS

## Inicial: Verificar que el servidor inicia
```bash
cd "c:\Users\Flor\OneDrive\Desktop\Comision-76800-Programacion-Backend-I"
npm start
```
**Esperar:** "Servidor corriendo en http://localhost:8080"

---

## Prueba 1: Home (Vista Estática)
```bash
# En navegador:
# http://localhost:8080/products

# Debería ver:
✓ Catálogo de Productos
✓ Lista de todos los productos en grid
✓ Información: Precio, Stock, Categoría
✓ Botones de "Ver detalle" y "Agregar"
```

---

## Prueba 2: Productos en Tiempo Real  
```bash
# En navegador:
# http://localhost:8080/realtimeproducts

# Debería ver:
✓ Estado de conexión (Conectado/Desconectado)
✓ Formulario para crear producto
✓ Lista de productos actualizada en tiempo real
✓ Botones de eliminar en cada producto
```

---

## Prueba 3: Crear Producto vía WebSocket
```bash
# 1. Abre /realtimeproducts en 2 pestañas
# 2. En Tab 1, completa el formulario:
   Nombre: "Producto Prueba"
   Código: "PROD001"
   Descripción: "Esto es una prueba"
   Precio: 99.99
   Stock: 50
   Categoría: "Prueba"
# 3. Haz click "Agregar Producto"

# Debería ver:
✓ Producto agregado en Tab 1
✓ Producto aparece AUTOMÁTICAMENTE en Tab 2
✓ Mensaje de confirmación "Producto agregado: Producto Prueba"
```

---

## Prueba 4: Eliminar Producto vía WebSocket
```bash
# 1. Abre /realtimeproducts en 2 pestañas
# 2. En Tab 1, haz click en "Eliminar" en un producto
# 3. Confirma en el diálogo

# Debería ver:
✓ Producto desaparece en Tab 1
✓ Producto desaparece AUTOMÁTICAMENTE en Tab 2
✓ Mensaje de confirmación "Producto eliminado: [Nombre]"
```

---

## Prueba 5: Crear Producto vía HTTP API
```bash
# En PowerShell:
curl -X POST http://localhost:8080/api/products `
  -H "Content-Type: application/json" `
  -d '{
    "title": "Producto Desde API",
    "description": "Creado a través de HTTP",
    "code": "API001",
    "price": 50,
    "stock": 100,
    "category": "API"
  }'

# Debería recibir:
{
  "status": "success",
  "payload": { producto... }
}

# En navegador con /realtimeproducts abierto:
# El producto aparecerá automáticamente SIN recargar la página
```

---

## Prueba 6: Ver Productos vía API
```bash
# En navegador:
# http://localhost:8080/api/products

# O en PowerShell:
curl http://localhost:8080/api/products | ConvertFrom-Json | ConvertTo-Json
```

---

## Prueba 7: Indicador de Conexión
```bash
# En /realtimeproducts:
# 1. Observa la línea de estado en la parte superior
# 2. Debería decir "🟢 Conectado" en verde
# 3. Si abres F12 (DevTools) y pausas el navegador
# 4. El estado cambiaría a "🔴 Desconectado"
```

---

## Prueba 8: Persistencia de Datos
```bash
# 1. Crea un producto en /realtimeproducts
# 2. Detén el servidor (Ctrl+C)
# 3. Inicia el servidor de nuevo (npm start)
# 4. Abre /realtimeproducts

# Debería ver:
✓ El producto que creaste SIGUE AHÍ
✓ Los datos se guardaron en MongoDB (base ecommerce_backend, colección products)
```

---

## Troubleshooting

### Si ves "Desconectado" constantemente:
- Verifica que el servidor aún está corriendo
- Abre F12 → Console para ver errores
- Recarga la página

### Si no ves productos:
- Verifica que MongoDB esté corriendo
- En la API: `http://localhost:8080/api/products`
- Si está vacío, crea uno nuevo con el formulario o por POST a la API

### Si el formulario no funciona:
- Abre F12 → Console
- Busca errores de JavaScript
- Verifica que aún hay conexión (DevTools → Network → WebSocket)

---

## Archivos Importantes

- **Lógica del servidor:** `src/app.js`
- **Modelos Mongo:** `src/models/`
- **Vistas:** `src/views/`
- **Routers:** `src/routes/`
- **Conexión DB:** `src/config/database.js`

---

## Resumen de URLs

| URL | Tipo | Descripción |
|-----|------|-------------|
| http://localhost:8080/ | HTML | Home con lista estática |
| http://localhost:8080/realtimeproducts | HTML | Tiempo real con WebSocket |
| http://localhost:8080/api/products | JSON | API REST GET |
| http://localhost:8080/api/products/:id | JSON | API REST GET por ID |

---

**¡Listo para probar!** 🚀
