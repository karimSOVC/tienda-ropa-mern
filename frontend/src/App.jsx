import { useEffect, useState } from "react"

import FormCategoria from "./components/FormCategoria"
import FormProducto from "./components/FormProducto"
import TablaProductos from "./components/TablaProductos"

import {
  listarCategorias,
  listarProductos,
  eliminarVariacion,
  mensajeDeError
} from "./services/api"

import { contenedor, titulo, grid } from "./styles"

// App guarda los datos compartidos (categorias y productos)
// y se los pasa a cada componente.
function App() {

  const [categorias, setCategorias] = useState([])
  const [productos, setProductos] = useState([])

  const obtenerCategorias = async () => {
    try {
      setCategorias(await listarCategorias())
    } catch (error) {
      alert("Error al cargar categorias: " + mensajeDeError(error))
    }
  }

  const obtenerProductos = async () => {
    try {
      setProductos(await listarProductos())
    } catch (error) {
      alert("Error al cargar productos: " + mensajeDeError(error))
    }
  }

  const borrarVariacion = async (productoId, variacionId) => {
    try {
      const respuesta = await eliminarVariacion(productoId, variacionId)
      obtenerProductos()
      alert(respuesta.mensaje)
    } catch (error) {
      alert(mensajeDeError(error))
    }
  }

  // Carga inicial: se pide todo al servidor y el estado se actualiza
  // cuando llega la respuesta (dentro del .then, no directo en el efecto).
  useEffect(() => {
    let activo = true

    Promise.all([listarCategorias(), listarProductos()])
      .then(([listaCategorias, listaProductos]) => {
        // si el componente ya se desmonto, no se toca el estado
        if (!activo) return
        setCategorias(listaCategorias)
        setProductos(listaProductos)
      })
      .catch((error) => {
        alert("Error al cargar los datos: " + mensajeDeError(error))
      })

    return () => { activo = false }
  }, [])

  return (
    <div style={contenedor}>

      <h1 style={titulo}>Sistema de Gestión MERN</h1>

      <hr />

      <div style={grid}>
        <FormCategoria onGuardada={obtenerCategorias} />
        <FormProducto categorias={categorias} onGuardado={obtenerProductos} />
      </div>

      <TablaProductos productos={productos} onEliminar={borrarVariacion} />

    </div>
  )
}

export default App
