const Produto = require("../models/Produto");

class SearchService {

    async autocomplete(texto) {

        if (!texto || texto.length < 2) {
            return {
                produtos: [],
                categorias: [],
                fabricantes: []
            };
        }

        const regex = new RegExp(texto, "i");

        const produtos = await Produto.find({
            $or: [
                { descricao: regex },
                { codigo: regex },
                { ean: regex },
                { palavrasChave: regex }
            ]
        })
        .populate("categoria")
        .populate("fabricante")
        .limit(8);

        return {
            produtos,
            categorias: [],
            fabricantes: []
        };
    }

}

module.exports = new SearchService();