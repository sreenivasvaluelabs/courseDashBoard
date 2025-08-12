import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { insertCompetencyRecordSchema, type FilterOptions } from "@shared/schema";
import { z } from "zod";
import multer from "multer";
import * as XLSX from "xlsx";

const upload = multer({ storage: multer.memoryStorage() });

export async function registerRoutes(app: Express): Promise<Server> {
  
  // Get competency records with pagination and filters
  app.get("/api/competency-records", async (req, res) => {
    try {
      const page = parseInt(req.query.page as string) || 0;
      const limit = parseInt(req.query.limit as string) || 100;
      const filters: FilterOptions = {
        status: req.query.status as string,
        department: req.query.department as string,
        course: req.query.course as string,
        dateRange: req.query.dateRange as string,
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
            employeeId: row["Employee ID"] || row["EmployeeID"] || "",
            employeeName: row["Employee Name"] || row["Name"] || "",
            employeeEmail: row["Email"] || row["Employee Email"] || "",
            department: row["Department"] || "",
            courseName: row["Course Name"] || row["Course"] || "",
            courseCategory: row["Course Category"] || row["Category"] || "",
            status: row["Status"] || "not-started",
            progress: parseInt(row["Progress"] || "0"),
            startDate: row["Start Date"] ? new Date(row["Start Date"]) : null,
            completionDate: row["Completion Date"] ? new Date(row["Completion Date"]) : null,
            dueDate: row["Due Date"] ? new Date(row["Due Date"]) : null,
          };

          const validatedRecord = insertCompetencyRecordSchema.parse(record);
          records.push(validatedRecord);
        } catch (error) {
          console.error("Error processing row:", error);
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
        status: req.query.status as string,
        department: req.query.department as string,
        course: req.query.course as string,
        dateRange: req.query.dateRange as string,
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
      const filters: FilterOptions = {
        status: req.query.status as string,
        department: req.query.department as string,
        course: req.query.course as string,
        dateRange: req.query.dateRange as string,
      };

      Object.keys(filters).forEach(key => {
        if (!filters[key as keyof FilterOptions]) {
          delete filters[key as keyof FilterOptions];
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
      const filters: FilterOptions = {
        status: req.query.status as string,
        department: req.query.department as string,
        course: req.query.course as string,
        dateRange: req.query.dateRange as string,
      };

      Object.keys(filters).forEach(key => {
        if (!filters[key as keyof FilterOptions]) {
          delete filters[key as keyof FilterOptions];
        }
      });

      const stats = await storage.getCourseStats(filters);
      res.json(stats);
    } catch (error) {
      res.status(500).json({ message: "Failed to fetch course stats" });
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
