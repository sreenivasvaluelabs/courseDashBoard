import { Link, useLocation } from "wouter";
import { cn } from "@/lib/utils";
import { 
  BarChart3, 
  Table, 
  Upload, 
  Download, 
  Users, 
  CheckCircle, 
  XCircle,
  Zap
} from "lucide-react";
import { Card } from "@/components/ui/card";
import { useQuery } from "@tanstack/react-query";

const navigation = [
  { name: "Dashboard", href: "/dashboard", icon: BarChart3 },
  { name: "Data Records", href: "/data-records", icon: Table },
  { name: "Import Data", href: "/import", icon: Upload },
  { name: "Export Data", href: "/export", icon: Download },
];

export default function Sidebar() {
  const [location] = useLocation();

  const { data: stats } = useQuery({
    queryKey: ['/api/dashboard/stats'],
    queryFn: async () => {
      const response = await fetch('/api/dashboard/stats');
      if (!response.ok) throw new Error('Failed to fetch stats');
      return response.json();
    },
  });

  return (
    <aside className="w-64 bg-white shadow-sm border-r border-gray-200">
      <nav className="mt-6">
        <div className="px-6 mb-6">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Navigation
          </h3>
        </div>
        
        <ul className="space-y-1 px-3">
          {navigation.map((item) => {
            const Icon = item.icon;
            const isActive = location === item.href || (location === "/" && item.href === "/dashboard");
            
            return (
              <li key={item.name}>
                <Link href={item.href}>
                  <div
                    className={cn(
                      "w-full flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors cursor-pointer",
                      isActive
                        ? "text-cognizant-blue bg-cognizant-light"
                        : "text-gray-700 hover:text-cognizant-blue hover:bg-gray-50"
                    )}
                  >
                    <Icon className="mr-3 h-5 w-5" />
                    {item.name}
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>

        <div className="px-6 mt-8">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-3">
            Quick Stats
          </h3>
          <Card className="bg-gray-50 p-4 space-y-3">
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Total Employees</span>
              <span className="text-sm font-semibold text-gray-900">
                {stats?.totalEmployees || 0}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Completed Courses</span>
              <span className="text-sm font-semibold text-green-600">
                {stats?.completedCourses || 0}
              </span>
            </div>
            <div className="flex justify-between items-center">
              <span className="text-sm text-gray-600">Pending Courses</span>
              <span className="text-sm font-semibold text-red-600">
                {stats?.notStartedCourses || 0}
              </span>
            </div>
          </Card>
        </div>
      </nav>
    </aside>
  );
}
