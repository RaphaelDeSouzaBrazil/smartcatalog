const mongoose = require("mongoose");

const CategoriaSchema = new mongoose.Schema({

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

    descricao:{

        type:String,

        default:""

    },

    icone:{

        type:String,

        default:""

    },

    ordem:{

        type:Number,

        default:0

    },

    ativo:{

        type:Boolean,

        default:true

    }

},{
    timestamps:true
});

module.exports = mongoose.model("Categoria",CategoriaSchema);