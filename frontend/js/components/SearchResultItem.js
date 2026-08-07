import CONFIG from "../config.js";

export default function SearchResultItem(produto) {

    if (!produto) {
        return document.createDocumentFragment();
    }

    const slug =
        String(produto.slug || "").trim();

    const descricao =
        String(
            produto.descricao ||
            "Produto WEG"
        ).trim();

    const codigoSap =
        String(
            produto.codigoSap ||
            ""
        ).trim();

    const fabricante =
        String(
            produto.fabricante ||
            "WEG"
        ).trim();


    /*
    =====================================================
    CARD PRINCIPAL
    =====================================================
    */

    const card =
        document.createElement("article");

    card.className =
        "search-product-card";


    /*
    =====================================================
    IMAGEM
    =====================================================
    */

    const imageWrapper =
        document.createElement("div");

    imageWrapper.className =
        "search-product-image-wrapper";


    const image =
        document.createElement("img");

    image.className =
        "search-product-image";

    image.src =
        getProductImage(produto);

    image.alt =
        descricao;

    image.loading =
        "lazy";


    image.addEventListener(
        "error",
        () => {

            image.src =
                "./assets/inversores.webp";

        },
        {
            once: true
        }
    );


    imageWrapper.appendChild(
        image
    );


    /*
    =====================================================
    CONTEÚDO
    =====================================================
    */

    const content =
        document.createElement("div");

    content.className =
        "search-product-content";


    const title =
        document.createElement("h3");

    title.className =
        "search-product-title";

    title.textContent =
        descricao;


    const meta =
        document.createElement("div");

    meta.className =
        "search-product-meta";


    const manufacturer =
        document.createElement("span");

    manufacturer.className =
        "search-product-manufacturer";

    manufacturer.textContent =
        fabricante;


    meta.appendChild(
        manufacturer
    );


    if (codigoSap) {

        const code =
            document.createElement("span");

        code.className =
            "search-product-code";

        code.textContent =
            `Código SAP: ${codigoSap}`;

        meta.appendChild(
            code
        );

    }


    /*
    =====================================================
    BOTÃO
    =====================================================
    */

    const button =
        document.createElement("a");

    button.className =
        "search-product-button";

    button.textContent =
        "Ver produto";


    if (slug) {

        button.href =
            `produto.html?slug=${encodeURIComponent(slug)}`;

    } else {

        button.href =
            "#";

        button.classList.add(
            "disabled"
        );

        button.setAttribute(
            "aria-disabled",
            "true"
        );

        button.addEventListener(
            "click",
            event => {

                event.preventDefault();

            }
        );

    }


    /*
    =====================================================
    MONTAGEM
    =====================================================
    */

    content.appendChild(
        title
    );

    content.appendChild(
        meta
    );

    content.appendChild(
        button
    );


    card.appendChild(
        imageWrapper
    );

    card.appendChild(
        content
    );


    /*
    O clique no restante do card também abre o produto.
    O botão continua funcionando normalmente.
    */

    if (slug) {

        card.setAttribute(
            "role",
            "link"
        );

        card.tabIndex =
            0;


        card.addEventListener(
            "click",
            event => {

                if (
                    event.target.closest(
                        ".search-product-button"
                    )
                ) {

                    return;

                }


                window.location.href =
                    `produto.html?slug=${encodeURIComponent(slug)}`;

            }
        );


        card.addEventListener(
            "keydown",
            event => {

                if (
                    event.key === "Enter" ||
                    event.key === " "
                ) {

                    event.preventDefault();


                    window.location.href =
                        `produto.html?slug=${encodeURIComponent(slug)}`;

                }

            }
        );

    }


    return card;

}


/*
=========================================================
IMAGEM DO PRODUTO
=========================================================
*/

function getProductImage(produto) {

    if (
        !Array.isArray(produto?.imagens) ||
        produto.imagens.length === 0
    ) {

        return "./assets/inversores.webp";

    }


    const image =
        String(
            produto.imagens[0] || ""
        ).trim();


    if (!image) {

        return "./assets/inversores.webp";

    }


    if (
        image.startsWith("http://") ||
        image.startsWith("https://") ||
        image.startsWith("data:")
    ) {

        return image;

    }


    return (
        `${CONFIG.IMAGE_BASE_URL}/` +
        image.replace(/^\/+/, "")
    );

}