require("dotenv").config();

const app = require("./app");

const connectDatabase =
    require("./config/database");


const PORT =
    process.env.PORT || 3000;


async function iniciarServidor() {

    try {

        await connectDatabase();


        app.listen(
            PORT,
            () => {

                console.log("");
                console.log(
                    "================================"
                );

                console.log(
                    " VM INDUSTRIAL API"
                );

                console.log(
                    "================================"
                );

                console.log(
                    `Servidor: http://localhost:${PORT}`
                );

                console.log(
                    `API: http://localhost:${PORT}/api/produtos`
                );

                console.log(
                    `Busca: http://localhost:${PORT}/api/produtos/search?q=motor`
                );

                console.log(
                    "================================"
                );

                console.log("");

            }
        );

    }

    catch (error) {

        console.error(
            "Não foi possível iniciar o servidor."
        );

        console.error(error);

        process.exit(1);

    }

}


iniciarServidor();