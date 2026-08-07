const Fabricante = require("../models/Fabricante");
const gerarSlug = require("./slugGenerator");

async function manufacturerImporter(nome){

    if(!nome || nome.trim() === ""){

        nome = "WEG";

    }

    let fabricante = await Fabricante.findOne({

        nome

    });

    if(fabricante){

        return fabricante;

    }

    fabricante = await Fabricante.create({

        nome,

        slug: gerarSlug(nome)

    });

    return fabricante;

}

module.exports = manufacturerImporter;