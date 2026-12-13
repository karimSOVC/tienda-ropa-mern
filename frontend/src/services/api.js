import axios from "axios"

// Todas las llamadas al backend viven aqui.
// La direccion de la API viene del archivo .env (VITE_API_URL).
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || "http://localhost:3000/api"
})

// Categorias
export const listarCategorias = async () => {
  const res = await api.get("/categorias")
  return res.data
}

export const crearCategoria = async (categoria) => {
  const res = await api.post("/categorias", categoria)
  return res.data
}

// Productos
export const listarProductos = async () => {
  const res = await api.get("/productos")
  return res.data
}

export const crearProducto = async (producto) => {
  const res = await api.post("/productos", producto)
  return res.data
}

export const eliminarVariacion = async (productoId, variacionId) => {
  const res = await api.delete(`/productos/${productoId}/variaciones/${variacionId}`)
  return res.data
}

// Saca un mensaje entendible de un error de axios
export const mensajeDeError = (error) => {
  const data = error.response?.data
  if (data?.errores) return data.errores.join("\n")
  if (data?.mensaje) return data.mensaje
  return "No se pudo conectar con el servidor"
}
