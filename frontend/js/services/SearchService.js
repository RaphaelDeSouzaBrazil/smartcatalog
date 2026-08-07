const CONFIG = {
    API_BASE_URL: "http://localhost:3000/api"
};


const SearchService = {

    async search(
        termo,
        pagina = 1,
        limite = 24
    ) {

        if (!termo || !termo.trim()) {

            return {
                sucesso: true,
                termo: "",
                pagina: 1,
                limite,
                total: 0,
                totalPaginas: 0,
                produtos: []
            };

        }


        const params = new URLSearchParams({

            q: termo.trim(),

            page: pagina,

            limit: limite

        });


        const url =
            `${CONFIG.API_BASE_URL}/produtos/search?${params.toString()}`;


        try {

            const response =
                await fetch(url);


            if (!response.ok) {

                throw new Error(
                    `Erro HTTP ${response.status}`
                );

            }


            const data =
                await response.json();


            /*
            ==============================================
            NORMALIZA A RESPOSTA
            ==============================================
            */

            return {

                sucesso:
                    data.sucesso !== false,

                termo:
                    data.termo || termo,

                pagina:
                    data.pagina || pagina,

                limite:
                    data.limite || limite,

                total:
                    Number(data.total || 0),

                totalPaginas:
                    Number(data.totalPaginas || 0),

                produtos:
                    Array.isArray(data.produtos)
                        ? data.produtos
                        : []

            };

        }

        catch (error) {

            console.error(
                "❌ Erro na busca:",
                error
            );


            return {

                sucesso: false,

                termo,

                pagina,

                limite,

                total: 0,

                totalPaginas: 0,

                produtos: [],

                erro: error.message

            };

        }

    }

};


window.SearchService = SearchService;