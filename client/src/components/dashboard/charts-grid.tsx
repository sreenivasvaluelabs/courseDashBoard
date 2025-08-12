import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts";
import { type DepartmentStats, type CourseStats } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";
import { MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ChartsGridProps {
  departmentStats?: DepartmentStats[];
  courseStats?: CourseStats[];
  stats?: any;
  isLoading: boolean;
}

const COLORS = ['hsl(212, 100%, 40%)', 'hsl(173, 58%, 39%)', 'hsl(43, 74%, 66%)', 'hsl(27, 87%, 67%)', 'hsl(197, 37%, 24%)'];

export default function ChartsGrid({ departmentStats, courseStats, stats, isLoading }: ChartsGridProps) {
  if (isLoading) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {[...Array(4)].map((_, i) => (
          <Card key={i} className="shadow-sm border border-gray-200">
            <CardHeader>
              <Skeleton className="h-6 w-48" />
            </CardHeader>
            <CardContent>
              <Skeleton className="h-[300px] w-full" />
            </CardContent>
          </Card>
        ))}
      </div>
    );
  }

  const totalAssociates = stats?.totalAssociates || 0;
  const course1Completed = stats?.course1Completed || 0;
  const course2Completed = stats?.course2Completed || 0;
  const course3Completed = stats?.course3Completed || 0;
  const trainingCompletedCount = stats?.trainingCompletedCount || 0;
  const ideaContributorCount = stats?.ideaContributorCount || 0;

  // Course completion data for pie chart
  const courseCompletionData = [
    { name: 'Course 1 Completed', value: course1Completed, color: '#10B981' },
    { name: 'Course 1 Not Completed', value: totalAssociates - course1Completed, color: '#EF4444' },
  ];

  // Course comparison data for bar chart
  const courseComparisonData = [
    { course: 'Course 1', completed: course1Completed, notCompleted: totalAssociates - course1Completed },
    { course: 'Course 2', completed: course2Completed, notCompleted: totalAssociates - course2Completed },
    { course: 'Course 3', completed: course3Completed, notCompleted: totalAssociates - course3Completed },
  ];

  // Contributor status data
  const contributorData = [
    { name: 'Training Completed', value: trainingCompletedCount, color: '#3B82F6' },
    { name: 'Training Not Completed', value: totalAssociates - trainingCompletedCount, color: '#94A3B8' },
  ];

  // Idea contributor data  
  const ideaContributorData = [
    { name: 'Idea Contributors', value: ideaContributorCount, color: '#F59E0B' },
    { name: 'Non-Contributors', value: totalAssociates - ideaContributorCount, color: '#D1D5DB' },
  ];

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Course 1 Completion Status */}
        <Card className="shadow-sm border border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold text-gray-900">
              Course 1 Completion Status
            </CardTitle>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={courseCompletionData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {courseCompletionData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Course Comparison Bar Chart */}
        <Card className="shadow-sm border border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold text-gray-900">
              Course Completion Comparison
            </CardTitle>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={courseComparisonData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="course" />
                <YAxis />
                <Tooltip />
                <Legend />
                <Bar dataKey="completed" fill="#10B981" name="Completed" />
                <Bar dataKey="notCompleted" fill="#EF4444" name="Not Completed" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Training Completion Status */}
        <Card className="shadow-sm border border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold text-gray-900">
              Training Completion Status
            </CardTitle>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={contributorData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {contributorData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Idea Contributors */}
        <Card className="shadow-sm border border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold text-gray-900">
              Idea Contributors
            </CardTitle>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={ideaContributorData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {ideaContributorData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>
    </>
  );
}