import XLSX from 'xlsx';
import fetch from 'node-fetch';
import FormData from 'form-data';
import fs from 'fs';

async function importExcelData() {
  try {
    // Read the Excel file
    const filePath = './attached_assets/DXP_1754972893695.xlsx';
    const fileBuffer = fs.readFileSync(filePath);
    
    // Create form data
    const formData = new FormData();
    formData.append('file', fileBuffer, {
      filename: 'DXP_1754972893695.xlsx',
      contentType: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
    });
    
    // Upload to our API
    const response = await fetch('http://localhost:5000/api/upload-excel', {
      method: 'POST',
      body: formData
    });
    
    const result = await response.json();
    console.log('Import result:', result);
    
    if (response.ok) {
      console.log(`Successfully imported ${result.count} records`);
    } else {
      console.error('Import failed:', result.message);
    }
  } catch (error) {
    console.error('Error importing data:', error);
  }
}

importExcelData();