const ExcelJS = require('exceljs');

async function readExcelData(filePath, sheetName) {
  const workbook = new ExcelJS.Workbook();
  await workbook.xlsx.readFile(filePath);
  const worksheet = workbook.getWorksheet(sheetName);

  if (!worksheet) {
    throw new Error(`Sheet "${sheetName}" not found`);
  }

  const headers = worksheet.getRow(1).values.slice(1);
  const data = [];

  worksheet.eachRow((row, rowNumber) => {
    if (rowNumber === 1) return;
    const rowData = {};
    headers.forEach((header, index) => {
      rowData[header] = row.getCell(index + 1).value;
    });
    data.push(rowData);
  });

  return data;
}

module.exports = { readExcelData };
