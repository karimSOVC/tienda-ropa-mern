# Tienda de Ropa – Sistema de Gestión MERN

Aplicación web para gestionar el inventario de una tienda de ropa: categorías y productos, con variaciones de color, talla, precio y stock.

Hecha con el stack **MERN**: MongoDB, Express, React y Node.js.

![Captura de la aplicación: formularios de categorías y productos, y tabla de productos registrados](docs/captura.png)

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
        ├── components/
        │   ├── FormCategoria.jsx   # Formulario de categorías
        │   ├── FormProducto.jsx    # Formulario de productos
        │   └── TablaProductos.jsx  # Tabla con las variaciones
        ├── services/
        │   └── api.js              # Todas las llamadas al backend
        ├── styles.js               # Estilos compartidos
        └── App.jsx                 # Junta los componentes y guarda los datos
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
   cp .env.example .env
   npm install
   npm run dev
   ```

3. En otra terminal, levanta el frontend (puerto 5173):

   ```bash
   cd frontend
   cp .env.example .env
   npm install
   npm run dev
   ```

### Variables de entorno

| Archivo         | Variable       | Valor por defecto                          |
|-----------------|----------------|--------------------------------------------|
| `backend/.env`  | `PORT`         | `3000`                                     |
| `backend/.env`  | `MONGO_URI`    | `mongodb://127.0.0.1:27017/tiendaRopa`     |
| `frontend/.env` | `VITE_API_URL` | `http://localhost:3000/api`                |

Si no creas los archivos `.env`, se usan los valores por defecto.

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
| DELETE | `/categorias/:id` | Elimina una categoría (responde `409` si todavía tiene productos) |

### Productos

| Método | Ruta                                       | Descripción                                   |
|--------|--------------------------------------------|-----------------------------------------------|
| GET    | `/productos`                               | Lista los productos con su categoría          |
| POST   | `/productos`                               | Crea un producto                              |
| PUT    | `/productos/:id`                           | Edita un producto                             |
| DELETE | `/productos/:id`                           | Elimina un producto con todas sus variaciones |
| DELETE | `/productos/:id/variaciones/:variacionId`  | Elimina una sola variación                    |

### Errores

La API responde siempre en JSON:

| Código | Cuándo                                                       |
|--------|--------------------------------------------------------------|
| `400`  | Datos inválidos (precio negativo, falta el nombre, id mal formado, JSON roto) |
| `404`  | El producto, la categoría o la ruta no existen               |
| `409`  | Se intenta borrar una categoría que tiene productos          |
| `500`  | Error inesperado del servidor                                |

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
