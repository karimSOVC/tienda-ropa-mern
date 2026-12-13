const express = require("express")
const router = express.Router()

const Categoria = require("../models/categoria")
const Producto = require("../models/producto")

// listar
router.get("/", async (req,res) => {
    const categorias = await Categoria.find()
    res.json(categorias)
})

// crear
router.post("/", async (req,res) => {
    const nuevaCategoria = new Categoria(req.body)

    const categoriaGuardada = await nuevaCategoria.save()

    res.status(201).json(categoriaGuardada)
})

// editar
router.put("/:id", async (req,res) => {

    const categoriaActualizada = await Categoria.findByIdAndUpdate(
        req.params.id,
        req.body,
        { returnDocument: "after", runValidators: true }
    )

    if (!categoriaActualizada) {
        return res.status(404).json({
            mensaje:"Categoria no encontrada"
        })
    }

    res.json(categoriaActualizada)
})

// eliminar
router.delete("/:id", async (req,res) => {

    // no se puede borrar una categoria que todavia tiene productos
    const cantidadProductos = await Producto.countDocuments({ categoria: req.params.id })

    if (cantidadProductos > 0) {
        return res.status(409).json({
            mensaje:`No se puede eliminar: la categoria tiene ${cantidadProductos} producto(s)`
        })
    }

    const categoriaEliminada = await Categoria.findByIdAndDelete(req.params.id)

    if (!categoriaEliminada) {
        return res.status(404).json({
            mensaje:"Categoria no encontrada"
        })
    }

    res.json({
        mensaje:"Categoria eliminada"
    })
})

module.exports = router
