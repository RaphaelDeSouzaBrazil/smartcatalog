import api from "../api.js";

import CONFIG from "../config.js";

import SearchResultItem from "../components/SearchResultItem.js";

export default class ResultadosPage {

    constructor() {

        this.produtos = [];

        this.pagina = 1;

        this.termo = "";

        this.sort = "relevance";

        this.cacheDom();

        this.init();

    }

    cacheDom() {

        this.grid =
            document.querySelector("#resultadosProdutos");

        this.loading =
            document.querySelector("#resultadoLoading");

        this.empty =
            document.querySelector("#resultadoVazio");

        this.titulo =
            document.querySelector("#tituloResultados");

        this.texto =
            document.querySelector("#textoResultados");

        this.pagination =
            document.querySelector("#pagination");

        this.selectSort =
            document.querySelector("#sort");

    }

    async init() {

        this.termo =
            new URLSearchParams(

                window.location.search

            ).get("q") || "";

        if (!this.termo) {

            this.showEmpty();

            return;

        }

        this.selectSort?.addEventListener(

            "change",

            () => {

                this.sort = this.selectSort.value;

                this.render();

            }

        );

        await this.load();

    }

    async load() {

        try {

            this.showLoading();

            const resposta =
                await api.search(this.termo);

            this.produtos =
                resposta.produtos || [];

            this.hideLoading();

            this.render();

        }

        catch (e) {

            console.error(e);

            this.showError();

        }

    }

    render() {

        this.grid.innerHTML = "";

        let lista = [...this.produtos];

        switch (this.sort) {

            case "az":

                lista.sort(

                    (a,b)=>

                        a.descricao.localeCompare(

                            b.descricao,

                            "pt-BR"

                        )

                );

                break;

            case "za":

                lista.sort(

                    (a,b)=>

                        b.descricao.localeCompare(

                            a.descricao,

                            "pt-BR"

                        )

                );

                break;

        }

        const inicio =

            (this.pagina-1)

            *

            CONFIG.ITEMS_PER_PAGE;

        const fim =

            inicio +

            CONFIG.ITEMS_PER_PAGE;

        const pagina =

            lista.slice(

                inicio,

                fim

            );

        if (!pagina.length) {

            this.showEmpty();

            return;

        }

        pagina.forEach(

            produto =>

                this.grid.appendChild(

                    SearchResultItem(produto)

                )

        );

        this.titulo.textContent =

            `Resultados para "${this.termo}"`;

        this.texto.textContent =

            `${lista.length} produto(s) encontrado(s)`;

        this.renderPagination(

            lista.length

        );

    }

    renderPagination(totalItens) {

        this.pagination.innerHTML = "";

        const totalPaginas =

            Math.ceil(

                totalItens /

                CONFIG.ITEMS_PER_PAGE

            );

        if (totalPaginas <= 1)

            return;

        for (

            let i = 1;

            i <= totalPaginas;

            i++

        ) {

            const botao =

                document.createElement("button");

            botao.className =

                "btn btn-sm me-2 " +

                (

                    i===this.pagina

                    ?

                    "btn-success"

                    :

                    "btn-outline-success"

                );

            botao.textContent = i;

            botao.onclick = () => {

                this.pagina = i;

                this.render();

                window.scrollTo({

                    top:0,

                    behavior:"smooth"

                });

            };

            this.pagination.appendChild(botao);

        }

    }

    showLoading() {

        this.loading?.classList.remove("d-none");

        this.empty?.classList.add("d-none");

    }

    hideLoading() {

        this.loading?.classList.add("d-none");

    }

    showEmpty() {

        this.hideLoading();

        this.grid.innerHTML = "";

        this.empty?.classList.remove("d-none");

    }

    showError() {

        this.hideLoading();

        this.grid.innerHTML = "";

        this.empty?.classList.remove("d-none");

        this.texto.textContent =

            "Erro ao carregar produtos.";

    }

}