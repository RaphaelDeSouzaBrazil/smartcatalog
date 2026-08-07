class Filters {

    constructor(containerSelector) {

        this.container = document.querySelector(containerSelector);

        this.categoria = "";

        this.fabricante = "";

        this.init();

    }

    async init() {

        if (!this.container) {

            return;

        }

        try {

            const categorias =
                await searchService.categorias();

            const fabricantes =
                await searchService.fabricantes();

            this.render(categorias, fabricantes);

        }

        catch (erro) {

            console.error(erro);

        }

    }

    render(categorias, fabricantes) {

        this.container.innerHTML = "";

        const categoriaBox =
            this.createCategoriaBox(categorias);

        const fabricanteBox =
            this.createFabricanteBox(fabricantes);

        this.container.appendChild(categoriaBox);

        this.container.appendChild(fabricanteBox);

    }

    createCategoriaBox(categorias) {

        const card = document.createElement("div");

        card.className = "card mb-4";

        const body = document.createElement("div");

        body.className = "card-body";

        const title = document.createElement("h5");

        title.textContent = "Categorias";

        body.appendChild(title);

        categorias.forEach(categoria => {

            const div = document.createElement("div");

            div.className = "form-check";

            const radio = document.createElement("input");

            radio.type = "radio";

            radio.name = "categoria";

            radio.className = "form-check-input";

            radio.value = categoria.nome;

            radio.id = `cat-${categoria._id}`;

            radio.addEventListener("change", () => {

                this.categoria = categoria.nome;

                this.dispatch();

            });

            const label = document.createElement("label");

            label.className = "form-check-label";

            label.htmlFor = radio.id;

            label.textContent =
                `${categoria.nome} (${categoria.total})`;

            div.appendChild(radio);

            div.appendChild(label);

            body.appendChild(div);

        });

        card.appendChild(body);

        return card;

    }

    createFabricanteBox(fabricantes) {

        const card = document.createElement("div");

        card.className = "card";

        const body = document.createElement("div");

        body.className = "card-body";

        const title = document.createElement("h5");

        title.textContent = "Fabricantes";

        body.appendChild(title);

        fabricantes.forEach(fabricante => {

            const div = document.createElement("div");

            div.className = "form-check";

            const radio = document.createElement("input");

            radio.type = "radio";

            radio.name = "fabricante";

            radio.className = "form-check-input";

            radio.value = fabricante.nome;

            radio.id = `fab-${fabricante._id}`;

            radio.addEventListener("change", () => {

                this.fabricante = fabricante.nome;

                this.dispatch();

            });

            const label = document.createElement("label");

            label.className = "form-check-label";

            label.htmlFor = radio.id;

            label.textContent =
                `${fabricante.nome} (${fabricante.total})`;

            div.appendChild(radio);

            div.appendChild(label);

            body.appendChild(div);

        });

        card.appendChild(body);

        return card;

    }

    dispatch() {

        document.dispatchEvent(

            new CustomEvent(

                "filtersChanged",

                {

                    detail: {

                        categoria: this.categoria,

                        fabricante: this.fabricante

                    }

                }

            )

        );

    }

}