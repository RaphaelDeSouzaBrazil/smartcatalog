const mongoose = require("mongoose");

const ProdutoSchema = new mongoose.Schema({

    codigoSap: {
        type: String,
        required: true,
        unique: true,
        index: true
    },

    descricao: {
        type: String,
        required: true
    },

    descricaoBusca: {
        type: String,
        required: true,
        index: true
    },

    slug: {
        type: String,
        required: true,
        unique: true,
        index: true
    },

    fabricante: {
        type: String,
        default: "WEG",
        index: true
    },

    classificacao: {

        departamento: {
            type: String,
            index: true
        },

        familia: {
            type: String,
            index: true
        },

        categoria: {
            type: String,
            index: true
        }

    },

    embalagem: String,

    ean: {
        type: String,
        index: true
    },

    ncm: String,

    dimensoes: {

        comprimento: Number,

        largura: Number,

        altura: Number

    },

    peso: {

        unidade: String,

        bruto: Number,

        liquido: Number

    },

    especificacoes: {
        type: mongoose.Schema.Types.Mixed,
        default: {}
    },

    imagens: {
        type: [String],
        default: []
    },

    ativo: {
        type: Boolean,
        default: true
    }

}, {

    timestamps: true

});

module.exports = mongoose.model("Produto", ProdutoSchema);