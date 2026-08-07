function keywordGenerator(produto){

    const texto = [

        produto.codigo,

        produto.descricao,

        produto.familia,

        produto.fabricante,

        produto.categoria,

        produto.ean,

        produto.ncm

    ]

    .join(" ")

    .toLowerCase()

    .replace(/[^a-z0-9à-ú ]/gi," ")

    .split(/\s+/)

    .filter(Boolean);

    return [...new Set(texto)];

}

module.exports = keywordGenerator;