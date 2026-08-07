require("dotenv").config();

const fs = require("fs");
const path = require("path");
const mongoose = require("mongoose");
const XLSX = require("xlsx");

const connectDatabase = require("../config/database");
const Produto = require("../models/Produto");

const {
    slug,
    normalize,
    number
} = require("./helpers");


// ======================================================
// CONFIGURAÇÕES
// ======================================================

const ARQUIVO_EXCEL = path.join(
    __dirname,
    "..",
    "data",
    "produtos.xlsm"
);

const ABAS = [
    "CONTROLS",
    "DRIVES",
    "SENSORES E SEGURANÇA",
    "CRITICAL POWER"
];

const TAMANHO_LOTE = 10;


// ======================================================
// FUNÇÕES AUXILIARES
// ======================================================

function texto(valor) {

    if (
        valor === null ||
        valor === undefined
    ) {
        return "";
    }

    return String(valor).trim();
}


function criarSlugUnico(descricao, codigoSap, slugsUtilizados) {

    const slugBase = slug(descricao);

    if (!slugBase) {

        return `produto-${codigoSap}`;

    }

    let slugFinal = slugBase;

    if (!slugsUtilizados.has(slugFinal)) {

        slugsUtilizados.add(slugFinal);

        return slugFinal;

    }

    slugFinal = `${slugBase}-${slug(codigoSap)}`;

    let contador = 2;

    while (slugsUtilizados.has(slugFinal)) {

        slugFinal = `${slugBase}-${slug(codigoSap)}-${contador}`;

        contador++;

    }

    slugsUtilizados.add(slugFinal);

    return slugFinal;
}


function criarProduto(
    linha,
    departamento,
    slugsUtilizados
) {

    const codigoSap = texto(
        linha["Código SAP"]
    );

    const descricao = texto(
        linha["Descrição SAP"]
    );

    return {

        codigoSap,

        descricao,

        descricaoBusca: normalize(
            descricao
        ),

        slug: criarSlugUnico(
            descricao,
            codigoSap,
            slugsUtilizados
        ),

        fabricante: "WEG",

        classificacao: {

            departamento,

            familia: texto(
                linha["Família"]
            ),

            categoria: texto(
                linha["Hierarquia 3"]
            )

        },

        embalagem: texto(
            linha["Embalagem"]
        ),

        ean: texto(
            linha["Código de Barras (EAN 13)"]
        ),

        ncm: texto(
            linha["NCM"]
        ),

        dimensoes: {

            comprimento: number(
                linha["Comprimento (cm)"]
            ),

            largura: number(
                linha["Largura (cm)"]
            ),

            altura: number(
                linha["Altura (cm)"]
            )

        },

        peso: {

            unidade: texto(
                linha["Unidade de Peso"]
            ),

            bruto: number(
                linha["Peso Bruto"]
            ),

            liquido: number(
                linha["Peso Líquido"]
            )

        },

        especificacoes: {},

        imagens: [],

        ativo: true

    };
}


// ======================================================
// VALIDAÇÃO DA PLANILHA
// ======================================================

function validarPlanilha(workbook) {

    const abasAusentes = ABAS.filter(
        aba => !workbook.Sheets[aba]
    );

    if (abasAusentes.length > 0) {

        throw new Error(
            `As seguintes abas não foram encontradas: ${abasAusentes.join(", ")}`
        );

    }

}


// ======================================================
// IMPORTAÇÃO
// ======================================================

async function importar() {

    const inicio = Date.now();

    let totalLinhas = 0;
    let totalValidos = 0;
    let totalDuplicados = 0;
    let totalImportados = 0;

    try {

        console.clear();

        console.log("");
        console.log("==============================================");
        console.log("       VM INDUSTRIAL - IMPORTADOR");
        console.log("==============================================");
        console.log("");

        // --------------------------------------------------
        // 1. Verifica arquivo
        // --------------------------------------------------

        console.log("Verificando planilha...");

        if (!fs.existsSync(ARQUIVO_EXCEL)) {

            throw new Error(
                `Arquivo não encontrado:\n${ARQUIVO_EXCEL}`
            );

        }

        console.log("✔ Planilha encontrada.");

        console.log("");

        // --------------------------------------------------
        // 2. Abre Excel
        // --------------------------------------------------

        console.log("Lendo planilha...");

        const workbook = XLSX.readFile(
            ARQUIVO_EXCEL
        );

        validarPlanilha(workbook);

        console.log("✔ Planilha lida corretamente.");

        console.log("");

        // --------------------------------------------------
        // 3. Conecta MongoDB
        // --------------------------------------------------

        console.log("Conectando ao MongoDB...");

        await connectDatabase();

        console.log("✔ MongoDB conectado.");

        console.log("");

        // --------------------------------------------------
        // 4. Prepara produtos
        // --------------------------------------------------

        const produtosPorCodigo = new Map();

        const slugsUtilizados = new Set();

        for (const nomeAba of ABAS) {

            console.log("----------------------------------------------");

            console.log(
                `Lendo aba: ${nomeAba}`
            );

            console.log("----------------------------------------------");

            const worksheet =
                workbook.Sheets[nomeAba];

            const linhas =
                XLSX.utils.sheet_to_json(
                    worksheet,
                    {
                        defval: ""
                    }
                );

            console.log(
                `Linhas encontradas: ${linhas.length}`
            );

            totalLinhas += linhas.length;

            for (const linha of linhas) {

                const codigoSap = texto(
                    linha["Código SAP"]
                );

                if (!codigoSap) {

                    continue;

                }

                const descricao = texto(
                    linha["Descrição SAP"]
                );

                if (!descricao) {

                    continue;

                }

                const produto = criarProduto(
                    linha,
                    nomeAba,
                    slugsUtilizados
                );

                /*
                 * Se o mesmo Código SAP aparecer
                 * novamente, substituímos o anterior.
                 *
                 * Assim evitamos conflito no índice
                 * unique do MongoDB.
                 */

                if (
                    produtosPorCodigo.has(
                        codigoSap
                    )
                ) {

                    totalDuplicados++;

                }

                produtosPorCodigo.set(
                    codigoSap,
                    produto
                );

            }

            console.log(
                `Produtos válidos acumulados: ${produtosPorCodigo.size}`
            );

            console.log("");

        }

        const produtos =
            Array.from(
                produtosPorCodigo.values()
            );

        totalValidos = produtos.length;

        console.log("==============================================");

        console.log("RESUMO DA LEITURA");

        console.log("==============================================");

        console.log(
            `Linhas encontradas       : ${totalLinhas}`
        );

        console.log(
            `Produtos válidos         : ${totalValidos}`
        );

        console.log(
            `Códigos duplicados       : ${totalDuplicados}`
        );

        console.log("");

        // --------------------------------------------------
        // 5. Limpa coleção
        // --------------------------------------------------

        console.log("Limpando coleção produtos...");

        await Produto.deleteMany({});

        console.log("✔ Coleção limpa.");

        console.log("");

        // --------------------------------------------------
        // 6. Insere produtos em lotes
        // --------------------------------------------------

        console.log("Iniciando importação...");

        console.log("");

        for (
            let inicioLote = 0;
            inicioLote < produtos.length;
            inicioLote += TAMANHO_LOTE
        ) {

            const fimLote = Math.min(
                inicioLote + TAMANHO_LOTE,
                produtos.length
            );

            const lote = produtos.slice(
                inicioLote,
                fimLote
            );

            await Produto.insertMany(
                lote,
                {
                    ordered: false
                }
            );

            totalImportados += lote.length;

            const percentual =
                (
                    totalImportados /
                    produtos.length
                ) * 100;

            process.stdout.write(
                `\rImportados: ${totalImportados}/${produtos.length} (${percentual.toFixed(1)}%)`
            );

        }

        console.log("");

        console.log("");

        console.log("✔ Produtos importados.");

        console.log("");

        // --------------------------------------------------
        // 7. Criação dos índices
        // --------------------------------------------------

        console.log("Criando índices...");

        await Produto.collection.createIndex(
            {
                codigoSap: 1
            },
            {
                unique: true
            }
        );

        await Produto.collection.createIndex(
            {
                slug: 1
            },
            {
                unique: true
            }
        );

        await Produto.collection.createIndex({
            descricaoBusca: "text"
        });

        await Produto.collection.createIndex({
            fabricante: 1
        });

        await Produto.collection.createIndex({
            "classificacao.departamento": 1
        });

        await Produto.collection.createIndex({
            "classificacao.familia": 1
        });

        await Produto.collection.createIndex({
            "classificacao.categoria": 1
        });

        await Produto.collection.createIndex({
            ean: 1
        });

        console.log("✔ Índices criados.");

        console.log("");

        // --------------------------------------------------
        // 8. Validação final
        // --------------------------------------------------

        const quantidadeBanco =
            await Produto.countDocuments();

        const ativos =
            await Produto.countDocuments({
                ativo: true
            });

        const tempoSegundos =
            (
                Date.now() - inicio
            ) / 1000;

        // --------------------------------------------------
        // 9. Resultado
        // --------------------------------------------------

        console.log("");
        console.log("==============================================");
        console.log("       IMPORTAÇÃO CONCLUÍDA");
        console.log("==============================================");
        console.log("");

        console.log(
            `Linhas da planilha     : ${totalLinhas}`
        );

        console.log(
            `Produtos válidos       : ${totalValidos}`
        );

        console.log(
            `Duplicados encontrados : ${totalDuplicados}`
        );

        console.log(
            `Produtos importados    : ${totalImportados}`
        );

        console.log(
            `Produtos no MongoDB    : ${quantidadeBanco}`
        );

        console.log(
            `Produtos ativos        : ${ativos}`
        );

        console.log(
            `Tempo total            : ${tempoSegundos.toFixed(2)} segundos`
        );

        console.log("");

        console.log(
            "✔ Banco sincronizado com a planilha."
        );

        console.log("");

    }

    catch (erro) {

        console.log("");
        console.log("==============================================");
        console.log("       ERRO NA IMPORTAÇÃO");
        console.log("==============================================");
        console.log("");

        console.error(
            erro.message
        );

        console.log("");

        if (
            erro.code === 11000
        ) {

            console.log(
                "Foi encontrado um registro duplicado no MongoDB."
            );

            console.log(
                "Verifique Código SAP ou slug."
            );

        }

        process.exitCode = 1;

    }

    finally {

        if (
            mongoose.connection.readyState !== 0
        ) {

            await mongoose.disconnect();

            console.log(
                "Conexão com MongoDB encerrada."
            );

        }

    }

}


// ======================================================
// EXECUÇÃO
// ======================================================

importar();