# Tienda de Ropa – Sistema de Gestión MERN

Aplicación web para gestionar el inventario de una tienda de ropa: categorías y productos, con variaciones de color, talla, precio y stock.

Hecha con el stack **MERN**: MongoDB, Express, React y Node.js.

## Funcionalidades

- Registrar y listar **categorías** (Polos, Pantalones, Zapatillas, etc.).
- Registrar **productos** con su categoría y una variación (color, talla, precio, stock).
- Ver todos los productos en una tabla, una fila por variación.
- Eliminar una variación concreta. Si un producto se queda sin variaciones, se elimina también.

## Tecnologías

| Parte    | Tecnologías                        |
|----------|------------------------------------|
| Frontend | React 19, Vite, Axios              |
| Backend  | Node.js, Express 5, Mongoose, CORS |
| Base de datos | MongoDB                       |

## Estructura del proyecto

```
tienda-ropa/
├── backend/
│   ├── models/        # Esquemas de Mongoose (categoria, producto)
│   ├── routes/        # Rutas de la API
│   └── server.js      # Servidor Express y conexión a MongoDB
└── frontend/
    └── src/
        └── App.jsx    # Interfaz principal
```

## Requisitos

- [Node.js](https://nodejs.org/) 18 o superior
- [MongoDB](https://www.mongodb.com/try/download/community) corriendo en local, en el puerto 27017

## Instalación y uso

1. Clona el repositorio:

   ```bash
   git clone <url-del-repositorio>
   cd tienda-ropa
   ```

2. Levanta el backend (puerto 3000):

   ```bash
   cd backend
   npm install
   npm run dev
   ```

3. En otra terminal, levanta el frontend (puerto 5173):

   ```bash
   cd frontend
   npm install
   npm run dev
   ```

4. Abre http://localhost:5173 en el navegador.

La base de datos `tiendaRopa` se crea sola la primera vez que guardas algo.

## API

Dirección base: `http://localhost:3000/api`

### Categorías

| Método | Ruta              | Descripción          |
|--------|-------------------|----------------------|
| GET    | `/categorias`     | Lista las categorías |
| POST   | `/categorias`     | Crea una categoría   |
| PUT    | `/categorias/:id` | Edita una categoría  |
| DELETE | `/categorias/:id` | Elimina una categoría|

### Productos

| Método | Ruta                                       | Descripción                                   |
|--------|--------------------------------------------|-----------------------------------------------|
| GET    | `/productos`                               | Lista los productos con su categoría          |
| POST   | `/productos`                               | Crea un producto                              |
| PUT    | `/productos/:id`                           | Edita un producto                             |
| DELETE | `/productos/:id`                           | Elimina un producto con todas sus variaciones |
| DELETE | `/productos/:id/variaciones/:variacionId`  | Elimina una sola variación                    |

### Ejemplo: crear un producto

```json
POST /api/productos
{
  "nombre": "Polo Oversize",
  "categoria": "<id de la categoría>",
  "variaciones": [
    { "color": "Negro", "talla": "M", "precio": 40, "stock": 25 }
  ]
}
```
