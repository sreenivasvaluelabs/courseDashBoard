import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PieChart, Pie, Cell, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, LineChart, Line, ResponsiveContainer } from "recharts";
import { type DepartmentStats, type CourseStats } from "@shared/schema";
import { Skeleton } from "@/components/ui/skeleton";
import { MoreHorizontal } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ChartsGridProps {
  departmentStats?: DepartmentStats[];
  courseStats?: CourseStats[];
  isLoading: boolean;
}

const COLORS = ['hsl(212, 100%, 40%)', 'hsl(173, 58%, 39%)', 'hsl(43, 74%, 66%)', 'hsl(27, 87%, 67%)', 'hsl(197, 37%, 24%)'];

const statusData = [
  { name: 'Completed', value: 892, color: '#10B981' },
  { name: 'In Progress', value: 156, color: '#F59E0B' },
  { name: 'Not Started', value: 199, color: '#EF4444' },
];

const trendData = [
  { month: 'Jan', completed: 120 },
  { month: 'Feb', completed: 145 },
  { month: 'Mar', completed: 165 },
  { month: 'Apr', completed: 180 },
  { month: 'May', completed: 195 },
  { month: 'Jun', completed: 210 },
];

export default function ChartsGrid({ departmentStats, courseStats, isLoading }: ChartsGridProps) {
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

  const departmentChartData = departmentStats?.map(dept => ({
    department: dept.department,
    completionRate: Math.round(dept.completionRate),
  })) || [];

  const topCourses = courseStats?.slice(0, 4) || [];

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {/* Completion Status Pie Chart */}
        <Card className="shadow-sm border border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold text-gray-900">
              Completion Status
            </CardTitle>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  innerRadius={60}
                  outerRadius={120}
                  paddingAngle={5}
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Department Performance Bar Chart */}
        <Card className="shadow-sm border border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold text-gray-900">
              Department Performance
            </CardTitle>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <BarChart data={departmentChartData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="department" />
                <YAxis domain={[0, 100]} />
                <Tooltip />
                <Bar dataKey="completionRate" fill="hsl(212, 100%, 40%)" />
              </BarChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly Progress Trend */}
        <Card className="shadow-sm border border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold text-gray-900">
              Monthly Progress Trend
            </CardTitle>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="month" />
                <YAxis />
                <Tooltip />
                <Line 
                  type="monotone" 
                  dataKey="completed" 
                  stroke="hsl(212, 100%, 40%)" 
                  strokeWidth={2}
                  dot={{ fill: "hsl(212, 100%, 40%)" }}
                />
              </LineChart>
            </ResponsiveContainer>
          </CardContent>
        </Card>

        {/* Top Performing Courses */}
        <Card className="shadow-sm border border-gray-200">
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle className="text-lg font-semibold text-gray-900">
              Top Performing Courses
            </CardTitle>
            <Button variant="ghost" size="sm">
              <MoreHorizontal className="h-4 w-4" />
            </Button>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topCourses.length > 0 ? topCourses.map((course, index) => (
                <div key={course.courseName} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div 
                      className={`w-8 h-8 rounded-full flex items-center justify-center
                        ${index === 0 ? 'bg-green-100' : index === 1 ? 'bg-blue-100' : index === 2 ? 'bg-yellow-100' : 'bg-purple-100'}`}
                    >
                      <span 
                        className={`text-xs font-semibold
                          ${index === 0 ? 'text-green-800' : index === 1 ? 'text-blue-800' : index === 2 ? 'text-yellow-800' : 'text-purple-800'}`}
                      >
                        {index + 1}
                      </span>
                    </div>
                    <div>
                      <p className="text-sm font-medium text-gray-900">{course.courseName}</p>
                      <p className="text-xs text-gray-500">{course.courseCategory}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-semibold text-gray-900">
                      {Math.round(course.completionRate)}%
                    </p>
                    <p className="text-xs text-gray-500">
                      {course.totalParticipants} participants
                    </p>
                  </div>
                </div>
              )) : (
                <div className="text-center py-8 text-gray-500">
                  <p>No course data available</p>
                  <p className="text-sm">Upload data to see course statistics</p>
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </>
  );
}
