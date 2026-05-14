const express = require("express")
const mongoose = require("mongoose")
const cors = require("cors")

const categoriaRoutes = require("./routes/categoria.routes")
const productoRoutes = require("./routes/producto.routes")

const app = express()

app.use(cors())
app.use(express.json())

mongoose.connect("mongodb://127.0.0.1:27017/tiendaRopa")
.then(() => console.log("Conectado a mongoDB"))
.catch(error => console.log("Error",error))

app.use("/api/categorias", categoriaRoutes)
app.use("/api/productos",productoRoutes)

app.listen(3000,() => {
    console.log("Servidor corriendo en puerto 3000")
})