import { tabla, thStyle, tdStyle, botonEliminar } from "../styles"

// Tabla de productos: una fila por cada variacion.
// onEliminar(productoId, variacionId): borra esa variacion.
function TablaProductos({ productos, onEliminar }) {

  return (
    <div style={{ marginTop:"40px" }}>

      <h2>Productos Registrados</h2>

      <table style={tabla}>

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
          {productos.map((producto) => (
            producto.variaciones.map((v) => (

              <tr key={v._id}>
                <td style={tdStyle}>{producto.nombre}</td>
                <td style={tdStyle}>{producto.categoria?.nombre}</td>
                <td style={tdStyle}>{v.color || "-"}</td>
                <td style={tdStyle}>{v.talla || "-"}</td>
                <td style={tdStyle}>S/ {v.precio}</td>
                <td style={tdStyle}>{v.stock}</td>
                <td style={tdStyle}>
                  <button
                    style={botonEliminar}
                    onClick={() => onEliminar(producto._id, v._id)}
                  >
                    Eliminar
                  </button>
                </td>
              </tr>

            ))
          ))}
        </tbody>

      </table>

    </div>
  )
}

export default TablaProductos
