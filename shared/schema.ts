import { sql } from "drizzle-orm";
import { pgTable, text, varchar, timestamp, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

export const competencyRecords = pgTable("competency_records", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  associateId: text("associate_id").notNull(),
  associateName: text("associate_name").notNull(),
  vertical: text("vertical"),
  grade: text("grade"),
  currentPractice: text("current_practice"),
  
  // Course Information
  course1Code: text("course1_code"),
  course1Name: text("course1_name"),
  course1Status: text("course1_status"),
  course1CompletionDate: timestamp("course1_completion_date"),
  
  course2Code: text("course2_code"),
  course2Name: text("course2_name"),
  course2Status: text("course2_status"),
  course2CompletionDate: timestamp("course2_completion_date"),
  
  course3Code: text("course3_code"),
  course3Name: text("course3_name"),
  course3Status: text("course3_status"),
  course3CompletionDate: timestamp("course3_completion_date"),
  
  finalCompletionStatus: text("final_completion_status"),
  
  // Project Information
  projectId: text("project_id"),
  projectName: text("project_name"),
  
  // Client Information
  clientId: text("client_id"),
  clientName: text("client_name"),
  
  // Department Information
  departmentCode: text("department_code"),
  departmentDescription: text("department_description"),
  
  // Supervisor Information
  hcmSupervisorId: text("hcm_supervisor_id"),
  hcmSupervisorName: text("hcm_supervisor_name"),
  
  // Additional fields
  market: text("market"),
  marketUnit: text("market_unit"),
  practiceArea: text("practice_area"),
  serviceLine: text("service_line"),
  competency: text("competency"),
  
  // Training and contribution status
  trainingCompleted: text("training_completed"),
  contributor: text("contributor"),
  ideaContributor: text("idea_contributor"),
  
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
  totalAssociates: number;
  course1Completed: number;
  course2Completed: number;
  course3Completed: number;
  finalCompleted: number;
  overallCompletionRate: number;
  trainingCompletedCount: number;
  contributorCount: number;
  ideaContributorCount: number;
}

export interface DepartmentStats {
  department: string;
  completionRate: number;
  totalAssociates: number;
  completed: number;
}

export interface CourseStats {
  courseName: string;
  courseCode: string;
  totalParticipants: number;
  completionRate: number;
  completed: number;
}

export interface VerticalStats {
  vertical: string;
  completionRate: number;
  totalAssociates: number;
  completed: number;
}

export interface ProjectStats {
  projectName: string;
  clientName: string;
  completionRate: number;
  totalAssociates: number;
}

export interface FilterOptions {
  finalStatus?: string;
  course1Status?: string;
  course2Status?: string;
  course3Status?: string;
  vertical?: string;
  department?: string;
  grade?: string;
  market?: string;
  practiceArea?: string;
  trainingCompleted?: string;
  contributor?: string;
  ideaContributor?: string;
  projectId?: string;
  projectName?: string;
  clientId?: string;
  clientName?: string;
  hcmSupervisorId?: string;
  hcmSupervisorName?: string;
}
