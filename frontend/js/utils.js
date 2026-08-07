class Utils {

    static money(valor) {

        return Number(valor || 0).toLocaleString(

            "pt-BR",

            {

                style: "currency",

                currency: "BRL"

            }

        );

    }

    static debounce(callback, delay = 300) {

        let timeout;

        return (...args) => {

            clearTimeout(timeout);

            timeout = setTimeout(

                () => callback(...args),

                delay

            );

        };

    }

    static slug(texto) {

        return texto

            .toLowerCase()

            .normalize("NFD")

            .replace(/[\u0300-\u036f]/g, "")

            .replace(/\s+/g, "-");

    }

    static getQuery(name) {

        const params = new URLSearchParams(

            window.location.search

        );

        return params.get(name);

    }

    static image(path){

    if(!path){

        return "assets/images/sem-imagem.png";

    }

    return `${CONFIG.IMAGE_URL}/${path}`;

}

}

