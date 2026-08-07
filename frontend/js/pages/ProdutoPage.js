import api from "../api.js";

export default class ProdutoPage {

    constructor() {

        this.loading =
            document.querySelector("#produtoLoading");

        this.erro =
            document.querySelector("#produtoErro");

        this.conteudo =
            document.querySelector("#produtoConteudo");

        this.init();

    }

    init() {

        const params =
            new URLSearchParams(
                window.location.search
            );

        const slug =
            params.get("slug");

        if (!slug) {

            this.showErro(
                "Produto não informado."
            );

            return;

        }

        this.carregar(slug);

    }

    async carregar(slug) {

        this.showLoading();

        try {

            const resposta =
                await api.getProduto(slug);

            if (!resposta.sucesso) {

                this.showErro(
                    resposta.mensagem ||
                    "Produto não encontrado."
                );

                return;

            }

            this.render(
                resposta.produto
            );

        }

        catch (erro) {

            console.error(erro);

            this.showErro(
                "Erro ao carregar produto."
            );

        }

    }

    render(produto) {

        this.hideLoading();

        this.conteudo.classList.remove(
            "d-none"
        );

        /*
        =====================================
        IMAGEM
        =====================================
        */

        const imagem =
            document.querySelector("#produtoImagem");

        imagem.src =

            produto.imagens?.length

                ? produto.imagens[0]

                : "./assets/inversores.webp";

        imagem.alt =
            produto.descricao;

        /*
        =====================================
        TITULO
        =====================================
        */

        document.querySelector("#produtoTitulo")

            .textContent =

            produto.descricao;

        /*
        =====================================
        CODIGO SAP
        =====================================
        */

        document.querySelector("#produtoCodigo")

            .textContent =

            produto.codigoSap;

        /*
        =====================================
        FABRICANTE
        =====================================
        */

        document.querySelector("#produtoFabricante")

            .textContent =

            produto.fabricante || "WEG";

        /*
        =====================================
        DEPARTAMENTO
        =====================================
        */

        document.querySelector("#produtoDepartamento")

            .textContent =

            produto.classificacao?.departamento || "-";

        /*
        =====================================
        FAMILIA
        =====================================
        */

        document.querySelector("#produtoFamilia")

            .textContent =

            produto.classificacao?.familia || "-";

        /*
        =====================================
        CATEGORIA
        =====================================
        */

        document.querySelector("#produtoCategoria")

            .textContent =

            produto.classificacao?.categoria || "-";

        /*
        =====================================
        EMBALAGEM
        =====================================
        */

        document.querySelector("#produtoEmbalagem")

            .textContent =

            produto.embalagem || "-";

        /*
        =====================================
        EAN
        =====================================
        */

        document.querySelector("#produtoEAN")

            .textContent =

            produto.ean || "-";

        /*
        =====================================
        NCM
        =====================================
        */

        document.querySelector("#produtoNCM")

            .textContent =

            produto.ncm || "-";

        /*
        =====================================
        DIMENSÕES
        =====================================
        */

        document.querySelector("#produtoComprimento")

            .textContent =

            produto.dimensoes?.comprimento || "-";

        document.querySelector("#produtoLargura")

            .textContent =

            produto.dimensoes?.largura || "-";

        document.querySelector("#produtoAltura")

            .textContent =

            produto.dimensoes?.altura || "-";

        /*
        =====================================
        PESO
        =====================================
        */

        document.querySelector("#produtoPesoBruto")

            .textContent =

            produto.peso?.bruto || "-";

        document.querySelector("#produtoPesoLiquido")

            .textContent =

            produto.peso?.liquido || "-";

        /*
        =====================================
        ESPECIFICAÇÕES
        =====================================
        */

        const tabela =
            document.querySelector(
                "#produtoEspecificacoes"
            );

        tabela.innerHTML = "";

        if (produto.especificacoes) {

            Object.entries(

                produto.especificacoes

            ).forEach(

                ([chave, valor]) => {

                    const tr =
                        document.createElement("tr");

                    tr.innerHTML = `

                        <th>${chave}</th>

                        <td>${valor}</td>

                    `;

                    tabela.appendChild(tr);

                }

            );

        }

    }

    showLoading() {

        this.loading?.classList.remove("d-none");

        this.erro?.classList.add("d-none");

        this.conteudo?.classList.add("d-none");

    }

    hideLoading() {

        this.loading?.classList.add("d-none");

    }

    showErro(texto) {

        this.hideLoading();

        this.erro.classList.remove("d-none");

        this.erro.textContent = texto;

    }

}