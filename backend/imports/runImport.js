require("dotenv").config();

const mongoose = require("mongoose");

const excelReader = require("../pipeline/excelReader");

const normalizar = require("../pipeline/dataNormalizer");

const importarProduto = require("../pipeline/productImporter");

async function executarImportacao(){

    await mongoose.connect(process.env.MONGO_URI);

    console.log("");

    console.log("===================================");

    console.log("MongoDB conectado.");

    console.log("===================================");

    console.log("");

    const registros = excelReader("./arquivos/produtos.xlsx");

    console.log(`Foram encontrados ${registros.length} registros.`);

    let contador = 0;

    for(const linha of registros){

        const produto = normalizar(linha);

        await importarProduto(produto);

        contador++;

        if(contador % 100 === 0){

            console.log(`${contador} produtos importados`);

        }

    }

    console.log("");

    console.log("===================================");

    console.log("Importação concluída.");

    console.log(`${contador} produtos processados.`);

    console.log("===================================");

    console.log("");

    process.exit();

}

executarImportacao();