const ENV = "development";

const environments = {

    development: {

        API_BASE_URL: "http://localhost:3000/api",

        IMAGE_BASE_URL: "http://localhost:3000/uploads",

        ITEMS_PER_PAGE: 24,

        SEARCH_DELAY: 250,

        SEARCH_MIN_LENGTH: 2

    },

    homolog: {

        API_BASE_URL: "https://homolog.vmindustrial.com.br/api",

        IMAGE_BASE_URL: "https://homolog.vmindustrial.com.br/uploads",

        ITEMS_PER_PAGE: 24,

        SEARCH_DELAY: 250,

        SEARCH_MIN_LENGTH: 2

    },

    production: {

        API_BASE_URL: "https://catalogo.vmindustrial.com.br/api",

        IMAGE_BASE_URL: "https://catalogo.vmindustrial.com.br/uploads",

        ITEMS_PER_PAGE: 24,

        SEARCH_DELAY: 250,

        SEARCH_MIN_LENGTH: 2

    }

};

const CONFIG = environments[ENV];

export default CONFIG;