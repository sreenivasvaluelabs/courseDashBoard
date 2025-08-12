import { useState, useEffect } from "react";
import { useQuery } from "@tanstack/react-query";
import { queryClient } from "@/lib/queryClient";
import StatsCards from "@/components/dashboard/stats-cards";
import ChartsGrid from "@/components/dashboard/charts-grid";
import FilterSection from "@/components/dashboard/filter-section";
import { type FilterOptions, type DashboardStats, type DepartmentStats, type CourseStats } from "@shared/schema";

export default function Dashboard() {
  const [filters, setFilters] = useState<FilterOptions>({});

  // Clear all cached data on component mount to ensure fresh data
  useEffect(() => {
    queryClient.invalidateQueries();
    queryClient.refetchQueries();
  }, []);

  const { data: stats, isLoading: statsLoading, refetch: refetchStats } = useQuery<DashboardStats>({
    queryKey: ['/api/dashboard/stats'],
    staleTime: 0,
    gcTime: 0,
  });

  const { data: departmentStats, isLoading: departmentLoading } = useQuery<DepartmentStats[]>({
    queryKey: ['/api/dashboard/departments'],
    staleTime: 0,
    gcTime: 0,
  });

  const { data: courseStats, isLoading: courseLoading } = useQuery<CourseStats[]>({
    queryKey: ['/api/dashboard/courses'],
    staleTime: 0,
    gcTime: 0,
  });

  const handleFilterChange = (newFilters: FilterOptions) => {
    setFilters(newFilters);
  };

  return (
    <div className="p-6">
      <FilterSection onFilterChange={handleFilterChange} />
      
      <StatsCards 
        stats={stats} 
        isLoading={statsLoading} 
      />
      
      <ChartsGrid 
        departmentStats={departmentStats}
        courseStats={courseStats}
        stats={stats}
        isLoading={departmentLoading || courseLoading || statsLoading}
      />
    </div>
  );
}
