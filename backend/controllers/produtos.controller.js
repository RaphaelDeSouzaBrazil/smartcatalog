const produtosService =
    require("../services/produtos.service.js");


/*
=========================================================
LISTAR TODOS
=========================================================
*/

exports.findAll = async (req, res) => {

    try {

        const produtos =
            await produtosService.findAll();


        return res.json({

            sucesso: true,

            total:
                produtos.length,

            produtos

        });

    } catch (error) {

        console.error(
            "Erro ao listar produtos:",
            error
        );


        return res.status(500).json({

            sucesso: false,

            mensagem:
                "Erro ao consultar produtos."

        });

    }

};


/*
=========================================================
BUSCAR POR ID
=========================================================
*/

exports.findById = async (req, res) => {

    try {

        const produto =
            await produtosService.findById(
                req.params.id
            );


        if (!produto) {

            return res.status(404).json({

                sucesso: false,

                mensagem:
                    "Produto não encontrado."

            });

        }


        return res.json({

            sucesso: true,

            produto

        });

    } catch (error) {

        console.error(
            "Erro ao buscar produto por ID:",
            error
        );


        return res.status(500).json({

            sucesso: false,

            mensagem:
                "Erro ao consultar produto."

        });

    }

};


/*
=========================================================
BUSCAR POR SLUG
=========================================================
*/

exports.findBySlug = async (req, res) => {

    try {

        const produto =
            await produtosService.findBySlug(
                req.params.slug
            );


        if (!produto) {

            return res.status(404).json({

                sucesso: false,

                mensagem:
                    "Produto não encontrado."

            });

        }


        return res.json({

            sucesso: true,

            produto

        });

    } catch (error) {

        console.error(
            "Erro ao buscar produto por slug:",
            error
        );


        return res.status(500).json({

            sucesso: false,

            mensagem:
                "Erro ao consultar produto."

        });

    }

};


/*
=========================================================
BUSCAR POR CLASSIFICAÇÃO
=========================================================
*/

exports.findByClassificacao = async (
    req,
    res
) => {

    try {

        const departamento =
            String(
                req.query.departamento || ""
            ).trim();


        const familia =
            String(
                req.query.familia || ""
            ).trim();


        const categoria =
            String(
                req.query.categoria || ""
            ).trim();


        /*
        Pelo menos um filtro precisa ser enviado.
        */

        if (
            !departamento &&
            !familia &&
            !categoria
        ) {

            return res.status(400).json({

                sucesso: false,

                mensagem:
                    "Informe departamento, família ou categoria."

            });

        }


        const pagina =
            Math.max(
                parseInt(
                    req.query.pagina,
                    10
                ) || 1,
                1
            );


        const limite =
            Math.min(
                Math.max(
                    parseInt(
                        req.query.limite,
                        10
                    ) || 24,
                    1
                ),
                100
            );


        const resultado =
            await produtosService.findByClassificacao({

                departamento,

                familia,

                categoria,

                pagina,

                limite

            });


        return res.json({

            sucesso: true,

            filtros: {

                departamento:
                    departamento || null,

                familia:
                    familia || null,

                categoria:
                    categoria || null

            },

            pagina:
                resultado.pagina,

            limite:
                resultado.limite,

            total:
                resultado.total,

            totalPaginas:
                resultado.totalPaginas,

            produtos:
                resultado.produtos

        });

    } catch (error) {

        console.error(
            "Erro ao consultar classificação:",
            error
        );


        return res.status(500).json({

            sucesso: false,

            mensagem:
                "Erro ao consultar produtos por classificação."

        });

    }

};


/*
=========================================================
BUSCA DE PRODUTOS
=========================================================
*/

exports.search = async (req, res) => {

    try {

        const termo =
            String(
                req.query.q || ""
            ).trim();


        if (termo.length < 2) {

            return res.json({

                sucesso: true,

                termo,

                pagina: 1,

                limite: 24,

                total: 0,

                totalPaginas: 0,

                produtos: []

            });

        }


        const produtos =
            await produtosService.search(
                termo
            );


        const pagina =
            Math.max(
                parseInt(
                    req.query.pagina,
                    10
                ) || 1,
                1
            );


        const limite =
            Math.min(
                Math.max(
                    parseInt(
                        req.query.limite,
                        10
                    ) || 24,
                    1
                ),
                100
            );


        const total =
            produtos.length;


        const totalPaginas =
            total > 0
                ? Math.ceil(
                    total / limite
                )
                : 0;


        const inicio =
            (pagina - 1) * limite;


        const produtosPagina =
            produtos.slice(
                inicio,
                inicio + limite
            );


        return res.json({

            sucesso: true,

            termo,

            pagina,

            limite,

            total,

            totalPaginas,

            produtos:
                produtosPagina

        });

    } catch (error) {

        console.error(
            "Erro na busca de produtos:",
            error
        );


        return res.status(500).json({

            sucesso: false,

            mensagem:
                "Erro ao realizar busca."

        });

    }

};