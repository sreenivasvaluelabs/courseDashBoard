import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import DataTable from "@/components/data-records/data-table";
import { type FilterOptions } from "@shared/schema";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Search, Filter } from "lucide-react";

export default function DataRecords() {
  const [page, setPage] = useState(0);
  const [searchQuery, setSearchQuery] = useState("");
  const [filters, setFilters] = useState<FilterOptions>({});
  const limit = 100;

  const { data, isLoading, error } = useQuery({
    queryKey: searchQuery 
      ? ['/api/search', { q: searchQuery, page, limit }]
      : ['/api/competency-records', { ...filters, page, limit }],
    queryFn: async ({ queryKey }) => {
      const [url, params] = queryKey;
      const searchParams = new URLSearchParams();
      
      Object.entries(params as any).forEach(([key, value]) => {
        if (value !== undefined && value !== '') {
          searchParams.append(key, value.toString());
        }
      });
      
      const response = await fetch(`${url}?${searchParams}`);
      if (!response.ok) throw new Error('Failed to fetch records');
      return response.json();
    },
  });

  const handleSearch = (query: string) => {
    setSearchQuery(query);
    setPage(0);
  };

  const handlePageChange = (newPage: number) => {
    setPage(newPage);
  };

  const totalPages = data ? Math.ceil(data.total / limit) : 0;

  return (
    <div className="p-6">
      <Card className="shadow-sm border border-gray-200">
        <CardHeader className="border-b border-gray-200">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between">
            <CardTitle className="text-lg font-semibold text-gray-900 mb-4 sm:mb-0">
              Employee Competency Records
            </CardTitle>
            <div className="flex items-center space-x-4">
              <div className="relative">
                <Input
                  placeholder="Search employees, courses..."
                  value={searchQuery}
                  onChange={(e) => handleSearch(e.target.value)}
                  className="pl-10 pr-4 py-2 w-64 focus:ring-2 focus:ring-cognizant-blue focus:border-cognizant-blue"
                />
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
              </div>
              <Button variant="outline" className="flex items-center">
                <Filter className="h-4 w-4 mr-2" />
                Filters
              </Button>
            </div>
          </div>
        </CardHeader>
        
        <CardContent className="p-0">
          <DataTable
            data={data?.records || []}
            isLoading={isLoading}
            error={error}
            page={page}
            totalPages={totalPages}
            totalRecords={data?.total || 0}
            onPageChange={handlePageChange}
          />
        </CardContent>
      </Card>
    </div>
  );
}
