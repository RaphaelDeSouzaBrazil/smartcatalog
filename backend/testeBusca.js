require("dotenv").config();

const mongoose = require("mongoose");
const Produto = require("./models/Produto");

async function testarBusca() {

    try {

        await mongoose.connect(
            process.env.MONGO_URI
        );

        console.log("\n=================================");
        console.log("      TESTE DO BANCO");
        console.log("=================================\n");


        const total =
            await Produto.countDocuments();

        console.log(
            "TOTAL NO MONGODB:",
            total
        );


        /*
        =====================================================
        TERMOS QUE QUEREMOS TESTAR
        =====================================================
        */

        const termos = [
            "motor",
            "motores",
            "rele",
            "reles",
            "disjuntor",
            "contator",
            "inversor",
            "botao",
            "botoes",
            "sensor",
            "chave"
        ];


        /*
        =====================================================
        TESTA CADA TERMO
        =====================================================
        */

        for (
            const termo of termos
        ) {

            const quantidade =
                await Produto.countDocuments({

                    $or: [

                        {
                            descricao: {
                                $regex: termo,
                                $options: "i"
                            }
                        },

                        {
                            descricaoBusca: {
                                $regex: termo,
                                $options: "i"
                            }
                        }

                    ]

                });


            console.log(
                `${termo.padEnd(15)} -> ${quantidade} produtos`
            );

        }


        /*
        =====================================================
        MOSTRA ALGUNS MOTORES
        =====================================================
        */

        console.log(
            "\n================================="
        );

        console.log(
            "EXEMPLOS DE MOTORES"
        );

        console.log(
            "=================================\n"
        );


        const motores =
            await Produto.find({

                $or: [

                    {
                        descricao: {
                            $regex: "motor",
                            $options: "i"
                        }
                    },

                    {
                        descricaoBusca: {
                            $regex: "motor",
                            $options: "i"
                        }
                    }

                ]

            })

            .limit(10)

            .lean();


        motores.forEach(
            (produto, index) => {

                console.log(
                    `${index + 1}. ${produto.descricao}`
                );

            }
        );


        /*
        =====================================================
        MOSTRA ALGUNS RELÉS
        =====================================================
        */

        console.log(
            "\n================================="
        );

        console.log(
            "EXEMPLOS DE RELES"
        );

        console.log(
            "=================================\n"
        );


        const reles =
            await Produto.find({

                $or: [

                    {
                        descricao: {
                            $regex: "rele",
                            $options: "i"
                        }
                    },

                    {
                        descricaoBusca: {
                            $regex: "rele",
                            $options: "i"
                        }
                    }

                ]

            })

            .limit(30)

            .lean();


        reles.forEach(
            (produto, index) => {

                console.log(
                    `${index + 1}. ${produto.descricao}`
                );

            }
        );


        await mongoose.disconnect();


        console.log(
            "\n================================="
        );

        console.log(
            "TESTE FINALIZADO"
        );

        console.log(
            "=================================\n"
        );

    }

    catch (error) {

        console.error(
            "\n❌ ERRO:"
        );

        console.error(error);

        process.exit(1);

    }

}


testarBusca();