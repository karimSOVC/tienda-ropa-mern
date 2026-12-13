const mongoose = require("mongoose")

const categoriaSchema = new mongoose.Schema({
    nombre:{
        type:String,
        required:[true, "El nombre es obligatorio"],
        trim:true
    }
})

module.exports = mongoose.model("Categoria", categoriaSchema, "categoria")
