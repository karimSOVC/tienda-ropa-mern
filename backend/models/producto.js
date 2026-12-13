const mongoose = require("mongoose")

const variacionSchema = new mongoose.Schema({
    color:{
        type:String,
        trim:true
    },
    talla:mongoose.Schema.Types.Mixed,
    precio:{
        type:Number,
        required:[true, "El precio es obligatorio"],
        min:[0, "El precio no puede ser negativo"]
    },
    stock:{
        type:Number,
        required:[true, "El stock es obligatorio"],
        min:[0, "El stock no puede ser negativo"]
    }
})

const productoSchema = new mongoose.Schema({

    nombre:{
        type:String,
        required:[true, "El nombre es obligatorio"],
        trim:true
    },

    variaciones:{
        type:[variacionSchema],
        validate:{
            validator: (lista) => lista.length > 0,
            message:"El producto debe tener al menos una variacion"
        }
    },

    categoria:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"Categoria",
        required:[true, "La categoria es obligatoria"]
    }

})

module.exports = mongoose.model("Producto", productoSchema, "producto")
