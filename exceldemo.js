const ExcelJS = require('exceljs');

// way 1
// const workbook = new ExcelJS.Workbook();
// workbook.xlsx.readFile("C:/Users/Akshay/Downloads/download.xlsx").then(() => {
//     const worksheet = workbook.getWorksheet('Sheet1');
//     worksheet.eachRow((row, rowNumber) => {

//         row.eachCell((cell, colNumber) => {

//             console.log(cell.value);

//         })

//     })
// });

// way 2
async function excelReadTest() {
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile("C:/Users/Akshay/Downloads/download.xlsx");
    const worksheet = workbook.getWorksheet('Sheet1');
    worksheet.eachRow((row, rowNumber) => {

        row.eachCell((cell, colNumber) => {

            console.log(cell.value);

        })

    })
}

async function writeExcelTest(searchText, replaceText, filePath) {

    let output = {row:-1,col:-1};
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.readFile(filePath);
    const worksheet = workbook.getWorksheet('Sheet1');
    worksheet.eachRow((row, rowNumber) => {

        row.eachCell((cell, colNumber) => {

            if(cell.value === searchText){
                output.row = rowNumber;
                output.col = colNumber;
                console.log(rowNumber);
                console.log(colNumber);
            }

        })

    })

    const cell = worksheet.getCell(output.row,output.col);
    cell.value = replaceText
    await workbook.xlsx.writeFile(filePath);
}
//excelReadTest();

writeExcelTest("Mango","Iphone", "C:/Users/Akshay/Downloads/download.xlsx");


