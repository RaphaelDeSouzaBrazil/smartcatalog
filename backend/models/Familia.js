const mongoose = require("mongoose");

const FamiliaSchema = new mongoose.Schema({

    nome:{

        type:String,

        required:true,

        unique:true,

        trim:true

    },

    slug:{

        type:String,

        required:true,

        unique:true,

        index:true

    },

    categoria:{

        type:mongoose.Schema.Types.ObjectId,

        ref:"Categoria"

    },

    ativo:{

        type:Boolean,

        default:true

    }

},{
    timestamps:true
});

module.exports = mongoose.model("Familia",FamiliaSchema);