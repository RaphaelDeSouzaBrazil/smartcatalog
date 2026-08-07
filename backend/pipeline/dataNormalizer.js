const gerarSlug = require("./slugGenerator");
const gerarKeywords = require("./keywordGenerator");

function numero(valor){

    if(valor===undefined || valor===null){

        return 0;

    }

    const texto = String(valor)

        .replace(/\./g,"")

        .replace(",",".")
        .trim();

    return Number(texto) || 0;

}

function texto(valor){

    return String(valor || "").trim();

}

function normalizar(item){

    const produto={

        codigo:texto(item["Código SAP"]),

        descricao:texto(item["Descrição SAP"]),

        familia:texto(item["Família"]),

        categoria:texto(item["Hierarquia 3"]),

        fabricante:"WEG",

        embalagem:texto(item["Embalagem"]),

        preco:numero(item["Preço Bruto"]),

        ipi:numero(item["IPI %"]),

        ean:texto(item["Código de Barras (EAN 13)"]),

        ncm:texto(item["NCM"]),

        comprimento:numero(item["Comprimento"]),

        largura:numero(item["Largura"]),

        altura:numero(item["Altura"]),

        pesoBruto:numero(item["Peso Bruto"]),

        pesoLiquido:numero(item["Peso Líquido"])

    };

    produto.slug = gerarSlug(produto.descricao);

    produto.palavrasChave = gerarKeywords(produto);

    return produto;

}

module.exports = normalizar;