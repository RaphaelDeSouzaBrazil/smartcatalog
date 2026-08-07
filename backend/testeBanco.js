require("dotenv").config();

const mongoose = require("mongoose");
const Produto = require("./models/Produto");

async function testar() {

    try {

        await mongoose.connect(
            process.env.MONGO_URI
        );

        console.log("\n✅ MongoDB conectado\n");


        const total =
            await Produto.countDocuments();

        console.log(
            "TOTAL DE PRODUTOS:",
            total
        );


        const produtos =
            await Produto.find({})
                .limit(20)
                .lean();


        console.log(
            "\nPRIMEIROS PRODUTOS:\n"
        );


        produtos.forEach(
            (produto, index) => {

                console.log(
                    `\n--- PRODUTO ${index + 1} ---`
                );

                console.log(
                    "ID:",
                    produto._id
                );

                console.log(
                    "Código SAP:",
                    produto.codigoSap
                );

                console.log(
                    "Descrição:",
                    produto.descricao
                );

                console.log(
                    "Descrição Busca:",
                    produto.descricaoBusca
                );

                console.log(
                    "Fabricante:",
                    produto.fabricante
                );

            }
        );


        /*
        ==============================================
        PROCURA MOTOR SEM NENHUMA REGRA
        ==============================================
        */

        const motores =
            await Produto.find({

                descricao: {
                    $regex: "motor",
                    $options: "i"
                }

            })
            .limit(20)
            .lean();


        console.log(
            "\n\n======================================"
        );

        console.log(
            "PRODUTOS COM 'MOTOR' NA DESCRIÇÃO:"
        );

        console.log(
            "======================================\n"
        );


        console.log(
            "Quantidade:",
            motores.length
        );


        motores.forEach(
            produto => {

                console.log(
                    "-",
                    produto.descricao
                );

            }
        );


        await mongoose.disconnect();

    }

    catch (error) {

        console.error(
            "\n❌ ERRO:"
        );

        console.error(error);

        process.exit(1);

    }

}


testar();