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
        associateId: String(row['AssociateID'] || '').trim(),
        associateName: String(row['AssociateName'] || '').trim(),
        vertical: row['Vertical(New)'] || row['Vertical'] || null,
        grade: row['Grade'] || null,
        currentPractice: row['Current Practice'] || null,
        
        course1Code: row['Course 1'] || null,
        course1Name: row['CourseName'] || null,
        course1Status: row['Course1 Completion_Status'] || null,
        course1CompletionDate: parseExcelDate(row['Course1_completion_Date']),
        
        course2Code: row['Course 2'] || null,
        course2Name: row['Course 2 Name'] || null,
        course2Status: row['Course2Completion _Status'] || null,
        course2CompletionDate: parseExcelDate(row['Course2_completion_Date']),
        
        course3Code: row['Course 3 Code'] || null,
        course3Name: row['Course 3 Name'] || null,
        course3Status: row['Course3Completion_Status'] || null,
        course3CompletionDate: parseExcelDate(row['Course3_completion_Date']),
        
        finalCompletionStatus: row['Final Completion Status'] || null,
        
        projectId: String(row['ProjectId'] || '').trim() || null,
        projectName: row['ProjectName'] || null,
        
        clientId: String(row['Client_id'] || '').trim() || null,
        clientName: row['Client_Name'] || null,
        
        departmentCode: row['DepartmentCode'] || null,
        departmentDescription: row['DepartmentDescription'] || null,
        
        hcmSupervisorId: String(row['HCMSupervisorId'] || '').trim() || null,
        hcmSupervisorName: row['HCMSupervisorName'] || null,
        
        market: row['Market'] || null,
        marketUnit: row['Market Unit'] || null,
        practiceArea: row['Practice Area'] || null,
        serviceLine: row['Service_Line'] || null,
        competency: row['Competency'] || null,
        
        trainingCompleted: row['Training completed?'] || null,
        contributor: String(row['Contributor?'] || '').trim() || null,
        ideaContributor: String(row['Idea contributor?'] || '').trim() || null,
      };
      
      // Validate required fields
      if (!record.associateId || !record.associateName) {
        errors.push(`Row ${index + 2}: Missing required fields (AssociateID, AssociateName)`);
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

function parseExcelDate(dateValue: any): Date | null {
  if (!dateValue) return null;
  
  try {
    if (dateValue instanceof Date) return dateValue;
    
    // Handle Excel serial dates (days since 1900-01-01)
    if (typeof dateValue === 'number') {
      // Excel serial date to JavaScript Date
      const excelEpoch = new Date(1900, 0, 1);
      const jsDate = new Date(excelEpoch.getTime() + (dateValue - 1) * 86400000);
      return jsDate;
    }
    
    const parsed = new Date(dateValue);
    return isNaN(parsed.getTime()) ? null : parsed;
  } catch {
    return null;
  }
}
