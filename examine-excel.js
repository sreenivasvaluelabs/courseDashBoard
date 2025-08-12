import XLSX from 'xlsx';
import fs from 'fs';

try {
  const workbook = XLSX.readFile('./attached_assets/DXP_1754972893695.xlsx');
  const sheetName = workbook.SheetNames[0];
  const worksheet = workbook.Sheets[sheetName];
  
  // Get the range of data
  const range = XLSX.utils.decode_range(worksheet['!ref']);
  console.log('Sheet:', sheetName);
  console.log('Range:', worksheet['!ref']);
  
  // Get column headers (first row)
  const headers = [];
  for (let col = range.s.c; col <= range.e.c; col++) {
    const cellAddress = XLSX.utils.encode_cell({ r: range.s.r, c: col });
    const cell = worksheet[cellAddress];
    if (cell && cell.v) {
      headers.push(cell.v);
    }
  }
  
  console.log('\nColumn Headers:');
  headers.forEach((header, index) => {
    console.log(`${index + 1}. ${header}`);
  });
  
  // Convert to JSON to see data structure
  const jsonData = XLSX.utils.sheet_to_json(worksheet);
  console.log('\nTotal rows:', jsonData.length);
  
  if (jsonData.length > 0) {
    console.log('\nFirst row sample:');
    console.log(JSON.stringify(jsonData[0], null, 2));
  }
  
  if (jsonData.length > 1) {
    console.log('\nSecond row sample:');
    console.log(JSON.stringify(jsonData[1], null, 2));
  }
  
} catch (error) {
  console.error('Error reading Excel file:', error.message);
}