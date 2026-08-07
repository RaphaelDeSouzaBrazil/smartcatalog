document.addEventListener(
    "DOMContentLoaded",
    iniciarProduto
);


async function iniciarProduto() {

    const params =
        new URLSearchParams(
            window.location.search
        );


    const slug =
        params.get("slug");


    if (!slug) {

        mostrarErro(
            "Produto não informado."
        );

        return;

    }


    try {

        const url =
            `${CONFIG.API_BASE_URL}/produtos/slug/${encodeURIComponent(slug)}`;


        const response =
            await fetch(
                url,
                {
                    method: "GET",

                    headers: {
                        "Accept": "application/json"
                    }
                }
            );


        if (!response.ok) {

            if (response.status === 404) {

                throw new Error(
                    "Produto não encontrado."
                );

            }


            throw new Error(
                `Erro HTTP ${response.status}`
            );

        }


        const data =
            await response.json();


        if (
            !data.sucesso ||
            !data.produto
        ) {

            throw new Error(
                data.mensagem ||
                "Produto não encontrado."
            );

        }


        renderizarProduto(
            data.produto
        );

    }

    catch (error) {

        console.error(
            "Erro ao carregar produto:",
            error
        );


        mostrarErro(
            error.message ||
            "Não foi possível carregar o produto."
        );

    }

}


function renderizarProduto(produto) {

    /*
     * TÍTULO
     */

    const titulo =
        document.getElementById(
            "produtoTitulo"
        );


    if (titulo) {

        titulo.textContent =
            produto.descricao ||
            "Produto WEG";

    }


    /*
     * DESCRIÇÃO
     */

    const descricao =
        document.getElementById(
            "produtoDescricao"
        );


    if (descricao) {

        descricao.textContent =
            produto.descricao ||
            "";

    }


    /*
     * CÓDIGO SAP
     */

    const codigoSap =
        document.getElementById(
            "produtoCodigoSap"
        );


    if (codigoSap) {

        codigoSap.textContent =
            produto.codigoSap
                ? `Código SAP: ${produto.codigoSap}`
                : "";

    }


    /*
     * FABRICANTE
     */

    const fabricante =
        document.getElementById(
            "produtoFabricante"
        );


    if (fabricante) {

        fabricante.textContent =
            produto.fabricante ||
            "WEG";

    }


    /*
     * EAN
     */

    const ean =
        document.getElementById(
            "produtoEan"
        );


    if (ean) {

        ean.textContent =
            produto.ean ||
            "Não informado";

    }


    /*
     * NCM
     */

    const ncm =
        document.getElementById(
            "produtoNcm"
        );


    if (ncm) {

        ncm.textContent =
            produto.ncm ||
            "Não informado";

    }


    /*
     * EMBALAGEM
     */

    const embalagem =
        document.getElementById(
            "produtoEmbalagem"
        );


    if (embalagem) {

        embalagem.textContent =
            produto.embalagem ||
            "Não informado";

    }


    /*
     * DEPARTAMENTO
     */

    const departamento =
        document.getElementById(
            "produtoDepartamento"
        );


    if (departamento) {

        departamento.textContent =
            produto.classificacao?.departamento ||
            "Não informado";

    }


    /*
     * FAMÍLIA
     */

    const familia =
        document.getElementById(
            "produtoFamilia"
        );


    if (familia) {

        familia.textContent =
            produto.classificacao?.familia ||
            "Não informado";

    }


    /*
     * CATEGORIA
     */

    const categoria =
        document.getElementById(
            "produtoCategoria"
        );


    if (categoria) {

        categoria.textContent =
            produto.classificacao?.categoria ||
            "Não informado";

    }


    /*
     * DIMENSÕES
     */

    const comprimento =
        document.getElementById(
            "produtoComprimento"
        );


    if (comprimento) {

        comprimento.textContent =
            formatarNumero(
                produto.dimensoes?.comprimento
            );

    }


    const largura =
        document.getElementById(
            "produtoLargura"
        );


    if (largura) {

        largura.textContent =
            formatarNumero(
                produto.dimensoes?.largura
            );

    }


    const altura =
        document.getElementById(
            "produtoAltura"
        );


    if (altura) {

        altura.textContent =
            formatarNumero(
                produto.dimensoes?.altura
            );

    }


    /*
     * PESO
     */

    const pesoBruto =
        document.getElementById(
            "produtoPesoBruto"
        );


    if (pesoBruto) {

        pesoBruto.textContent =
            formatarNumero(
                produto.peso?.bruto
            );

    }


    const pesoLiquido =
        document.getElementById(
            "produtoPesoLiquido"
        );


    if (pesoLiquido) {

        pesoLiquido.textContent =
            formatarNumero(
                produto.peso?.liquido
            );

    }


    /*
     * IMAGEM
     */

    const imagem =
        document.getElementById(
            "produtoImagem"
        );


    if (imagem) {

        const imagemProduto =
            obterImagemProduto(
                produto
            );


        imagem.src =
            imagemProduto;


        imagem.alt =
            produto.descricao ||
            "Produto WEG";

    }


    /*
     * ESCONDE LOADING
     */

    const loading =
        document.getElementById(
            "produtoLoading"
        );


    if (loading) {

        loading.classList.add(
            "d-none"
        );

    }


    /*
     * MOSTRA CONTEÚDO
     */

    const conteudo =
        document.getElementById(
            "produtoConteudo"
        );


    if (conteudo) {

        conteudo.classList.remove(
            "d-none"
        );

    }

}


function obterImagemProduto(produto) {

    if (
        Array.isArray(produto.imagens) &&
        produto.imagens.length > 0
    ) {

        return produto.imagens[0];

    }


    return "./assets/inversores.webp";

}


function formatarNumero(valor) {

    if (
        valor === null ||
        valor === undefined ||
        valor === ""
    ) {

        return "Não informado";

    }


    return String(valor);

}


function mostrarErro(mensagem) {

    const loading =
        document.getElementById(
            "produtoLoading"
        );


    if (loading) {

        loading.classList.add(
            "d-none"
        );

    }


    const erro =
        document.getElementById(
            "produtoErro"
        );


    if (erro) {

        erro.textContent =
            mensagem;


        erro.classList.remove(
            "d-none"
        );


        return;

    }


    console.error(
        mensagem
    );

}