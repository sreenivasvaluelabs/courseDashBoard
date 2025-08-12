import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const competencyRecords = pgTable("competency_records", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  employeeId: text("employee_id").notNull(),
  employeeName: text("employee_name").notNull(),
  employeeEmail: text("employee_email").notNull(),
  department: text("department").notNull(),
  courseName: text("course_name").notNull(),
  courseCategory: text("course_category").notNull(),
  status: text("status").notNull(), // completed, in-progress, not-started
  progress: integer("progress").notNull().default(0), // 0-100
  startDate: timestamp("start_date"),
  completionDate: timestamp("completion_date"),
  dueDate: timestamp("due_date"),
  createdAt: timestamp("created_at").defaultNow(),
  updatedAt: timestamp("updated_at").defaultNow(),
});

export const insertCompetencyRecordSchema = createInsertSchema(competencyRecords).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export type InsertCompetencyRecord = z.infer<typeof insertCompetencyRecordSchema>;
export type CompetencyRecord = typeof competencyRecords.$inferSelect;

// Dashboard stats types
export interface DashboardStats {
  totalEmployees: number;
  completedCourses: number;
  inProgressCourses: number;
  notStartedCourses: number;
  completionRate: number;
}

export interface DepartmentStats {
  department: string;
  completionRate: number;
  totalEmployees: number;
  completed: number;
}

export interface CourseStats {
  courseName: string;
  courseCategory: string;
  totalParticipants: number;
  completionRate: number;
  completed: number;
}

export interface FilterOptions {
  status?: string;
  department?: string;
  course?: string;
  dateRange?: string;
}
