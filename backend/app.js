require("dotenv").config();

const express = require("express");
const cors = require("cors");

const produtosRoutes =
    require("./routes/produtos.routes");


const app = express();


// ======================================================
// MIDDLEWARES
// ======================================================

app.use(
    cors()
);

app.use(
    express.json()
);


// ======================================================
// ROTA PRINCIPAL DA API
// ======================================================

app.use(
    "/api/produtos",
    produtosRoutes
);


// ======================================================
// HEALTH CHECK
// ======================================================

app.get(
    "/api/health",
    (req, res) => {

        res.status(200).json({

            sucesso: true,

            mensagem:
                "API VM Industrial funcionando."

        });

    }
);


// ======================================================
// ROTA NÃO ENCONTRADA
// ======================================================

app.use(
    (req, res) => {

        res.status(404).json({

            sucesso: false,

            mensagem:
                "Rota não encontrada."

        });

    }
);


module.exports = app;