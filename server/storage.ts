import { type CompetencyRecord, type InsertCompetencyRecord, type DashboardStats, type DepartmentStats, type CourseStats, type VerticalStats, type ProjectStats, type FilterOptions } from "@shared/schema";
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
  getVerticalStats(filters?: FilterOptions): Promise<VerticalStats[]>;
  getProjectStats(filters?: FilterOptions): Promise<ProjectStats[]>;
  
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
      if (filters.finalStatus && record.finalCompletionStatus !== filters.finalStatus) return false;
      if (filters.course1Status && record.course1Status !== filters.course1Status) return false;
      if (filters.course2Status && record.course2Status !== filters.course2Status) return false;
      if (filters.course3Status && record.course3Status !== filters.course3Status) return false;
      if (filters.vertical && record.vertical !== filters.vertical) return false;
      if (filters.department && record.departmentDescription !== filters.department) return false;
      if (filters.grade && record.grade !== filters.grade) return false;
      if (filters.market && record.market !== filters.market) return false;
      if (filters.practiceArea && record.practiceArea !== filters.practiceArea) return false;
      if (filters.trainingCompleted && record.trainingCompleted !== filters.trainingCompleted) return false;
      if (filters.contributor && record.contributor !== filters.contributor) return false;
      if (filters.ideaContributor && record.ideaContributor !== filters.ideaContributor) return false;
      if (filters.projectId && record.projectId !== filters.projectId) return false;
      if (filters.clientId && record.clientId !== filters.clientId) return false;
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
      id,
      associateId: insertRecord.associateId,
      associateName: insertRecord.associateName,
      vertical: insertRecord.vertical || null,
      grade: insertRecord.grade || null,
      currentPractice: insertRecord.currentPractice || null,
      course1Code: insertRecord.course1Code || null,
      course1Name: insertRecord.course1Name || null,
      course1Status: insertRecord.course1Status || null,
      course1CompletionDate: insertRecord.course1CompletionDate || null,
      course2Code: insertRecord.course2Code || null,
      course2Name: insertRecord.course2Name || null,
      course2Status: insertRecord.course2Status || null,
      course2CompletionDate: insertRecord.course2CompletionDate || null,
      course3Code: insertRecord.course3Code || null,
      course3Name: insertRecord.course3Name || null,
      course3Status: insertRecord.course3Status || null,
      course3CompletionDate: insertRecord.course3CompletionDate || null,
      finalCompletionStatus: insertRecord.finalCompletionStatus || null,
      projectId: insertRecord.projectId || null,
      projectName: insertRecord.projectName || null,
      clientId: insertRecord.clientId || null,
      clientName: insertRecord.clientName || null,
      departmentCode: insertRecord.departmentCode || null,
      departmentDescription: insertRecord.departmentDescription || null,
      hcmSupervisorId: insertRecord.hcmSupervisorId || null,
      hcmSupervisorName: insertRecord.hcmSupervisorName || null,
      market: insertRecord.market || null,
      marketUnit: insertRecord.marketUnit || null,
      practiceArea: insertRecord.practiceArea || null,
      serviceLine: insertRecord.serviceLine || null,
      competency: insertRecord.competency || null,
      trainingCompleted: insertRecord.trainingCompleted || null,
      contributor: insertRecord.contributor || null,
      ideaContributor: insertRecord.ideaContributor || null,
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
    
    const uniqueAssociates = new Set(filteredRecords.map(r => r.associateId));
    const course1Completed = filteredRecords.filter(r => r.course1Status === 'Completed').length;
    const course2Completed = filteredRecords.filter(r => r.course2Status === 'Completed').length;
    const course3Completed = filteredRecords.filter(r => r.course3Status === 'Completed').length;
    const finalCompleted = filteredRecords.filter(r => r.finalCompletionStatus === 'Completed').length;
    const trainingCompletedCount = filteredRecords.filter(r => r.trainingCompleted === 'Yes').length;
    const contributorCount = filteredRecords.filter(r => r.contributor === 'Yes').length;
    const ideaContributorCount = filteredRecords.filter(r => r.ideaContributor === 'Yes').length;
    
    return {
      totalAssociates: uniqueAssociates.size,
      course1Completed,
      course2Completed,
      course3Completed,
      finalCompleted,
      overallCompletionRate: filteredRecords.length > 0 ? (finalCompleted / filteredRecords.length) * 100 : 0,
      trainingCompletedCount,
      contributorCount,
      ideaContributorCount,
    };
  }

  async getDepartmentStats(filters?: FilterOptions): Promise<DepartmentStats[]> {
    const allRecords = Array.from(this.competencyRecords.values());
    const filteredRecords = this.applyFilters(allRecords, filters);
    
    const departmentMap = new Map<string, { total: number, completed: number, associates: Set<string> }>();
    
    filteredRecords.forEach(record => {
      const dept = record.departmentDescription || 'Unknown';
      if (!departmentMap.has(dept)) {
        departmentMap.set(dept, { total: 0, completed: 0, associates: new Set() });
      }
      
      const stats = departmentMap.get(dept)!;
      stats.total++;
      stats.associates.add(record.associateId);
      if (record.finalCompletionStatus === 'Completed') {
        stats.completed++;
      }
    });
    
    return Array.from(departmentMap.entries()).map(([department, stats]) => ({
      department,
      totalAssociates: stats.associates.size,
      completed: stats.completed,
      completionRate: stats.total > 0 ? (stats.completed / stats.total) * 100 : 0,
    }));
  }

  async getCourseStats(filters?: FilterOptions): Promise<CourseStats[]> {
    const allRecords = Array.from(this.competencyRecords.values());
    const filteredRecords = this.applyFilters(allRecords, filters);
    
    const courseStats: CourseStats[] = [];
    
    // Course 1 stats
    const course1Map = new Map<string, { total: number, completed: number, code: string }>();
    filteredRecords.forEach(record => {
      if (record.course1Name) {
        const key = record.course1Name;
        if (!course1Map.has(key)) {
          course1Map.set(key, { total: 0, completed: 0, code: record.course1Code || '' });
        }
        const stats = course1Map.get(key)!;
        stats.total++;
        if (record.course1Status === 'Completed') {
          stats.completed++;
        }
      }
    });
    
    course1Map.forEach((stats, courseName) => {
      courseStats.push({
        courseName,
        courseCode: stats.code,
        totalParticipants: stats.total,
        completed: stats.completed,
        completionRate: stats.total > 0 ? (stats.completed / stats.total) * 100 : 0,
      });
    });
    
    // Course 2 stats
    const course2Map = new Map<string, { total: number, completed: number, code: string }>();
    filteredRecords.forEach(record => {
      if (record.course2Name) {
        const key = record.course2Name;
        if (!course2Map.has(key)) {
          course2Map.set(key, { total: 0, completed: 0, code: record.course2Code || '' });
        }
        const stats = course2Map.get(key)!;
        stats.total++;
        if (record.course2Status === 'Completed') {
          stats.completed++;
        }
      }
    });
    
    course2Map.forEach((stats, courseName) => {
      courseStats.push({
        courseName,
        courseCode: stats.code,
        totalParticipants: stats.total,
        completed: stats.completed,
        completionRate: stats.total > 0 ? (stats.completed / stats.total) * 100 : 0,
      });
    });
    
    // Course 3 stats
    const course3Map = new Map<string, { total: number, completed: number, code: string }>();
    filteredRecords.forEach(record => {
      if (record.course3Name) {
        const key = record.course3Name;
        if (!course3Map.has(key)) {
          course3Map.set(key, { total: 0, completed: 0, code: record.course3Code || '' });
        }
        const stats = course3Map.get(key)!;
        stats.total++;
        if (record.course3Status === 'Completed') {
          stats.completed++;
        }
      }
    });
    
    course3Map.forEach((stats, courseName) => {
      courseStats.push({
        courseName,
        courseCode: stats.code,
        totalParticipants: stats.total,
        completed: stats.completed,
        completionRate: stats.total > 0 ? (stats.completed / stats.total) * 100 : 0,
      });
    });
    
    return courseStats.sort((a, b) => b.completionRate - a.completionRate);
  }

  async getVerticalStats(filters?: FilterOptions): Promise<VerticalStats[]> {
    const allRecords = Array.from(this.competencyRecords.values());
    const filteredRecords = this.applyFilters(allRecords, filters);
    
    const verticalMap = new Map<string, { total: number, completed: number, associates: Set<string> }>();
    
    filteredRecords.forEach(record => {
      const vertical = record.vertical || 'Unknown';
      if (!verticalMap.has(vertical)) {
        verticalMap.set(vertical, { total: 0, completed: 0, associates: new Set() });
      }
      
      const stats = verticalMap.get(vertical)!;
      stats.total++;
      stats.associates.add(record.associateId);
      if (record.finalCompletionStatus === 'Completed') {
        stats.completed++;
      }
    });
    
    return Array.from(verticalMap.entries()).map(([vertical, stats]) => ({
      vertical,
      totalAssociates: stats.associates.size,
      completed: stats.completed,
      completionRate: stats.total > 0 ? (stats.completed / stats.total) * 100 : 0,
    }));
  }

  async getProjectStats(filters?: FilterOptions): Promise<ProjectStats[]> {
    const allRecords = Array.from(this.competencyRecords.values());
    const filteredRecords = this.applyFilters(allRecords, filters);
    
    const projectMap = new Map<string, { total: number, completed: number, associates: Set<string>, clientName: string }>();
    
    filteredRecords.forEach(record => {
      if (record.projectName) {
        const key = record.projectName;
        if (!projectMap.has(key)) {
          projectMap.set(key, { 
            total: 0, 
            completed: 0, 
            associates: new Set(), 
            clientName: record.clientName || 'Unknown'
          });
        }
        
        const stats = projectMap.get(key)!;
        stats.total++;
        stats.associates.add(record.associateId);
        if (record.finalCompletionStatus === 'Completed') {
          stats.completed++;
        }
      }
    });
    
    return Array.from(projectMap.entries()).map(([projectName, stats]) => ({
      projectName,
      clientName: stats.clientName,
      totalAssociates: stats.associates.size,
      completionRate: stats.total > 0 ? (stats.completed / stats.total) * 100 : 0,
    }));
  }

  async searchRecords(query: string, page: number = 0, limit: number = 100): Promise<{ records: CompetencyRecord[], total: number }> {
    const allRecords = Array.from(this.competencyRecords.values());
    const searchQuery = query.toLowerCase();
    
    const filteredRecords = allRecords.filter(record => 
      record.associateName.toLowerCase().includes(searchQuery) ||
      record.associateId.toString().includes(searchQuery) ||
      (record.departmentDescription && record.departmentDescription.toLowerCase().includes(searchQuery)) ||
      (record.projectName && record.projectName.toLowerCase().includes(searchQuery)) ||
      (record.clientName && record.clientName.toLowerCase().includes(searchQuery)) ||
      (record.course1Name && record.course1Name.toLowerCase().includes(searchQuery)) ||
      (record.course2Name && record.course2Name.toLowerCase().includes(searchQuery)) ||
      (record.course3Name && record.course3Name.toLowerCase().includes(searchQuery)) ||
      (record.vertical && record.vertical.toLowerCase().includes(searchQuery))
    );
    
    const startIndex = page * limit;
    const endIndex = startIndex + limit;
    
    return {
      records: filteredRecords.slice(startIndex, endIndex),
      total: filteredRecords.length
    };
  }
}

import { DatabaseStorage } from "./db-storage";

export const storage = new DatabaseStorage();
