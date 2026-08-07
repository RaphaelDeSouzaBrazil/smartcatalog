console.log("search.js carregado");    


document.addEventListener(
    "DOMContentLoaded",
    () => {

        const input =
            document.getElementById("searchInput");

        const button =
            document.getElementById("btnPesquisar");

        const form =
            document.getElementById("formBusca");


        if (!input) {

            console.error(
                "❌ search.js: #searchInput não encontrado."
            );

            return;
        }


        console.log(
            "✅ Sistema de busca carregado."
        );


        if (button) {

            button.addEventListener(
                "click",
                (event) => {

                    event.preventDefault();

                    const termo =
                        input.value.trim();


                    if (!termo) {
                        input.focus();
                        return;
                    }


                    window.location.href =
                        `resultados.html?q=${encodeURIComponent(termo)}`;

                }
            );

        }


        if (form) {

            form.addEventListener(
                "submit",
                (event) => {

                    event.preventDefault();

                    const termo =
                        input.value.trim();


                    if (!termo) {
                        input.focus();
                        return;
                    }


                    window.location.href =
                        `resultados.html?q=${encodeURIComponent(termo)}`;

                }
            );

        }

    }
);