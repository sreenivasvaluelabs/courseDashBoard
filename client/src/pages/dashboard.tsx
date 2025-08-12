import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import StatsCards from "@/components/dashboard/stats-cards";
import ChartsGrid from "@/components/dashboard/charts-grid";
import FilterSection from "@/components/dashboard/filter-section";
import { type FilterOptions } from "@shared/schema";

export default function Dashboard() {
  const [filters, setFilters] = useState<FilterOptions>({});

  const { data: stats, isLoading: statsLoading } = useQuery({
    queryKey: ['/api/dashboard/stats', filters],
    queryFn: async ({ queryKey }) => {
      const [url, filterParams] = queryKey;
      const searchParams = new URLSearchParams();
      
      Object.entries(filterParams as FilterOptions).forEach(([key, value]) => {
        if (value) searchParams.append(key, value);
      });
      
      const response = await fetch(`${url}?${searchParams}`);
      if (!response.ok) throw new Error('Failed to fetch stats');
      return response.json();
    },
  });

  const { data: departmentStats, isLoading: departmentLoading } = useQuery({
    queryKey: ['/api/dashboard/departments', filters],
    queryFn: async ({ queryKey }) => {
      const [url, filterParams] = queryKey;
      const searchParams = new URLSearchParams();
      
      Object.entries(filterParams as FilterOptions).forEach(([key, value]) => {
        if (value) searchParams.append(key, value);
      });
      
      const response = await fetch(`${url}?${searchParams}`);
      if (!response.ok) throw new Error('Failed to fetch department stats');
      return response.json();
    },
  });

  const { data: courseStats, isLoading: courseLoading } = useQuery({
    queryKey: ['/api/dashboard/courses', filters],
    queryFn: async ({ queryKey }) => {
      const [url, filterParams] = queryKey;
      const searchParams = new URLSearchParams();
      
      Object.entries(filterParams as FilterOptions).forEach(([key, value]) => {
        if (value) searchParams.append(key, value);
      });
      
      const response = await fetch(`${url}?${searchParams}`);
      if (!response.ok) throw new Error('Failed to fetch course stats');
      return response.json();
    },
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
