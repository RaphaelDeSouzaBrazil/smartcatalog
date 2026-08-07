const searchService = require("../services/search.service");

exports.autocomplete = async (req, res) => {

    try {

        const resultado = await searchService.autocomplete(req.query.q);

        res.json(resultado);

    } catch (err) {

        res.status(500).json({
            erro: err.message
        });

    }

};