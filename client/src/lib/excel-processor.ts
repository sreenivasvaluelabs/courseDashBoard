import * as XLSX from 'xlsx';
import { type InsertCompetencyRecord } from '@shared/schema';

export interface ExcelProcessingResult {
  success: boolean;
  data?: InsertCompetencyRecord[];
  errors?: string[];
  totalRows: number;
  validRows: number;
}

export function processExcelFile(file: File): Promise<ExcelProcessingResult> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    
    reader.onload = (e) => {
      try {
        const data = new Uint8Array(e.target?.result as ArrayBuffer);
        const workbook = XLSX.read(data, { type: 'array' });
        
        // Get the first worksheet
        const sheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[sheetName];
        
        // Convert to JSON
        const jsonData = XLSX.utils.sheet_to_json(worksheet);
        
        const result = processJsonData(jsonData);
        resolve(result);
      } catch (error) {
        reject(new Error(`Failed to process Excel file: ${error}`));
      }
    };
    
    reader.onerror = () => {
      reject(new Error('Failed to read file'));
    };
    
    reader.readAsArrayBuffer(file);
  });
}

function processJsonData(jsonData: any[]): ExcelProcessingResult {
  const records: InsertCompetencyRecord[] = [];
  const errors: string[] = [];
  
  jsonData.forEach((row, index) => {
    try {
      const record: InsertCompetencyRecord = {
        employeeId: String(row['Employee ID'] || row['EmployeeID'] || '').trim(),
        employeeName: String(row['Employee Name'] || row['Name'] || '').trim(),
        employeeEmail: String(row['Email'] || row['Employee Email'] || '').trim(),
        department: String(row['Department'] || '').trim(),
        courseName: String(row['Course Name'] || row['Course'] || '').trim(),
        courseCategory: String(row['Course Category'] || row['Category'] || '').trim(),
        status: normalizeStatus(String(row['Status'] || 'not-started')),
        progress: Math.max(0, Math.min(100, parseInt(String(row['Progress'] || '0')) || 0)),
        startDate: parseDate(row['Start Date']),
        completionDate: parseDate(row['Completion Date']),
        dueDate: parseDate(row['Due Date']),
      };
      
      // Validate required fields
      if (!record.employeeId || !record.employeeName || !record.employeeEmail || 
          !record.department || !record.courseName) {
        errors.push(`Row ${index + 2}: Missing required fields`);
        return;
      }
      
      // Validate email format
      if (!isValidEmail(record.employeeEmail)) {
        errors.push(`Row ${index + 2}: Invalid email format`);
        return;
      }
      
      records.push(record);
    } catch (error) {
      errors.push(`Row ${index + 2}: ${error}`);
    }
  });
  
  return {
    success: errors.length === 0,
    data: records,
    errors,
    totalRows: jsonData.length,
    validRows: records.length,
  };
}

function normalizeStatus(status: string): 'completed' | 'in-progress' | 'not-started' {
  const normalized = status.toLowerCase().trim();
  
  if (normalized.includes('complete')) return 'completed';
  if (normalized.includes('progress') || normalized.includes('ongoing')) return 'in-progress';
  return 'not-started';
}

function parseDate(dateValue: any): Date | null {
  if (!dateValue) return null;
  
  try {
    if (dateValue instanceof Date) return dateValue;
    
    // Handle Excel serial dates
    if (typeof dateValue === 'number') {
      return XLSX.SSF.parse_date_code(dateValue);
    }
    
    const parsed = new Date(dateValue);
    return isNaN(parsed.getTime()) ? null : parsed;
  } catch {
    return null;
  }
}

function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
