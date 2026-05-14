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

module.exports = router