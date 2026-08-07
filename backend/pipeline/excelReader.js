const XLSX = require("xlsx");

function excelReader(pathArquivo){

    const workbook = XLSX.readFile(pathArquivo);

    const registros=[];

    workbook.SheetNames.forEach(sheet=>{

        const worksheet = workbook.Sheets[sheet];

        const dados = XLSX.utils.sheet_to_json(worksheet,{
            defval:"",
            raw:false
        });

        dados.forEach(item=>{

            item.__sheet = sheet;

            registros.push(item);

        });

    });

    return registros;

}

module.exports = excelReader;