import ExcelUpload from "@/components/excel/excel-upload";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { Download, FileSpreadsheet, Users } from "lucide-react";

export default function ImportPage() {
  const { toast } = useToast();
  const queryClient = useQueryClient();

  const sampleDataMutation = useMutation({
    mutationFn: async () => {
      // Create sample data for demonstration
      const sampleData = [
        {
          employeeId: "EMP001",
          employeeName: "John Smith",
          employeeEmail: "john.smith@cognizant.com",
          department: "Engineering",
          courseName: "Advanced React Development",
          courseCategory: "Technical Skills",
          status: "completed",
          progress: 100,
          startDate: "2024-01-15",
          completionDate: "2024-02-15",
          dueDate: "2024-03-01"
        },
        {
          employeeId: "EMP002",
          employeeName: "Sarah Johnson",
          employeeEmail: "sarah.johnson@cognizant.com",
          department: "Human Resources",
          courseName: "Leadership Development",
          courseCategory: "Soft Skills",
          status: "in-progress",
          progress: 65,
          startDate: "2024-02-01",
          completionDate: null,
          dueDate: "2024-04-01"
        },
        {
          employeeId: "EMP003",
          employeeName: "Mike Chen",
          employeeEmail: "mike.chen@cognizant.com",
          department: "Engineering",
          courseName: "Cloud Architecture",
          courseCategory: "Technical Skills",
          status: "not-started",
          progress: 0,
          startDate: null,
          completionDate: null,
          dueDate: "2024-05-01"
        },
        {
          employeeId: "EMP004",
          employeeName: "Emily Davis",
          employeeEmail: "emily.davis@cognizant.com",
          department: "Sales",
          courseName: "Customer Relationship Management",
          courseCategory: "Professional Skills",
          status: "completed",
          progress: 100,
          startDate: "2024-01-01",
          completionDate: "2024-01-30",
          dueDate: "2024-02-15"
        },
        {
          employeeId: "EMP005",
          employeeName: "David Wilson",
          employeeEmail: "david.wilson@cognizant.com",
          department: "Marketing",
          courseName: "Digital Marketing Fundamentals",
          courseCategory: "Marketing Skills",
          status: "in-progress",
          progress: 80,
          startDate: "2024-02-15",
          completionDate: null,
          dueDate: "2024-04-15"
        },
        {
          employeeId: "EMP006",
          employeeName: "Lisa Rodriguez",
          employeeEmail: "lisa.rodriguez@cognizant.com",
          department: "Finance",
          courseName: "Financial Analysis",
          courseCategory: "Financial Skills",
          status: "completed",
          progress: 100,
          startDate: "2024-01-10",
          completionDate: "2024-02-10",
          dueDate: "2024-03-01"
        }
      ];

      const promises = sampleData.map(record => 
        fetch('/api/competency-records', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(record),
        })
      );

      await Promise.all(promises);
      return { message: `Successfully created ${sampleData.length} sample records` };
    },
    onSuccess: (data) => {
      toast({
        title: "Sample Data Created",
        description: data.message,
      });
      // Invalidate queries to refresh data
      queryClient.invalidateQueries({ queryKey: ['/api/competency-records'] });
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard/stats'] });
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard/departments'] });
      queryClient.invalidateQueries({ queryKey: ['/api/dashboard/courses'] });
    },
    onError: (error: Error) => {
      toast({
        title: "Failed to Create Sample Data",
        description: error.message,
        variant: "destructive",
      });
    },
  });

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900 mb-2">Import Competency Data</h1>
        <p className="text-gray-600">
          Upload Excel files containing employee competency and training data to populate your dashboard.
        </p>
      </div>

      <div className="grid gap-6">
        {/* Excel Upload Section */}
        <ExcelUpload />

        {/* Sample Data Section */}
        <Card className="shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <Users className="h-5 w-5" />
              <span>Sample Data</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-center py-6">
              <p className="text-gray-600 mb-4">
                Don't have data ready? Load sample competency records to explore the dashboard features.
              </p>
              <Button 
                onClick={() => sampleDataMutation.mutate()}
                disabled={sampleDataMutation.isPending}
                className="bg-cognizant-blue hover:bg-cognizant-dark"
              >
                {sampleDataMutation.isPending ? "Loading..." : "Load Sample Data"}
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Template Download Section */}
        <Card className="shadow-sm border border-gray-200">
          <CardHeader>
            <CardTitle className="flex items-center space-x-2">
              <FileSpreadsheet className="h-5 w-5" />
              <span>Excel Template</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gray-50 border border-gray-200 rounded-lg p-6">
              <h4 className="text-sm font-medium text-gray-900 mb-2">Required Columns</h4>
              <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-sm text-gray-600">
                <div>• Employee ID</div>
                <div>• Employee Name</div>
                <div>• Email</div>
                <div>• Department</div>
                <div>• Course Name</div>
                <div>• Course Category</div>
                <div>• Status</div>
                <div>• Progress</div>
                <div>• Start Date</div>
                <div>• Completion Date</div>
                <div>• Due Date</div>
              </div>
              <div className="mt-4">
                <Button variant="outline" className="flex items-center">
                  <Download className="h-4 w-4 mr-2" />
                  Download Template
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}