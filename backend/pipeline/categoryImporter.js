const Categoria = require("../models/Categoria");
const gerarSlug = require("./slugGenerator");

async function categoryImporter(nome){

    if(!nome){

        nome = "Sem Categoria";

    }

    let categoria = await Categoria.findOne({

        nome

    });

    if(categoria){

        return categoria;

    }

    categoria = await Categoria.create({

        nome,

        slug: gerarSlug(nome)

    });

    return categoria;

}

module.exports = categoryImporter;