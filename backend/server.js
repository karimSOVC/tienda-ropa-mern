const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

// Carga las variables del archivo .env (si existe)
try {
    process.loadEnvFile()
} catch {
    console.log("No se encontro .env, se usan los valores por defecto")
}

const PORT = process.env.PORT || 3000
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/tiendaRopa"

const categoriaRoutes = require("./routes/categoria.routes")
const productoRoutes = require("./routes/producto.routes")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect(MONGO_URI)
.then(() => console.log("Conectado a mongoDB"))
.catch(error => console.log("Error",error))

app.use("/api/categorias", categoriaRoutes)
app.use("/api/productos",productoRoutes)

// Ruta que no existe
app.use((req,res) => {
    res.status(404).json({
        mensaje:"Ruta no encontrada"
    })
})

// Manejo central de errores: cualquier error de las rutas llega aqui
app.use((error,req,res,next) => {

    // JSON mal escrito en el body
    if (error.type === "entity.parse.failed") {
        return res.status(400).json({
            mensaje:"El cuerpo de la peticion no es un JSON valido"
        })
    }

    // Id con formato invalido (ej: /api/productos/abc)
    if (error.name === "CastError") {
        return res.status(400).json({
            mensaje:`Valor invalido para ${error.path}: ${error.value}`
        })
    }

    // Datos que no cumplen las reglas del modelo
    if (error.name === "ValidationError") {
        return res.status(400).json({
            mensaje:"Datos invalidos",
            errores:Object.values(error.errors).map(e => e.message)
        })
    }

    console.error(error)

    res.status(500).json({
        mensaje:"Error interno del servidor"
    })
})

app.listen(PORT,() => {
    console.log(`Servidor corriendo en puerto ${PORT}`)
})
