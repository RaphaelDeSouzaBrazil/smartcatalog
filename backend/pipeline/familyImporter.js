const Familia = require("../models/Familia");
const gerarSlug = require("./slugGenerator");

async function familyImporter(nome,categoriaId){

    if(!nome){

        nome = "Sem Família";

    }

    let familia = await Familia.findOne({

        nome

    });

    if(familia){

        return familia;

    }

    familia = await Familia.create({

        nome,

        categoria: categoriaId,

        slug: gerarSlug(nome)

    });

    return familia;

}

module.exports = familyImporter;