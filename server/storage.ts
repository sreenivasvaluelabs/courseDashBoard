import { type CompetencyRecord, type InsertCompetencyRecord, type DashboardStats, type DepartmentStats, type CourseStats, type FilterOptions } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Competency records
  getCompetencyRecords(filters?: FilterOptions, page?: number, limit?: number): Promise<{ records: CompetencyRecord[], total: number }>;
  getCompetencyRecord(id: string): Promise<CompetencyRecord | undefined>;
  createCompetencyRecord(record: InsertCompetencyRecord): Promise<CompetencyRecord>;
  updateCompetencyRecord(id: string, record: Partial<InsertCompetencyRecord>): Promise<CompetencyRecord | undefined>;
  deleteCompetencyRecord(id: string): Promise<boolean>;
  bulkCreateCompetencyRecords(records: InsertCompetencyRecord[]): Promise<CompetencyRecord[]>;
  
  // Dashboard analytics
  getDashboardStats(filters?: FilterOptions): Promise<DashboardStats>;
  getDepartmentStats(filters?: FilterOptions): Promise<DepartmentStats[]>;
  getCourseStats(filters?: FilterOptions): Promise<CourseStats[]>;
  
  // Search
  searchRecords(query: string, page?: number, limit?: number): Promise<{ records: CompetencyRecord[], total: number }>;
}

export class MemStorage implements IStorage {
  private competencyRecords: Map<string, CompetencyRecord>;

  constructor() {
    this.competencyRecords = new Map();
    this.initializeSampleData();
  }

  private initializeSampleData() {
    // Initialize with empty data - real data will come from Excel uploads
  }

  private applyFilters(records: CompetencyRecord[], filters?: FilterOptions): CompetencyRecord[] {
    if (!filters) return records;

    return records.filter(record => {
      if (filters.status && record.status !== filters.status) return false;
      if (filters.department && record.department !== filters.department) return false;
      if (filters.course && record.courseName !== filters.course) return false;
      return true;
    });
  }

  async getCompetencyRecords(filters?: FilterOptions, page: number = 0, limit: number = 100): Promise<{ records: CompetencyRecord[], total: number }> {
    const allRecords = Array.from(this.competencyRecords.values());
    const filteredRecords = this.applyFilters(allRecords, filters);
    const startIndex = page * limit;
    const endIndex = startIndex + limit;
    
    return {
      records: filteredRecords.slice(startIndex, endIndex),
      total: filteredRecords.length
    };
  }

  async getCompetencyRecord(id: string): Promise<CompetencyRecord | undefined> {
    return this.competencyRecords.get(id);
  }

  async createCompetencyRecord(insertRecord: InsertCompetencyRecord): Promise<CompetencyRecord> {
    const id = randomUUID();
    const record: CompetencyRecord = {
      ...insertRecord,
      id,
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    this.competencyRecords.set(id, record);
    return record;
  }

  async updateCompetencyRecord(id: string, updateRecord: Partial<InsertCompetencyRecord>): Promise<CompetencyRecord | undefined> {
    const existing = this.competencyRecords.get(id);
    if (!existing) return undefined;

    const updated: CompetencyRecord = {
      ...existing,
      ...updateRecord,
      updatedAt: new Date(),
    };
    this.competencyRecords.set(id, updated);
    return updated;
  }

  async deleteCompetencyRecord(id: string): Promise<boolean> {
    return this.competencyRecords.delete(id);
  }

  async bulkCreateCompetencyRecords(records: InsertCompetencyRecord[]): Promise<CompetencyRecord[]> {
    const createdRecords: CompetencyRecord[] = [];
    
    for (const insertRecord of records) {
      const record = await this.createCompetencyRecord(insertRecord);
      createdRecords.push(record);
    }
    
    return createdRecords;
  }

  async getDashboardStats(filters?: FilterOptions): Promise<DashboardStats> {
    const allRecords = Array.from(this.competencyRecords.values());
    const filteredRecords = this.applyFilters(allRecords, filters);
    
    const uniqueEmployees = new Set(filteredRecords.map(r => r.employeeId));
    const completed = filteredRecords.filter(r => r.status === 'completed').length;
    const inProgress = filteredRecords.filter(r => r.status === 'in-progress').length;
    const notStarted = filteredRecords.filter(r => r.status === 'not-started').length;
    
    return {
      totalEmployees: uniqueEmployees.size,
      completedCourses: completed,
      inProgressCourses: inProgress,
      notStartedCourses: notStarted,
      completionRate: filteredRecords.length > 0 ? (completed / filteredRecords.length) * 100 : 0,
    };
  }

  async getDepartmentStats(filters?: FilterOptions): Promise<DepartmentStats[]> {
    const allRecords = Array.from(this.competencyRecords.values());
    const filteredRecords = this.applyFilters(allRecords, filters);
    
    const departmentMap = new Map<string, { total: number, completed: number, employees: Set<string> }>();
    
    filteredRecords.forEach(record => {
      const dept = record.department;
      if (!departmentMap.has(dept)) {
        departmentMap.set(dept, { total: 0, completed: 0, employees: new Set() });
      }
      
      const stats = departmentMap.get(dept)!;
      stats.total++;
      stats.employees.add(record.employeeId);
      if (record.status === 'completed') {
        stats.completed++;
      }
    });
    
    return Array.from(departmentMap.entries()).map(([department, stats]) => ({
      department,
      totalEmployees: stats.employees.size,
      completed: stats.completed,
      completionRate: stats.total > 0 ? (stats.completed / stats.total) * 100 : 0,
    }));
  }

  async getCourseStats(filters?: FilterOptions): Promise<CourseStats[]> {
    const allRecords = Array.from(this.competencyRecords.values());
    const filteredRecords = this.applyFilters(allRecords, filters);
    
    const courseMap = new Map<string, { total: number, completed: number, category: string }>();
    
    filteredRecords.forEach(record => {
      const course = record.courseName;
      if (!courseMap.has(course)) {
        courseMap.set(course, { total: 0, completed: 0, category: record.courseCategory });
      }
      
      const stats = courseMap.get(course)!;
      stats.total++;
      if (record.status === 'completed') {
        stats.completed++;
      }
    });
    
    return Array.from(courseMap.entries()).map(([courseName, stats]) => ({
      courseName,
      courseCategory: stats.category,
      totalParticipants: stats.total,
      completed: stats.completed,
      completionRate: stats.total > 0 ? (stats.completed / stats.total) * 100 : 0,
    })).sort((a, b) => b.completionRate - a.completionRate);
  }

  async searchRecords(query: string, page: number = 0, limit: number = 100): Promise<{ records: CompetencyRecord[], total: number }> {
    const allRecords = Array.from(this.competencyRecords.values());
    const searchQuery = query.toLowerCase();
    
    const filteredRecords = allRecords.filter(record => 
      record.employeeName.toLowerCase().includes(searchQuery) ||
      record.employeeEmail.toLowerCase().includes(searchQuery) ||
      record.department.toLowerCase().includes(searchQuery) ||
      record.courseName.toLowerCase().includes(searchQuery) ||
      record.courseCategory.toLowerCase().includes(searchQuery) ||
      record.status.toLowerCase().includes(searchQuery)
    );
    
    const startIndex = page * limit;
    const endIndex = startIndex + limit;
    
    return {
      records: filteredRecords.slice(startIndex, endIndex),
      total: filteredRecords.length
    };
  }
}

export const storage = new MemStorage();
