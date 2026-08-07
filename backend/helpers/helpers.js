const slugify = require("slugify");


exports.slug = (texto) => {

    return slugify(

        String(texto || ""),

        {
            lower: true,
            strict: true,
            locale: "pt"
        }

    );

};


exports.normalize = (texto) => {

    if (
        texto === null ||
        texto === undefined
    ) {

        return "";

    }


    return String(texto)

        .normalize("NFD")

        .replace(
            /[\u0300-\u036f]/g,
            ""
        )

        .toLowerCase()

        .trim();

};


exports.number = (valor) => {

    if (
        valor === null ||
        valor === undefined ||
        valor === ""
    ) {

        return null;

    }


    const numero =
        Number(
            String(valor)
                .replace(",", ".")
        );


    return Number.isNaN(numero)
        ? null
        : numero;

};