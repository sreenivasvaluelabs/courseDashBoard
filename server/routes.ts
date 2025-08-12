import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCompetencyRecordSchema, type FilterOptions } from "@shared/schema";
import { z } from "zod";
import multer from "multer";
import * as XLSX from "xlsx";

const upload = multer({ storage: multer.memoryStorage() });

function parseDate(dateValue: any): Date | null {
  if (!dateValue) return null;
  
  try {
    if (dateValue instanceof Date) return dateValue;
    
    // Handle Excel serial dates
    if (typeof dateValue === 'number') {
      const excelEpoch = new Date(1900, 0, 1);
      return new Date(excelEpoch.getTime() + (dateValue - 1) * 86400000);
    }
    
    // Handle string dates like "15-11-2024 08:13"
    if (typeof dateValue === 'string') {
      const parsed = new Date(dateValue);
      return isNaN(parsed.getTime()) ? null : parsed;
    }
    
    return null;
  } catch {
    return null;
  }
}

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Get competency records with pagination and filters
  app.get("/api/competency-records", async (req, res) => {
    try {
      const page = parseInt(req.query.page as string) || 0;
      const limit = parseInt(req.query.limit as string) || 100;
      const filters: FilterOptions = {
        finalStatus: req.query.finalStatus as string,
        course1Status: req.query.course1Status as string,
        course2Status: req.query.course2Status as string,
        course3Status: req.query.course3Status as string,
        vertical: req.query.vertical as string,
        department: req.query.department as string,
        grade: req.query.grade as string,
        market: req.query.market as string,
        practiceArea: req.query.practiceArea as string,
        trainingCompleted: req.query.trainingCompleted as string,
        contributor: req.query.contributor as string,
        ideaContributor: req.query.ideaContributor as string,
        projectId: req.query.projectId as string,
        clientId: req.query.clientId as string,
      };

      // Remove undefined filters
      Object.keys(filters).forEach(key => {
        if (!filters[key as keyof FilterOptions]) {
          delete filters[key as keyof FilterOptions];
        }
      });

      const result = await storage.getCompetencyRecords(filters, page, limit);
      res.json(result);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch competency records" });
    }
  });

  // Get single competency record
  app.get("/api/competency-records/:id", async (req, res) => {
    try {
      const record = await storage.getCompetencyRecord(req.params.id);
      if (!record) {
        return res.status(404).json({ message: "Record not found" });
      }
      res.json(record);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch record" });
    }
  });

  // Create competency record
  app.post("/api/competency-records", async (req, res) => {
    try {
      const validatedData = insertCompetencyRecordSchema.parse(req.body);
      const record = await storage.createCompetencyRecord(validatedData);
      res.status(201).json(record);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to create record" });
    }
  });

  // Update competency record
  app.patch("/api/competency-records/:id", async (req, res) => {
    try {
      const validatedData = insertCompetencyRecordSchema.partial().parse(req.body);
      const record = await storage.updateCompetencyRecord(req.params.id, validatedData);
      if (!record) {
        return res.status(404).json({ message: "Record not found" });
      }
      res.json(record);
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(400).json({ message: "Invalid data", errors: error.errors });
      }
      res.status(500).json({ message: "Failed to update record" });
    }
  });

  // Delete competency record
  app.delete("/api/competency-records/:id", async (req, res) => {
    try {
      const success = await storage.deleteCompetencyRecord(req.params.id);
      if (!success) {
        return res.status(404).json({ message: "Record not found" });
      }
      res.status(204).send();
    } catch (error) {
      res.status(500).json({ message: "Failed to delete record" });
    }
  });

  // Upload Excel file
  app.post("/api/upload-excel", upload.single("file"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const workbook = XLSX.read(req.file.buffer, { type: "buffer" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet);

      const records: any[] = [];
      
      jsonData.forEach((row: any) => {
        try {
          const record = {
            associateId: row["AssociateID"]?.toString() || "",
            associateName: row["AssociateName"] || "",
            vertical: row["Vertical(New)"] || row["Vertical"] || null,
            grade: row["Grade"] || null,
            currentPractice: row["Current Practice"] || null,
            
            course1Code: row["Course 1"] || null,
            course1Name: row["CourseName"] || null,
            course1Status: row["Course1 Completion_Status"] || null,
            course1CompletionDate: parseDate(row["Course1_completion_Date"]),
            
            course2Code: row["Course 2"] || null,
            course2Name: row["Course 2 Name"] || null,
            course2Status: row["Course2Completion _Status"] || null,
            course2CompletionDate: parseDate(row["Course2_completion_Date"]),
            
            course3Code: row["Course 3 Code"] || null,
            course3Name: row["Course 3 Name"] || null,
            course3Status: row["Course3Completion_Status"] || null,
            course3CompletionDate: parseDate(row["Course3_completion_Date"]),
            
            finalCompletionStatus: row["Final Completion Status"] || null,
            
            projectId: row["ProjectId"]?.toString() || null,
            projectName: row["ProjectName"] || null,
            
            clientId: row["Client_id"]?.toString() || null,
            clientName: row["Client_Name"] || null,
            
            departmentCode: row["DepartmentCode"] || null,
            departmentDescription: row["DepartmentDescription"] || null,
            
            hcmSupervisorId: row["HCMSupervisorId"]?.toString() || null,
            hcmSupervisorName: row["HCMSupervisorName"] || null,
            
            market: row["Market"] || null,
            marketUnit: row["Market Unit"] || null,
            practiceArea: row["Practice Area"] || null,
            serviceLine: row["Service_Line"] || null,
            competency: row["Competency"] || null,
            
            trainingCompleted: row["Training completed?"] || null,
            contributor: row["Contributor?"]?.toString() || null,
            ideaContributor: row["Idea contributor?"]?.toString() || null,
          };

          const validatedRecord = insertCompetencyRecordSchema.parse(record);
          records.push(validatedRecord);
        } catch (error) {
          console.error("Error processing row:", error, row);
        }
      });

      const createdRecords = await storage.bulkCreateCompetencyRecords(records);
      res.json({ 
        message: `Successfully imported ${createdRecords.length} records`,
        count: createdRecords.length 
      });
    } catch (error) {
      console.error("Excel upload error:", error);
      res.status(500).json({ message: "Failed to process Excel file" });
    }
  });

  // Get dashboard stats
  app.get("/api/dashboard/stats", async (req, res) => {
    try {
      const filters: FilterOptions = {
        finalStatus: req.query.finalStatus as string,
        course1Status: req.query.course1Status as string,
        course2Status: req.query.course2Status as string,
        course3Status: req.query.course3Status as string,
        vertical: req.query.vertical as string,
        department: req.query.department as string,
        grade: req.query.grade as string,
        market: req.query.market as string,
        practiceArea: req.query.practiceArea as string,
        trainingCompleted: req.query.trainingCompleted as string,
        contributor: req.query.contributor as string,
        ideaContributor: req.query.ideaContributor as string,
        projectId: req.query.projectId as string,
        clientId: req.query.clientId as string,
      };

      Object.keys(filters).forEach(key => {
        if (!filters[key as keyof FilterOptions]) {
          delete filters[key as keyof FilterOptions];
        }
      });

      const stats = await storage.getDashboardStats(filters);
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch dashboard stats" });
    }
  });

  // Get department stats
  app.get("/api/dashboard/departments", async (req, res) => {
    try {
      const filters: FilterOptions = {};
      Object.keys(req.query).forEach(key => {
        if (req.query[key]) {
          (filters as any)[key] = req.query[key];
        }
      });

      const stats = await storage.getDepartmentStats(filters);
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch department stats" });
    }
  });

  // Get course stats
  app.get("/api/dashboard/courses", async (req, res) => {
    try {
      const filters: FilterOptions = {};
      Object.keys(req.query).forEach(key => {
        if (req.query[key]) {
          (filters as any)[key] = req.query[key];
        }
      });

      const stats = await storage.getCourseStats(filters);
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch course stats" });
    }
  });

  // Get vertical stats
  app.get("/api/dashboard/verticals", async (req, res) => {
    try {
      const filters: FilterOptions = {};
      Object.keys(req.query).forEach(key => {
        if (req.query[key]) {
          (filters as any)[key] = req.query[key];
        }
      });

      const stats = await storage.getVerticalStats(filters);
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch vertical stats" });
    }
  });

  // Get project stats
  app.get("/api/dashboard/projects", async (req, res) => {
    try {
      const filters: FilterOptions = {};
      Object.keys(req.query).forEach(key => {
        if (req.query[key]) {
          (filters as any)[key] = req.query[key];
        }
      });

      const stats = await storage.getProjectStats(filters);
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch project stats" });
    }
  });

  // File upload endpoint for Excel import - replaces all existing data
  app.post("/api/import/excel", upload.single("excel"), async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: "No file uploaded" });
      }

      console.log("Processing Excel file:", req.file.originalname);

      // Read the Excel file
      const workbook = XLSX.read(req.file.buffer, { type: "buffer" });
      const sheetName = workbook.SheetNames[0];
      const worksheet = workbook.Sheets[sheetName];
      const jsonData = XLSX.utils.sheet_to_json(worksheet);

      console.log(`Found ${jsonData.length} rows in Excel file`);

      // Clear existing data first
      await storage.clearAllEmployees();
      console.log("Cleared existing employee data");

      // Process and insert new data
      let processedCount = 0;
      for (const row of jsonData) {
        try {
          const employee = mapExcelRowToEmployee(row as any);
          if (employee.associateId && employee.associateName) {
            await storage.createEmployee(employee);
            processedCount++;
          }
        } catch (error) {
          console.warn("Skipping invalid row:", error);
        }
      }

      console.log(`Successfully processed ${processedCount} employee records`);

      res.json({
        success: true,
        recordsProcessed: processedCount,
        message: `Successfully imported ${processedCount} employee records`
      });

    } catch (error) {
      console.error("Excel import error:", error);
      res.status(500).json({
        error: "Failed to process Excel file",
        details: error instanceof Error ? error.message : String(error)
      });
    }
  });

  // Delete employee by name
  app.delete("/api/employees/:name", async (req, res) => {
    try {
      const name = decodeURIComponent(req.params.name);
      const deleted = await storage.deleteEmployeeByName(name);
      
      if (deleted) {
        res.json({ message: `Successfully deleted employee: ${name}` });
      } else {
        res.status(404).json({ error: `Employee not found: ${name}` });
      }
    } catch (error) {
      console.error("Error deleting employee:", error);
      res.status(500).json({ error: "Failed to delete employee" });
    }
  });

  // Search records
  app.get("/api/search", async (req, res) => {
    try {
      const query = req.query.q as string;
      const page = parseInt(req.query.page as string) || 0;
      const limit = parseInt(req.query.limit as string) || 100;

      if (!query) {
        return res.status(400).json({ message: "Search query is required" });
      }

      const result = await storage.searchRecords(query, page, limit);
      res.json(result);
    } catch (error) {
      res.status(500).json({ message: "Failed to search records" });
    }
  });

  const httpServer = createServer(app);
  return httpServer;
}
