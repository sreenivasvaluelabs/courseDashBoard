export interface CompetencyFilters {
  status?: string;
  department?: string;
  course?: string;
  dateRange?: string;
}

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ChartDataPoint {
  name: string;
  value: number;
  color?: string;
}

export interface TrendDataPoint {
  month: string;
  completed: number;
  inProgress?: number;
  notStarted?: number;
}

export interface DepartmentChartData {
  department: string;
  completionRate: number;
  totalEmployees: number;
}

export interface CourseRanking {
  courseName: string;
  courseCategory: string;
  completionRate: number;
  totalParticipants: number;
  rank: number;
}
