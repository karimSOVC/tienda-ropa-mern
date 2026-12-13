const express = require("express")
const router = express.Router()

const Producto = require("../models/producto")
const Categoria = require("../models/categoria")

// Express 5 envia automaticamente los errores de las funciones async
// al manejador de errores de server.js, por eso no hace falta try/catch aqui.

// listar
router.get("/", async (req,res) => {

    const productos = await Producto.find()
    .populate("categoria")

    res.json(productos)
})

// crear
router.post("/", async (req,res) => {

    if (req.body.categoria && !(await Categoria.exists({ _id: req.body.categoria }))) {
        return res.status(400).json({
            mensaje:"La categoria indicada no existe"
        })
    }

    const nuevoProducto = new Producto(req.body)

    const productoGuardado = await nuevoProducto.save()

    res.status(201).json(productoGuardado)
})

// actualizar
router.put("/:id", async (req,res) => {

    if (req.body.categoria && !(await Categoria.exists({ _id: req.body.categoria }))) {
        return res.status(400).json({
            mensaje:"La categoria indicada no existe"
        })
    }

    const productoActualizado = await Producto.findByIdAndUpdate(
        req.params.id,
        req.body,
        { returnDocument: "after", runValidators: true }
    )

    if (!productoActualizado) {
        return res.status(404).json({
            mensaje:"Producto no encontrado"
        })
    }

    res.json(productoActualizado)
})

// eliminar
router.delete("/:id", async (req,res) => {

    const productoEliminado = await Producto.findByIdAndDelete(req.params.id)

    if (!productoEliminado) {
        return res.status(404).json({
            mensaje:"Producto no encontrado"
        })
    }

    res.json({
        mensaje:"Producto eliminado"
    })
})

// eliminar una sola variacion
router.delete("/:id/variaciones/:variacionId", async (req,res) => {

    const producto = await Producto.findByIdAndUpdate(
        req.params.id,
        { $pull: { variaciones: { _id: req.params.variacionId } } },
        { returnDocument: "after" }
    )

    if (!producto) {
        return res.status(404).json({
            mensaje:"Producto no encontrado"
        })
    }

    // si ya no le quedan variaciones, se elimina el producto
    if (producto.variaciones.length === 0) {
        await Producto.findByIdAndDelete(req.params.id)

        return res.json({
            mensaje:"Variacion eliminada. El producto se elimino porque ya no tenia variaciones"
        })
    }

    res.json({
        mensaje:"Variacion eliminada"
    })
})

module.exports = router
