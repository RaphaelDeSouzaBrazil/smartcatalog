import SearchBox from "./components/SearchBox.js";
import ProdutoPage from "./pages/ProdutoPage.js";

document.addEventListener(

    "DOMContentLoaded",

    () => {

        /*
        ==========================
        BUSCA DA NAVBAR
        ==========================
        */

        new SearchBox();

        /*
        ==========================
        PÁGINA DO PRODUTO
        ==========================
        */

        new ProdutoPage();

    }

);