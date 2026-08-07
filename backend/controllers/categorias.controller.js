const service = require("../services/categorias.service");

exports.findAll = async (req, res) => {

    try {

        const categorias = await service.findAll();

        res.json(categorias);

    }

    catch (erro) {

        console.error(erro);

        res.status(500).json({

            message: "Erro ao listar categorias."

        });

    }

};