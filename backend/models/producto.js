const mongoose = require("mongoose")

const productoSchema = new mongoose.Schema({

    nombre:{
        type:String,
        required:true
    },

    variaciones:[
        {
        color:String,
        talla:mongoose.Schema.Types.Mixed,
        precio:Number,
        stock:Number
        }
    ],

    categoria:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Categoria"
    }

})

module.exports = mongoose.model("Producto", productoSchema, "producto")