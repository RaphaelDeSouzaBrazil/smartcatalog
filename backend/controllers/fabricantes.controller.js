const service = require("../services/fabricantes.service");

exports.findAll = async (req, res) => {

    try {

        const fabricantes = await service.findAll();

        res.json(fabricantes);

    }

    catch (erro) {

        console.error(erro);

        res.status(500).json({

            message: "Erro ao listar fabricantes."

        });

    }

};