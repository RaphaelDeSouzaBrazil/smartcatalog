const Produto = require("../models/Produto");
const manufacturerImporter = require("./manufacturerImporter");
const categoryImporter = require("./categoryImporter");
const familyImporter = require("./familyImporter");

async function productImporter(produto){

    const fabricante = await manufacturerImporter(

        produto.fabricante

    );

    const categoria = await categoryImporter(

        produto.categoria

    );

    const familia = await familyImporter(

        produto.familia,

        categoria._id

    );

    await Produto.findOneAndUpdate(

        {

            codigo: produto.codigo

        },

        {

            codigo: produto.codigo,

            descricao: produto.descricao,

            slug: produto.slug,

            fabricante: fabricante._id,

            categoria: categoria._id,

            familia: familia._id,

            preco: produto.preco,

            ipi: produto.ipi,

            embalagem: produto.embalagem,

            ean: produto.ean,

            ncm: produto.ncm,

            palavrasChave: produto.palavrasChave,

            dimensoes:{

                comprimento: produto.comprimento,

                largura: produto.largura,

                altura: produto.altura

            },

            peso:{

                bruto: produto.pesoBruto,

                liquido: produto.pesoLiquido

            }

        },

        {

            upsert:true,

            new:true

        }

    );

}

module.exports = productImporter;

