import { useState } from "react"
import { crearCategoria, mensajeDeError } from "../services/api"
import { seccion, input, boton } from "../styles"

// Formulario para registrar una categoria.
// onGuardada: se llama despues de guardar, para que App recargue la lista.
function FormCategoria({ onGuardada }) {

  const [nombre, setNombre] = useState("")

  const guardar = async () => {

    if (!nombre) {
      alert("Ingrese una categoria")
      return
    }

    try {
      await crearCategoria({ nombre })
      setNombre("")
      onGuardada()
      alert("Categoria guardada")
    } catch (error) {
      alert(mensajeDeError(error))
    }
  }

  return (
    <div style={seccion}>

      <h2>1. Colección: Categorías</h2>

      <input
        style={input}
        placeholder="Nombre de la Categoria"
        value={nombre}
        onChange={(e) => setNombre(e.target.value)}
      />

      <br />

      <button style={boton} onClick={guardar}>
        Guardar Categoria
      </button>

    </div>
  )
}

export default FormCategoria
