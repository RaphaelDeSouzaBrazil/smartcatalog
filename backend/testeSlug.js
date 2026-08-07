require("dotenv").config();

const conectarBanco = require("./config/database"); // ajuste se o caminho for diferente
const Produto = require("./models/Produto");

(async () => {

    await conectarBanco();

    const produto = await Produto.findOne().lean();

    console.log(produto);

    process.exit();

})();