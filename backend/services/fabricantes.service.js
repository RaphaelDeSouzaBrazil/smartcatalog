const Produto = require("../models/Produto");

exports.findAll = async () => {

    return await Produto.aggregate([

        {

            $group: {

                _id: "$fabricante",

                total: {

                    $sum: 1

                }

            }

        },

        {

            $project: {

                _id: 0,

                nome: "$_id",

                total: 1

            }

        },

        {

            $sort: {

                nome: 1

            }

        }

    ]);

};