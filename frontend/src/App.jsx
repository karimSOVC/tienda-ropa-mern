import { useEffect, useState } from "react"
import axios from "axios"

// La direccion de la API viene del archivo .env (VITE_API_URL)
const API_URL = import.meta.env.VITE_API_URL || "http://localhost:3000/api"

// Saca un mensaje entendible de un error de axios
const mensajeDeError = (error) => {
  const data = error.response?.data
  if (data?.errores) return data.errores.join("\n")
  if (data?.mensaje) return data.mensaje
  return "No se pudo conectar con el servidor"
}

function App() {

  const [categorias, setCategorias] = useState([])
  const [productos, setProductos] = useState([])

  const [nombreCategoria, setNombreCategoria] = useState("")

  const [nombreProducto, setNombreProducto] = useState("")
  const [categoria, setCategoria] = useState("")
  const [color, setColor] = useState("")
  const [talla, setTalla] = useState("")
  const [precio, setPrecio] = useState("")
  const [stock, setStock] = useState("")

  useEffect(() => {
    obtenerCategorias()
    obtenerProductos()
  }, [])

  const obtenerCategorias = async () => {
    try {
      const res = await axios.get(`${API_URL}/categorias`)
      setCategorias(res.data)
    } catch (error) {
      alert("Error al cargar categorias: " + mensajeDeError(error))
    }
  }

  const obtenerProductos = async () => {
    try {
      const res = await axios.get(`${API_URL}/productos`)
      setProductos(res.data)
    } catch (error) {
      alert("Error al cargar productos: " + mensajeDeError(error))
    }
  }

  const guardarCategoria = async () => {

    if (!nombreCategoria) {
      alert("Ingrese una categoria")
      return
    }

    try {
      await axios.post(`${API_URL}/categorias`, {
        nombre:nombreCategoria
      })

      setNombreCategoria("")
      obtenerCategorias()
      alert("Categoria guardada")

    } catch (error) {
      alert(mensajeDeError(error))
    }
  }

  const guardarProducto = async () => {

    if (!nombreProducto || !categoria || !precio || !stock) {

      alert("Complete los campos obligatorios")

      return
    }

    if (isNaN(precio) || isNaN(stock) || Number(precio) < 0 || Number(stock) < 0) {
      alert("Precio y stock deben ser numeros mayores o iguales a 0")
      return
    }

    try {
      await axios.post(`${API_URL}/productos`, {
        nombre:nombreProducto,
        categoria:categoria,
        variaciones:[
          {
            color:color,
            talla:talla,
            precio:Number(precio),
            stock:Number(stock)
          }
        ]
      })

      setNombreProducto("")
      setCategoria("")
      setColor("")
      setTalla("")
      setPrecio("")
      setStock("")

      obtenerProductos()
      alert("Producto guardado")

    } catch (error) {
      alert(mensajeDeError(error))
    }
  }

  const eliminarVariacion = async (productoId, variacionId) => {
    try {
      const res = await axios.delete(
        `${API_URL}/productos/${productoId}/variaciones/${variacionId}`
      )

      obtenerProductos()
      alert(res.data.mensaje)

    } catch (error) {
      alert(mensajeDeError(error))
    }
  }

  return (

    <div style={contenedor}>

      <h1 style={titulo}>
        Sistema de Gestión MERN
      </h1>

      <hr />

      <div style={grid}>

        <div style={seccion}>

          <h2>1. Colección: Categorías</h2>

          <input
            style={input}
            placeholder="Nombre de la Categoria"
            value={nombreCategoria}
            onChange={(e) =>
              setNombreCategoria(e.target.value)
            }
          />

          <br />

          <button
            style={boton}
            onClick={guardarCategoria}
          >
            Guardar Categoria
          </button>

        </div>

        <div style={seccion}>

          <h2>2. Colección: Productos</h2>

          <input
            style={input}
            placeholder="Nombre del Producto"
            value={nombreProducto}
            onChange={(e) =>
              setNombreProducto(e.target.value)
            }
          />

          <select
            style={input}
            value={categoria}
            onChange={(e) =>
              setCategoria(e.target.value)
            }
          >

            <option value="">
              Categoria
            </option>

            {
              categorias.map((cat) => (

                <option
                  key={cat._id}
                  value={cat._id}
                >
                  {cat.nombre}
                </option>

              ))
            }

          </select>

          <input
            style={input}
            placeholder="Color"
            value={color}
            onChange={(e) =>
              setColor(e.target.value)
            }
          />

          <input
            style={input}
            placeholder="Talla"
            value={talla}
            onChange={(e) =>
              setTalla(e.target.value)
            }
          />

          <input
            style={input}
            placeholder="Precio"
            value={precio}
            onChange={(e) =>
              setPrecio(e.target.value)
            }
          />

          <input
            style={input}
            placeholder="Stock"
            value={stock}
            onChange={(e) =>
              setStock(e.target.value)
            }
          />

          <br />

          <button
            style={boton}
            onClick={guardarProducto}
          >
            Guardar Producto
          </button>

        </div>

      </div>

      <div style={{ marginTop:"40px" }}>

        <h2>Productos Registrados</h2>

        <table
          style={{
            width:"100%",
            borderCollapse:"collapse",
            marginTop:"20px",
            backgroundColor:"#2c2c2c"
          }}
        >

          <thead>

            <tr style={{ backgroundColor:"#444" }}>

              <th style={thStyle}>Producto</th>
              <th style={thStyle}>Categoria</th>
              <th style={thStyle}>Color</th>
              <th style={thStyle}>Talla</th>
              <th style={thStyle}>Precio</th>
              <th style={thStyle}>Stock</th>
              <th style={thStyle}>Accion</th>

            </tr>

          </thead>

          <tbody>

            {
              productos.map((producto) => (

                producto.variaciones.map((v) => (

                  <tr key={v._id}>

                    <td style={tdStyle}>
                      {producto.nombre}
                    </td>

                    <td style={tdStyle}>
                      {producto.categoria?.nombre}
                    </td>

                    <td style={tdStyle}>
                      {v.color || "-"}
                    </td>

                    <td style={tdStyle}>
                      {v.talla || "-"}
                    </td>

                    <td style={tdStyle}>
                      S/ {v.precio}
                    </td>

                    <td style={tdStyle}>
                      {v.stock}
                    </td>

                    <td style={tdStyle}>

                      <button
                        style={botonEliminar}
                        onClick={() =>
                          eliminarVariacion(producto._id, v._id)
                        }
                      >
                        Eliminar
                      </button>

                    </td>

                  </tr>

                ))

              ))
            }

          </tbody>

        </table>

      </div>

    </div>
  )
}

const contenedor = {
  backgroundColor:"#15161d",
  minHeight:"100vh",
  color:"white",
  fontFamily:"Arial",
  padding:"35px",
  textAlign:"center"
}

const titulo = {
  fontSize:"55px",
  marginBottom:"10px"
}

const grid = {
  display:"grid",
  gridTemplateColumns:"1fr 1fr",
  gap:"40px",
  marginTop:"15px"
}

const seccion = {
  textAlign:"center"
}

const input = {
  backgroundColor:"#3a3a3a",
  color:"white",
  border:"1px solid #777",
  padding:"6px",
  margin:"4px",
  borderRadius:"3px"
}

const boton = {
  backgroundColor:"#777",
  color:"white",
  border:"none",
  padding:"7px 12px",
  borderRadius:"4px",
  cursor:"pointer",
  marginTop:"8px"
}

const botonEliminar = {
  backgroundColor:"#b00020",
  color:"white",
  border:"none",
  padding:"6px 10px",
  borderRadius:"4px",
  cursor:"pointer"
}

const thStyle = {
  border:"1px solid #666",
  padding:"10px",
  color:"white"
}

const tdStyle = {
  border:"1px solid #666",
  padding:"10px",
  textAlign:"center"
}

export default App