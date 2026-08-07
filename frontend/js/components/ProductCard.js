function criarProductCard(produto) {

    const card =
        document.createElement("div");

    card.className =
        "col-12 col-sm-6 col-lg-4 col-xl-3 mb-4";


    const descricao =
        produto.descricao ||
        "Produto WEG";


    const codigo =
        produto.codigoSap ||
        "";


    const fabricante =
        produto.fabricante ||
        "WEG";


    const slug =
        produto.slug ||
        "";


    const imagem =
        Array.isArray(produto.imagens) &&
        produto.imagens.length > 0

            ? produto.imagens[0]

            : null;


    card.innerHTML = `

        <div
            class="card h-100 border-0 shadow-sm product-card"
            style="cursor: pointer;"
        >

            <div
                class="card-body d-flex flex-column"
            >

                <div
                    class="mb-3 text-center"
                    style="height: 180px;"
                >

                    ${
                        imagem

                        ? `
                            <img
                                src="${imagem}"
                                alt="${descricao}"
                                class="img-fluid"
                                style="
                                    max-height: 180px;
                                    object-fit: contain;
                                "
                            >
                        `

                        : `
                            <div
                                class="d-flex
                                       align-items-center
                                       justify-content-center
                                       h-100
                                       text-muted"
                            >

                                <i
                                    class="bi bi-box-seam"
                                    style="font-size: 4rem;"
                                ></i>

                            </div>
                        `
                    }

                </div>


                <div class="mb-2">

                    <small
                        class="text-muted"
                    >
                        ${fabricante}
                    </small>

                </div>


                <h5
                    class="card-title"
                >
                    ${descricao}
                </h5>


                ${
                    codigo

                    ? `
                        <p
                            class="card-text
                                   text-muted
                                   small
                                   mb-3"
                        >
                            Código SAP:
                            <strong>
                                ${codigo}
                            </strong>
                        </p>
                    `

                    : ""
                }


                <div
                    class="mt-auto"
                >

                    <button
                        type="button"
                        class="btn btn-outline-success w-100"
                    >
                        Ver produto
                    </button>

                </div>

            </div>

        </div>

    `;


    /*
    ==============================================
    CLIQUE NO CARD
    ==============================================
    */

    card
        .querySelector(".product-card")
        .addEventListener(
            "click",
            () => {

                if (!slug) {

                    console.warn(
                        "Produto sem slug:",
                        produto
                    );

                    return;

                }


                window.location.href =
                    `produto.html?slug=${encodeURIComponent(slug)}`;

            }
        );


    return card;

}


window.criarProductCard =
    criarProductCard;