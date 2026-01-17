const ExcelJS = require('exceljs');

async function excelReadTest(worksheet,searchText) {
    let output = {row:-1,col:-1};
    
    worksheet.eachRow((row, rowNumber)=>{
        row.eachCell((cell, colNumber) => {

            if(cell.value === searchText){
                output = { row: rowNumber, column: colNumber };

            }

        })
    })
    return output;
}

async function writeExcelTest(searchText, replaceText,change, filePath) {

    
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet('Sheet1');
    const output = await excelReadTest(worksheet, searchText);
    

    const cell = worksheet.getCell(output.row, output.column + change.colChange);
    cell.value = replaceText
    await workbook.xlsx.writeFile(filePath);
}

//update Mango Price to 350. 
writeExcelTest("Iphone",350,{rowChange:0,colChange:2},"C:/Users/Akshay/Downloads/download.xlsx");


