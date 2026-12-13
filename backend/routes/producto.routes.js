const express = require("express")
const router = express.Router()

const Producto = require("../models/producto")

// listar
router.get("/", async (req,res) => {

    const productos = await Producto.find()
    .populate("categoria")

    res.json(productos)
})

// crear
router.post("/", async (req,res) => {

    const nuevoProducto = new Producto(req.body)

    const productoGuardado = await nuevoProducto.save()

    res.json(productoGuardado)
})

// actualizar
router.put("/:id", async (req,res) => {

    const productoActualizado = await Producto.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    )

    res.json(productoActualizado)
})

// eliminar
router.delete("/:id", async (req,res) => {

    await Producto.findByIdAndDelete(req.params.id)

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