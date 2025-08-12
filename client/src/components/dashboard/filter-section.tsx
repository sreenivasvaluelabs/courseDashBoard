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

          {/* Project ID */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Project ID</label>
            <Select value={filters.projectId || "all"} onValueChange={(value) => handleFilterChange('projectId', value === "all" ? "" : value)}>
              <SelectTrigger className="focus:ring-2 focus:ring-cognizant-blue focus:border-cognizant-blue">
                <SelectValue placeholder="All Project IDs" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Project IDs</SelectItem>
                <SelectItem value="1000449687">1000449687</SelectItem>
                <SelectItem value="1000318372">1000318372</SelectItem>
                <SelectItem value="1000444739">1000444739</SelectItem>
                <SelectItem value="1000406420">1000406420</SelectItem>
                <SelectItem value="1000411678">1000411678</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Project Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Project Name</label>
            <Select value={filters.projectName || "all"} onValueChange={(value) => handleFilterChange('projectName', value === "all" ? "" : value)}>
              <SelectTrigger className="focus:ring-2 focus:ring-cognizant-blue focus:border-cognizant-blue">
                <SelectValue placeholder="All Projects" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Projects</SelectItem>
                <SelectItem value="Sandoz -SMQS enhancement-JUL 2">Sandoz -SMQS enhancement-JUL 2</SelectItem>
                <SelectItem value="Sandoz -CF - BA - LMS - Data M">Sandoz -CF - BA - LMS - Data M</SelectItem>
                <SelectItem value="Mars, I-Digital Operations-SEP">Mars, I-Digital Operations-SEP</SelectItem>
                <SelectItem value="Smith &-Sitecore 2024-FEB 2024">Smith &-Sitecore 2024-FEB 2024</SelectItem>
                <SelectItem value="SS168 Vertex_Cognizant_VANZ">SS168 Vertex_Cognizant_VANZ</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Client ID */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Client ID</label>
            <Select value={filters.clientId || "all"} onValueChange={(value) => handleFilterChange('clientId', value === "all" ? "" : value)}>
              <SelectTrigger className="focus:ring-2 focus:ring-cognizant-blue focus:border-cognizant-blue">
                <SelectValue placeholder="All Client IDs" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Client IDs</SelectItem>
                <SelectItem value="1308685">1308685</SelectItem>
                <SelectItem value="1326476">1326476</SelectItem>
                <SelectItem value="1201753">1201753</SelectItem>
                <SelectItem value="1220609">1220609</SelectItem>
                <SelectItem value="1223229">1223229</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* Client Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Client Name</label>
            <Select value={filters.clientName || "all"} onValueChange={(value) => handleFilterChange('clientName', value === "all" ? "" : value)}>
              <SelectTrigger className="focus:ring-2 focus:ring-cognizant-blue focus:border-cognizant-blue">
                <SelectValue placeholder="All Clients" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Clients</SelectItem>
                <SelectItem value="Mylan Pharmaceuticals Private Limited">Mylan Pharmaceuticals</SelectItem>
                <SelectItem value="Carrier Corporation">Carrier Corporation</SelectItem>
                <SelectItem value="Jazz pharma UK Ltd">Jazz pharma UK Ltd</SelectItem>
                <SelectItem value="Horizon BCBS of New Jersey">Horizon BCBS of New Jersey</SelectItem>
                <SelectItem value="PEPSICO GLOBAL BUSINESS SERVICES INDIA L">PEPSICO GLOBAL BUSINESS</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* HCM Supervisor ID */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">HCM Supervisor ID</label>
            <Select value={filters.hcmSupervisorId || "all"} onValueChange={(value) => handleFilterChange('hcmSupervisorId', value === "all" ? "" : value)}>
              <SelectTrigger className="focus:ring-2 focus:ring-cognizant-blue focus:border-cognizant-blue">
                <SelectValue placeholder="All Supervisor IDs" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Supervisor IDs</SelectItem>
                <SelectItem value="494321">494321</SelectItem>
                <SelectItem value="2098648">2098648</SelectItem>
                <SelectItem value="306752">306752</SelectItem>
                <SelectItem value="739377">739377</SelectItem>
                <SelectItem value="696626">696626</SelectItem>
              </SelectContent>
            </Select>
          </div>

          {/* HCM Supervisor Name */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">HCM Supervisor Name</label>
            <Select value={filters.hcmSupervisorName || "all"} onValueChange={(value) => handleFilterChange('hcmSupervisorName', value === "all" ? "" : value)}>
              <SelectTrigger className="focus:ring-2 focus:ring-cognizant-blue focus:border-cognizant-blue">
                <SelectValue placeholder="All Supervisors" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Supervisors</SelectItem>
                <SelectItem value="Pavan Kumar,DK">Pavan Kumar,DK</SelectItem>
                <SelectItem value="Kiran,Halleppanavar">Kiran,Halleppanavar</SelectItem>
                <SelectItem value="Vydehi,Munagala">Vydehi,Munagala</SelectItem>
                <SelectItem value="Suman,Sarkar">Suman,Sarkar</SelectItem>
                <SelectItem value="Hemendra,Agrawal">Hemendra,Agrawal</SelectItem>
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
