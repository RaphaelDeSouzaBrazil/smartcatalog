const express = require("express");

const router = express.Router();

const controller = require(
    "../controllers/produtos.controller"
);


/*
=========================================================
BUSCA

Rotas específicas precisam ficar antes de /:id
=========================================================
*/

router.get(
    "/search",
    controller.search
);


/*
=========================================================
PRODUTOS POR CLASSIFICAÇÃO
=========================================================
*/

router.get(
    "/classificacao",
    controller.findByClassificacao
);


/*
=========================================================
PRODUTO POR SLUG
=========================================================
*/

router.get(
    "/slug/:slug",
    controller.findBySlug
);


/*
=========================================================
LISTAR TODOS
=========================================================
*/

router.get(
    "/",
    controller.findAll
);


/*
=========================================================
PRODUTO POR ID

Esta rota precisa obrigatoriamente ficar por último.
=========================================================
*/

router.get(
    "/:id",
    controller.findById
);


module.exports = router;