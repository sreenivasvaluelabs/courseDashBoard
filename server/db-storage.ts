import { db } from "./db";
import { competencyRecords } from "@shared/schema";
import { 
  type CompetencyRecord, 
  type InsertCompetencyRecord, 
  type DashboardStats, 
  type DepartmentStats, 
  type CourseStats, 
  type VerticalStats, 
  type ProjectStats, 
  type FilterOptions 
} from "@shared/schema";
import { eq, and, or, like, desc, sql } from "drizzle-orm";
import type { IStorage } from "./storage";

export class DatabaseStorage implements IStorage {
  private applyFilters(filters?: FilterOptions) {
    if (!filters) return [];
    
    const conditions = [];
    
    if (filters.finalStatus) {
      conditions.push(eq(competencyRecords.finalCompletionStatus, filters.finalStatus));
    }
    if (filters.course1Status) {
      conditions.push(eq(competencyRecords.course1Status, filters.course1Status));
    }
    if (filters.course2Status) {
      conditions.push(eq(competencyRecords.course2Status, filters.course2Status));
    }
    if (filters.course3Status) {
      conditions.push(eq(competencyRecords.course3Status, filters.course3Status));
    }
    if (filters.vertical) {
      conditions.push(eq(competencyRecords.vertical, filters.vertical));
    }
    if (filters.department) {
      conditions.push(eq(competencyRecords.departmentDescription, filters.department));
    }
    if (filters.grade) {
      conditions.push(eq(competencyRecords.grade, filters.grade));
    }
    if (filters.market) {
      conditions.push(eq(competencyRecords.market, filters.market));
    }
    if (filters.practiceArea) {
      conditions.push(eq(competencyRecords.practiceArea, filters.practiceArea));
    }
    if (filters.trainingCompleted) {
      conditions.push(eq(competencyRecords.trainingCompleted, filters.trainingCompleted));
    }
    if (filters.contributor) {
      conditions.push(eq(competencyRecords.contributor, filters.contributor));
    }
    if (filters.ideaContributor) {
      conditions.push(eq(competencyRecords.ideaContributor, filters.ideaContributor));
    }
    if (filters.projectId) {
      conditions.push(eq(competencyRecords.projectId, filters.projectId));
    }
    if (filters.clientId) {
      conditions.push(eq(competencyRecords.clientId, filters.clientId));
    }

    return conditions;
  }

  async getCompetencyRecords(filters?: FilterOptions, page: number = 0, limit: number = 100): Promise<{ records: CompetencyRecord[], total: number }> {
    const conditions = this.applyFilters(filters);
    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const [records, totalResult] = await Promise.all([
      db.select()
        .from(competencyRecords)
        .where(whereClause)
        .limit(limit)
        .offset(page * limit)
        .orderBy(desc(competencyRecords.createdAt)),
      
      db.select({ count: sql<number>`count(*)` })
        .from(competencyRecords)
        .where(whereClause)
    ]);

    return {
      records,
      total: totalResult[0]?.count || 0
    };
  }

  async getCompetencyRecord(id: string): Promise<CompetencyRecord | undefined> {
    const result = await db.select()
      .from(competencyRecords)
      .where(eq(competencyRecords.id, id))
      .limit(1);
    
    return result[0];
  }

  async createCompetencyRecord(record: InsertCompetencyRecord): Promise<CompetencyRecord> {
    const result = await db.insert(competencyRecords)
      .values(record)
      .returning();
    
    return result[0];
  }

  async updateCompetencyRecord(id: string, record: Partial<InsertCompetencyRecord>): Promise<CompetencyRecord | undefined> {
    const result = await db.update(competencyRecords)
      .set({ ...record, updatedAt: new Date() })
      .where(eq(competencyRecords.id, id))
      .returning();
    
    return result[0];
  }

  async deleteCompetencyRecord(id: string): Promise<boolean> {
    const result = await db.delete(competencyRecords)
      .where(eq(competencyRecords.id, id))
      .returning();
    
    return result.length > 0;
  }

  async bulkCreateCompetencyRecords(records: InsertCompetencyRecord[]): Promise<CompetencyRecord[]> {
    if (records.length === 0) return [];
    
    const result = await db.insert(competencyRecords)
      .values(records)
      .returning();
    
    return result;
  }

  async createEmployee(employee: InsertCompetencyRecord): Promise<CompetencyRecord> {
    const [created] = await db.insert(competencyRecords).values(employee).returning();
    return created;
  }

  async clearAllEmployees(): Promise<void> {
    await db.delete(competencyRecords);
  }

  async deleteEmployeeByName(name: string): Promise<boolean> {
    const result = await db.delete(competencyRecords)
      .where(eq(competencyRecords.associateName, name))
      .returning();
    
    return result.length > 0;
  }

  async getDashboardStats(filters?: FilterOptions): Promise<DashboardStats> {
    const conditions = this.applyFilters(filters);
    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const [stats] = await db.select({
      totalAssociates: sql<number>`COUNT(DISTINCT ${competencyRecords.associateId})::int`,
      course1Completed: sql<number>`COUNT(CASE WHEN ${competencyRecords.course1Status} = 'Completed' THEN 1 END)::int`,
      course2Completed: sql<number>`COUNT(CASE WHEN ${competencyRecords.course2Status} = 'Completed' THEN 1 END)::int`,
      course3Completed: sql<number>`COUNT(CASE WHEN ${competencyRecords.course3Status} = 'Completed' THEN 1 END)::int`,
      finalCompleted: sql<number>`COUNT(CASE WHEN ${competencyRecords.finalCompletionStatus} = 'Completed' THEN 1 END)::int`,
      trainingCompletedCount: sql<number>`COUNT(CASE WHEN ${competencyRecords.trainingCompleted} = 'Yes' THEN 1 END)::int`,
      contributorCount: sql<number>`COUNT(CASE WHEN ${competencyRecords.contributor} = 'Yes' THEN 1 END)::int`,
      ideaContributorCount: sql<number>`COUNT(CASE WHEN ${competencyRecords.ideaContributor} IN ('Yes', '2025') THEN 1 END)::int`,
      totalRecords: sql<number>`COUNT(*)::int`
    })
    .from(competencyRecords)
    .where(whereClause);

    const overallCompletionRate = stats.totalRecords > 0 ? (stats.finalCompleted / stats.totalRecords) * 100 : 0;

    return {
      totalAssociates: Number(stats.totalAssociates),
      course1Completed: Number(stats.course1Completed),
      course2Completed: Number(stats.course2Completed),
      course3Completed: Number(stats.course3Completed),
      finalCompleted: Number(stats.finalCompleted),
      overallCompletionRate,
      trainingCompletedCount: Number(stats.trainingCompletedCount),
      contributorCount: Number(stats.contributorCount),
      ideaContributorCount: Number(stats.ideaContributorCount),
    };
  }

  async getDepartmentStats(filters?: FilterOptions): Promise<DepartmentStats[]> {
    const conditions = this.applyFilters(filters);
    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const stats = await db.select({
      department: competencyRecords.departmentDescription,
      totalAssociates: sql<number>`COUNT(DISTINCT ${competencyRecords.associateId})`,
      completed: sql<number>`COUNT(CASE WHEN ${competencyRecords.finalCompletionStatus} = 'Completed' THEN 1 END)`,
      total: sql<number>`COUNT(*)`
    })
    .from(competencyRecords)
    .where(whereClause)
    .groupBy(competencyRecords.departmentDescription)
    .having(sql`COUNT(*) > 0`);

    return stats.map(stat => ({
      department: stat.department || 'Unknown',
      totalAssociates: stat.totalAssociates,
      completed: stat.completed,
      completionRate: stat.total > 0 ? (stat.completed / stat.total) * 100 : 0,
    }));
  }

  async getCourseStats(filters?: FilterOptions): Promise<CourseStats[]> {
    const conditions = this.applyFilters(filters);
    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    // Course 1 stats
    const course1Stats = await db.select({
      courseName: competencyRecords.course1Name,
      courseCode: competencyRecords.course1Code,
      totalParticipants: sql<number>`COUNT(*)`,
      completed: sql<number>`COUNT(CASE WHEN ${competencyRecords.course1Status} = 'Completed' THEN 1 END)`
    })
    .from(competencyRecords)
    .where(and(sql`${competencyRecords.course1Name} IS NOT NULL`, whereClause))
    .groupBy(competencyRecords.course1Name, competencyRecords.course1Code);

    // Course 2 stats
    const course2Stats = await db.select({
      courseName: competencyRecords.course2Name,
      courseCode: competencyRecords.course2Code,
      totalParticipants: sql<number>`COUNT(*)`,
      completed: sql<number>`COUNT(CASE WHEN ${competencyRecords.course2Status} = 'Completed' THEN 1 END)`
    })
    .from(competencyRecords)
    .where(and(sql`${competencyRecords.course2Name} IS NOT NULL`, whereClause))
    .groupBy(competencyRecords.course2Name, competencyRecords.course2Code);

    // Course 3 stats
    const course3Stats = await db.select({
      courseName: competencyRecords.course3Name,
      courseCode: competencyRecords.course3Code,
      totalParticipants: sql<number>`COUNT(*)`,
      completed: sql<number>`COUNT(CASE WHEN ${competencyRecords.course3Status} = 'Completed' THEN 1 END)`
    })
    .from(competencyRecords)
    .where(and(sql`${competencyRecords.course3Name} IS NOT NULL`, whereClause))
    .groupBy(competencyRecords.course3Name, competencyRecords.course3Code);

    const allStats = [
      ...course1Stats.map(stat => ({
        courseName: stat.courseName || '',
        courseCode: stat.courseCode || '',
        totalParticipants: stat.totalParticipants,
        completed: stat.completed,
        completionRate: stat.totalParticipants > 0 ? (stat.completed / stat.totalParticipants) * 100 : 0
      })),
      ...course2Stats.map(stat => ({
        courseName: stat.courseName || '',
        courseCode: stat.courseCode || '',
        totalParticipants: stat.totalParticipants,
        completed: stat.completed,
        completionRate: stat.totalParticipants > 0 ? (stat.completed / stat.totalParticipants) * 100 : 0
      })),
      ...course3Stats.map(stat => ({
        courseName: stat.courseName || '',
        courseCode: stat.courseCode || '',
        totalParticipants: stat.totalParticipants,
        completed: stat.completed,
        completionRate: stat.totalParticipants > 0 ? (stat.completed / stat.totalParticipants) * 100 : 0
      }))
    ];

    return allStats.sort((a, b) => b.completionRate - a.completionRate);
  }

  async getVerticalStats(filters?: FilterOptions): Promise<VerticalStats[]> {
    const conditions = this.applyFilters(filters);
    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const stats = await db.select({
      vertical: competencyRecords.vertical,
      totalAssociates: sql<number>`COUNT(DISTINCT ${competencyRecords.associateId})`,
      completed: sql<number>`COUNT(CASE WHEN ${competencyRecords.finalCompletionStatus} = 'Completed' THEN 1 END)`,
      total: sql<number>`COUNT(*)`
    })
    .from(competencyRecords)
    .where(whereClause)
    .groupBy(competencyRecords.vertical)
    .having(sql`COUNT(*) > 0`);

    return stats.map(stat => ({
      vertical: stat.vertical || 'Unknown',
      totalAssociates: stat.totalAssociates,
      completed: stat.completed,
      completionRate: stat.total > 0 ? (stat.completed / stat.total) * 100 : 0,
    }));
  }

  async getProjectStats(filters?: FilterOptions): Promise<ProjectStats[]> {
    const conditions = this.applyFilters(filters);
    const whereClause = conditions.length > 0 ? and(...conditions) : undefined;

    const stats = await db.select({
      projectName: competencyRecords.projectName,
      clientName: competencyRecords.clientName,
      totalAssociates: sql<number>`COUNT(DISTINCT ${competencyRecords.associateId})`,
      completed: sql<number>`COUNT(CASE WHEN ${competencyRecords.finalCompletionStatus} = 'Completed' THEN 1 END)`,
      total: sql<number>`COUNT(*)`
    })
    .from(competencyRecords)
    .where(and(sql`${competencyRecords.projectName} IS NOT NULL`, whereClause))
    .groupBy(competencyRecords.projectName, competencyRecords.clientName)
    .having(sql`COUNT(*) > 0`);

    return stats.map(stat => ({
      projectName: stat.projectName || '',
      clientName: stat.clientName || 'Unknown',
      totalAssociates: stat.totalAssociates,
      completionRate: stat.total > 0 ? (stat.completed / stat.total) * 100 : 0,
    }));
  }

  async searchRecords(query: string, page: number = 0, limit: number = 100): Promise<{ records: CompetencyRecord[], total: number }> {
    const searchPattern = `%${query.toLowerCase()}%`;
    
    const searchCondition = or(
      like(sql`LOWER(${competencyRecords.associateName})`, searchPattern),
      like(sql`LOWER(${competencyRecords.associateId})`, searchPattern),
      like(sql`LOWER(${competencyRecords.departmentDescription})`, searchPattern),
      like(sql`LOWER(${competencyRecords.projectName})`, searchPattern),
      like(sql`LOWER(${competencyRecords.clientName})`, searchPattern),
      like(sql`LOWER(${competencyRecords.course1Name})`, searchPattern),
      like(sql`LOWER(${competencyRecords.course2Name})`, searchPattern),
      like(sql`LOWER(${competencyRecords.course3Name})`, searchPattern),
      like(sql`LOWER(${competencyRecords.vertical})`, searchPattern)
    );

    const [records, totalResult] = await Promise.all([
      db.select()
        .from(competencyRecords)
        .where(searchCondition)
        .limit(limit)
        .offset(page * limit)
        .orderBy(desc(competencyRecords.createdAt)),
      
      db.select({ count: sql<number>`count(*)` })
        .from(competencyRecords)
        .where(searchCondition)
    ]);

    return {
      records,
      total: totalResult[0]?.count || 0
    };
  }
}