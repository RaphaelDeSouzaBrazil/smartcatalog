const slugify = require("slugify");

function gerarSlug(texto){

    if(!texto){

        return "";

    }

    return slugify(texto,{

        lower:true,

        strict:true,

        locale:"pt"

    });

}

module.exports = gerarSlug;