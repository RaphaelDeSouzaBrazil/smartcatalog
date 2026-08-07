const Produto = require("../models/Produto");

const {
    normalize
} = require("../helpers/helpers");


/*
=========================================================
ESCAPAR TEXTO PARA REGEX
=========================================================
*/

function escaparRegex(texto) {

    return String(texto || "").replace(
        /[.*+?^${}()|[\]\\]/g,
        "\\$&"
    );

}


/*
=========================================================
LISTAR TODOS
=========================================================
*/

exports.findAll = async () => {

    return Produto.find({
        ativo: true
    })
        .sort({
            descricao: 1
        })
        .lean();

};


/*
=========================================================
BUSCAR POR ID
=========================================================
*/

exports.findById = async (id) => {

    return Produto.findOne({
        _id: id,
        ativo: true
    }).lean();

};


/*
=========================================================
BUSCAR POR SLUG
=========================================================
*/

exports.findBySlug = async (slug) => {

    return Produto.findOne({
        slug,
        ativo: true
    }).lean();

};


/*
=========================================================
BUSCAR POR CLASSIFICAÇÃO
=========================================================

Aceita:

departamento
familia
categoria
pagina
limite

Neste primeiro momento usaremos principalmente:

CONTROLS
DRIVES
=========================================================
*/

exports.findByClassificacao = async ({
    departamento,
    familia,
    categoria,
    pagina = 1,
    limite = 24
}) => {

    pagina =
        Math.max(
            Number(pagina) || 1,
            1
        );


    limite =
        Math.min(
            Math.max(
                Number(limite) || 24,
                1
            ),
            100
        );


    /*
    =====================================================
    FILTRO BASE
    =====================================================
    */

    const filtro = {
        ativo: true
    };


    /*
    =====================================================
    DEPARTAMENTO

    A expressão exige correspondência completa,
    mas ignora diferença entre maiúsculas e minúsculas.

    controls
    CONTROLS
    Controls

    serão tratados da mesma forma.
    =====================================================
    */

    if (departamento) {

        filtro["classificacao.departamento"] =
            new RegExp(
                `^${escaparRegex(
                    String(departamento).trim()
                )}$`,
                "i"
            );

    }


    /*
    =====================================================
    FAMÍLIA
    =====================================================
    */

    if (familia) {

        filtro["classificacao.familia"] =
            new RegExp(
                `^${escaparRegex(
                    String(familia).trim()
                )}$`,
                "i"
            );

    }


    /*
    =====================================================
    CATEGORIA
    =====================================================
    */

    if (categoria) {

        filtro["classificacao.categoria"] =
            new RegExp(
                `^${escaparRegex(
                    String(categoria).trim()
                )}$`,
                "i"
            );

    }


    /*
    =====================================================
    PAGINAÇÃO NO MONGODB
    =====================================================
    */

    const skip =
        (pagina - 1) * limite;


    const [
        total,
        produtos
    ] = await Promise.all([

        Produto.countDocuments(
            filtro
        ),

        Produto.find(
            filtro
        )
            .sort({
                descricao: 1
            })
            .skip(skip)
            .limit(limite)
            .lean()

    ]);


    const totalPaginas =
        total > 0
            ? Math.ceil(
                total / limite
            )
            : 0;


    return {
        pagina,
        limite,
        total,
        totalPaginas,
        produtos
    };

};


/*
=========================================================
BUSCA DE PRODUTOS
=========================================================
*/

exports.search = async (termo) => {

    if (!termo) {
        return [];
    }


    const busca =
        normalize(termo);


    if (!busca) {
        return [];
    }


    const palavras =
        busca
            .split(/\s+/)
            .filter(Boolean);


    const condicoes =
        palavras.map(
            palavra => {

                const regex =
                    new RegExp(
                        escaparRegex(palavra),
                        "i"
                    );


                return {

                    $or: [

                        {
                            descricaoBusca: regex
                        },

                        {
                            descricao: regex
                        },

                        {
                            codigoSap: regex
                        },

                        {
                            ean: regex
                        },

                        {
                            ncm: regex
                        },

                        {
                            fabricante: regex
                        },

                        {
                            "classificacao.departamento":
                                regex
                        },

                        {
                            "classificacao.familia":
                                regex
                        },

                        {
                            "classificacao.categoria":
                                regex
                        },

                        {
                            especificacoes: regex
                        }

                    ]

                };

            }
        );


    return Produto.find({

        ativo: true,

        $and: condicoes

    })
        .sort({
            descricao: 1
        })
        .lean();

};


/*
=========================================================
BUSCAR POR SLUG OU RETORNAR NULL
=========================================================
*/

exports.findBySlugOrFail = async (slug) => {

    return Produto.findOne({
        slug,
        ativo: true
    }).lean();

};