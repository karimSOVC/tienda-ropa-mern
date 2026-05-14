const express = require("express")
const router = express.Router()

const Categoria = require("../models/categoria")

// listar
router.get("/", async (req,res) => {
    const categorias = await Categoria.find()
    res.json(categorias)
})

// crear
router.post("/", async (req,res) => {
    const nuevaCategoria = new Categoria(req.body)

    const categoriaGuardada = await nuevaCategoria.save()

    res.json(categoriaGuardada)
})

// editar
router.put("/:id", async (req,res) => {

    const categoriaActualizada = await Categoria.findByIdAndUpdate(
        req.params.id,
        req.body,
        {new:true}
    )

    res.json(categoriaActualizada)
})

// eliminar
router.delete("/:id", async (req,res) => {

    await Categoria.findByIdAndDelete(req.params.id)

    res.json({
        mensaje:"Categoria eliminada"
    })
})

module.exports = router