const slugify = require("slugify");


/**
 * Converte um texto em slug.
 *
 * Exemplo:
 *
 * "Motor Trifásico WEG 220V"
 *
 * vira:
 *
 * "motor-trifasico-weg-220v"
 */
exports.slug = (texto) => {

    if (
        texto === null ||
        texto === undefined ||
        String(texto).trim() === ""
    ) {

        return "";

    }

    return slugify(

        String(texto).trim(),

        {

            lower: true,

            strict: true,

            locale: "pt",

            trim: true

        }

    );

};


/**
 * Normaliza texto para pesquisa.
 *
 * Exemplo:
 *
 * "Inversor de Frequência"
 *
 * vira:
 *
 * "inversor de frequencia"
 */
exports.normalize = (texto) => {

    if (
        texto === null ||
        texto === undefined
    ) {

        return "";

    }

    return String(texto)

        .normalize("NFD")

        .replace(/[\u0300-\u036f]/g, "")

        .toLowerCase()

        .replace(/\s+/g, " ")

        .trim();

};


/**
 * Converte valores numéricos da planilha
 * para Number do JavaScript.
 *
 * Aceita:
 *
 * 1234.56
 * 1234,56
 * "1234,56"
 * "1.234,56"
 * "1,234.56"
 */
exports.number = (valor) => {

    if (
        valor === null ||
        valor === undefined ||
        valor === ""
    ) {

        return null;

    }


    // Se o Excel já entregou um número,
    // não precisamos fazer conversão.
    if (typeof valor === "number") {

        return Number.isFinite(valor)

            ? valor

            : null;

    }


    let texto = String(valor)

        .trim()

        .replace(/\s/g, "");


    if (!texto) {

        return null;

    }


    /*
     * Detecta formato brasileiro:
     *
     * 1.234,56
     * 1234,56
     */
    if (

        texto.includes(".") &&

        texto.includes(",")

    ) {

        texto = texto

            .replace(/\./g, "")

            .replace(",", ".");

    }

    /*
     * Detecta número brasileiro
     * sem separador de milhar:
     *
     * 1234,56
     */
    else if (texto.includes(",")) {

        texto = texto.replace(",", ".");

    }


    const resultado = Number(texto);


    if (!Number.isFinite(resultado)) {

        return null;

    }


    return resultado;

};

