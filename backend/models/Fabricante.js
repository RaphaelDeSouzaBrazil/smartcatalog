const mongoose = require("mongoose");

const FabricanteSchema = new mongoose.Schema({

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

    logo:{

        type:String,

        default:""

    },

    site:{

        type:String,

        default:""

    },

    descricao:{

        type:String,

        default:""

    },

    ativo:{

        type:Boolean,

        default:true

    }

},{
    timestamps:true
});

module.exports = mongoose.model("Fabricante",FabricanteSchema);