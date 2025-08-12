import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
// Icons removed since import/export options are not needed
import { type FilterOptions } from "@shared/schema";

interface FilterSectionProps {
  onFilterChange: (filters: FilterOptions) => void;
}

export default function FilterSection({ onFilterChange }: FilterSectionProps) {
  const [filters, setFilters] = useState<FilterOptions>({});

  const handleFilterChange = (key: keyof FilterOptions, value: string) => {
    const newFilters = { ...filters, [key]: value || undefined };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const clearFilters = () => {
    setFilters({});
    onFilterChange({});
  };

  return (
    <Card className="shadow-sm border border-gray-200 mb-6">
      <CardContent className="p-6">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between mb-4">
          <h2 className="text-lg font-semibold text-gray-900 mb-4 lg:mb-0">
            Competency Dashboard
          </h2>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4">
          {/* Final Completion Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Final Status</label>
            <Select value={filters.finalStatus || "all"} onValueChange={(value) => handleFilterChange('finalStatus', value === "all" ? "" : value)}>
              <SelectTrigger className="focus:ring-2 focus:ring-cognizant-blue focus:border-cognizant-blue">
                <SelectValue placeholder="All Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="Completed">Completed</SelectItem>
                <SelectItem value="Not Completed">Not Completed</SelectItem>
                <SelectItem value="in-progress">In Progress</SelectItem>
                <SelectItem value="not-started">Not Started</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Vertical Filter */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Vertical</label>
            <Select value={filters.vertical || "all"} onValueChange={(value) => handleFilterChange('vertical', value === "all" ? "" : value)}>
              <SelectTrigger className="focus:ring-2 focus:ring-cognizant-blue focus:border-cognizant-blue">
                <SelectValue placeholder="All Verticals" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Verticals</SelectItem>
                <SelectItem value="BFS">BFS</SelectItem>
                <SelectItem value="RETAIL">RETAIL</SelectItem>
                <SelectItem value="Healthcare">Healthcare</SelectItem>
                <SelectItem value="Manufacturing">Manufacturing</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Training Completed */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Training Completed</label>
            <Select value={filters.trainingCompleted || "all"} onValueChange={(value) => handleFilterChange('trainingCompleted', value === "all" ? "" : value)}>
              <SelectTrigger className="focus:ring-2 focus:ring-cognizant-blue focus:border-cognizant-blue">
                <SelectValue placeholder="All" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="Yes">Yes</SelectItem>
                <SelectItem value="No">No</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Idea Contributor */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Idea Contributor</label>
            <Select value={filters.ideaContributor || "all"} onValueChange={(value) => handleFilterChange('ideaContributor', value === "all" ? "" : value)}>
              <SelectTrigger className="focus:ring-2 focus:ring-cognizant-blue focus:border-cognizant-blue">
                <SelectValue placeholder="All" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All</SelectItem>
                <SelectItem value="Yes">Yes</SelectItem>
                <SelectItem value="2025">2025</SelectItem>
                <SelectItem value="No">No</SelectItem>
              </SelectContent>
            </Select>
          </div>


        </div>
        
        {Object.values(filters).some(value => value) && (
          <div className="mt-4">
            <Button variant="outline" onClick={clearFilters} size="sm">
              Clear Filters
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
