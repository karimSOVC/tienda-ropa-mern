import { useState } from "react"
import { crearProducto, mensajeDeError } from "../services/api"
import { seccion, input, boton } from "../styles"

const formularioVacio = {
  nombre:"",
  categoria:"",
  color:"",
  talla:"",
  precio:"",
  stock:""
}

// Formulario para registrar un producto con su primera variacion.
// categorias: lista para el select. onGuardado: avisa a App para recargar.
function FormProducto({ categorias, onGuardado }) {

  // Un solo objeto en vez de 6 useState separados
  const [form, setForm] = useState(formularioVacio)

  // Sirve para todos los campos: usa el atributo "name" del input
  const cambiar = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const guardar = async () => {

    const { nombre, categoria, color, talla, precio, stock } = form

    if (!nombre || !categoria || !precio || !stock) {
      alert("Complete los campos obligatorios")
      return
    }

    if (isNaN(precio) || isNaN(stock) || Number(precio) < 0 || Number(stock) < 0) {
      alert("Precio y stock deben ser numeros mayores o iguales a 0")
      return
    }

    try {
      await crearProducto({
        nombre,
        categoria,
        variaciones:[
          {
            color,
            talla,
            precio:Number(precio),
            stock:Number(stock)
          }
        ]
      })

      setForm(formularioVacio)
      onGuardado()
      alert("Producto guardado")
    } catch (error) {
      alert(mensajeDeError(error))
    }
  }

  return (
    <div style={seccion}>

      <h2>2. Colección: Productos</h2>

      <input
        style={input}
        name="nombre"
        placeholder="Nombre del Producto"
        value={form.nombre}
        onChange={cambiar}
      />

      <select
        style={input}
        name="categoria"
        value={form.categoria}
        onChange={cambiar}
      >
        <option value="">Categoria</option>

        {categorias.map((cat) => (
          <option key={cat._id} value={cat._id}>
            {cat.nombre}
          </option>
        ))}
      </select>

      <input style={input} name="color" placeholder="Color" value={form.color} onChange={cambiar} />
      <input style={input} name="talla" placeholder="Talla" value={form.talla} onChange={cambiar} />
      <input style={input} name="precio" placeholder="Precio" value={form.precio} onChange={cambiar} />
      <input style={input} name="stock" placeholder="Stock" value={form.stock} onChange={cambiar} />

      <br />

      <button style={boton} onClick={guardar}>
        Guardar Producto
      </button>

    </div>
  )
}

export default FormProducto
